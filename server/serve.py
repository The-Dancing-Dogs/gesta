#!/usr/bin/env python3
"""Static read-only server plus POST /feedback. Python 3 standard library only.
Usage: serve.py <bind address> <port> <static root> <feedback folder>
Notes go to <feedback folder>/feedback.jsonl and feedback.md. The client address is never stored or logged for POSTs.
"""
import sys, os, json, re, time, threading, mimetypes, html, shutil, unicodedata
from collections import deque
from datetime import datetime
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlsplit, unquote

MAX_BODY = 4096
RATE_MAX, RATE_WINDOW = 30, 60.0
LIMITS = {'text': 1000, 'episode': 64, 'stage': 64, 'lang': 8, 'result': 32}
LOCK = threading.Lock()
STAMPS = deque()
ROOT = FB = None


def clean(s, keep_newline=False):
    s = s.replace('\r\n', '\n').replace('\r', '\n')
    return ''.join(c for c in s if (c == '\n' and keep_newline) or (unicodedata.category(c) not in ('Cc', 'Cs') and c not in '  '))


def md_escape(s):
    return html.escape(re.sub(r'([\\`*_{}\[\]()#+\-.!|~$%^=:/])', r'\\\1', s), quote=True)


def sane_int(v, lo, hi):
    if isinstance(v, bool) or not isinstance(v, int) or not (lo <= v <= hi):
        return None
    return v


def build_note(obj):
    if not isinstance(obj, dict) or not isinstance(obj.get('text'), str):
        return None, 'text missing'
    text = clean(obj['text'], True).strip()[:LIMITS['text']].strip()
    if not text:
        return None, 'text empty'
    note = {'text': text}
    for k in ('episode', 'stage', 'lang', 'result'):
        v = obj.get(k)
        note[k] = clean(v).strip()[:LIMITS[k]] if isinstance(v, str) else None
    note['round'] = sane_int(obj.get('round'), 0, 10000)
    note['seed'] = sane_int(obj.get('seed'), -2**31, 2**32)
    return note, None


def store(note):
    now = datetime.now().astimezone().isoformat(timespec='seconds')
    rec = {'time': now}
    rec.update(note)
    quoted = '\n'.join('> ' + md_escape(l) if l.strip() else '>' for l in note['text'].split('\n'))
    e = lambda v: md_escape(str(v)) if v is not None else '-'
    md = '### %s\n\n- episode: %s\n- stage: %s\n- language: %s\n- result: %s\n- round: %s\n\n%s\n\n' % (
        now, e(note['episode']), e(note['stage']), e(note['lang']), e(note['result']), e(note['round']), quoted)
    with LOCK:
        with open(os.path.join(FB, 'feedback.jsonl'), 'a', encoding='utf-8') as f:
            f.write(json.dumps(rec, ensure_ascii=False) + '\n')
        with open(os.path.join(FB, 'feedback.md'), 'a', encoding='utf-8') as f:
            f.write(md)


def rate_ok():
    now = time.monotonic()
    with LOCK:
        while STAMPS and now - STAMPS[0] > RATE_WINDOW:
            STAMPS.popleft()
        if len(STAMPS) >= RATE_MAX:
            return False
        STAMPS.append(now)
        return True


def resolve(urlpath):
    """Map a URL path to a regular file inside ROOT, or None. Nothing outside ROOT (or inside FB) is ever returned."""
    p = unquote(urlpath)
    if '\x00' in p or '\\' in p:
        return None
    parts = p.split('/')
    if any(x == '..' for x in parts):
        return None
    full = os.path.realpath(os.path.join(ROOT, *[x for x in parts if x not in ('', '.')]))
    if os.path.isdir(full):
        full = os.path.join(full, 'index.html')
    full = os.path.realpath(full)
    if os.path.commonpath([full, ROOT]) != ROOT:
        return None
    if os.path.commonpath([full, FB]) == FB or not os.path.isfile(full):
        return None
    return full


def parse_range(h, size):
    """Single 'bytes=a-b', 'a-' or '-n' range. Returns (start, end) inclusive, None for no/ignored header, 'bad' for unsatisfiable or invalid."""
    if not h:
        return None
    m = re.fullmatch(r'bytes=(\d*)-(\d*)', h.strip())
    if not m or (m.group(1) == '' and m.group(2) == ''):
        return 'bad'
    a, b = m.group(1), m.group(2)
    if a == '':
        n = int(b)
        if n == 0 or size == 0:
            return 'bad'
        return (max(0, size - n), size - 1)
    a = int(a)
    b = int(b) if b != '' else size - 1
    if a >= size or b < a:
        return 'bad'
    return (a, min(b, size - 1))


class H(BaseHTTPRequestHandler):
    server_version = 'gesta'
    timeout = 10

    def log_request(self, code='-', size='-'):
        if self.command == 'POST':
            sys.stderr.write('%s POST /feedback %s\n' % (self.log_date_time_string(), code))  # no client address
        else:
            super().log_request(code, size)

    def log_message(self, fmt, *a):
        sys.stderr.write('%s %s - %s\n' % (self.address_string(), self.log_date_time_string(), fmt % a))

    def reply(self, code, obj=None, body=None, ctype='application/json'):
        if body is None:
            body = json.dumps(obj if obj is not None else {'ok': code < 400}).encode()
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def static(self):
        path = urlsplit(self.path).path
        if path == '/feedback':
            return self.reply(405, {'ok': False, 'error': 'method not allowed'})
        f = resolve(path)
        if not f:
            return self.reply(404, {'ok': False, 'error': 'not found'})
        ctype = mimetypes.guess_type(f)[0] or 'application/octet-stream'
        if ctype.startswith('text/') or ctype in ('application/javascript', 'application/json'):
            ctype += '; charset=utf-8'
        size = os.path.getsize(f)
        rng = parse_range(self.headers.get('Range'), size)
        if rng == 'bad':
            self.send_response(416)
            self.send_header('Content-Range', 'bytes */%d' % size)
            self.send_header('Content-Length', '0')
            self.send_header('Accept-Ranges', 'bytes')
            self.end_headers()
            return
        start, end = rng if rng else (0, size - 1)
        self.send_response(206 if rng else 200)
        self.send_header('Content-Type', ctype)
        self.send_header('Accept-Ranges', 'bytes')
        if rng:
            self.send_header('Content-Range', 'bytes %d-%d/%d' % (start, end, size))
        self.send_header('Content-Length', str(end - start + 1 if size else 0))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        if self.command != 'HEAD':
            with open(f, 'rb') as fh:
                fh.seek(start)
                left = end - start + 1 if size else 0
                while left > 0:
                    chunk = fh.read(min(65536, left))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    left -= len(chunk)

    do_GET = static
    do_HEAD = static

    def do_POST(self):
        if urlsplit(self.path).path != '/feedback':
            return self.reply(404, {'ok': False, 'error': 'not found'})
        cl = self.headers.get('Content-Length')
        if cl is None or not cl.isdigit():
            return self.reply(411, {'ok': False, 'error': 'length required'})
        n = int(cl)
        if n > MAX_BODY:
            self.close_connection = True
            return self.reply(413, {'ok': False, 'error': 'too large'})
        raw = self.rfile.read(n)
        try:
            obj = json.loads(raw.decode('utf-8'))
        except Exception:
            return self.reply(400, {'ok': False, 'error': 'not json'})
        note, err = build_note(obj)
        if err:
            return self.reply(400, {'ok': False, 'error': err})
        if not rate_ok():
            return self.reply(429, {'ok': False, 'error': 'too many notes, try later'})
        try:
            store(note)
        except OSError:
            return self.reply(500, {'ok': False, 'error': 'could not store'})
        self.reply(200, {'ok': True})

    def _no(self):
        self.reply(405, {'ok': False, 'error': 'method not allowed'})
    do_PUT = do_DELETE = do_PATCH = do_OPTIONS = _no


def main(argv):
    global ROOT, FB
    if len(argv) != 5:
        sys.exit(__doc__)
    addr, port, root, fb = argv[1], int(argv[2]), argv[3], argv[4]
    ROOT, FB = os.path.realpath(root), os.path.realpath(fb)
    os.makedirs(FB, exist_ok=True)
    srv = ThreadingHTTPServer((addr, port), H)
    srv.daemon_threads = True
    print('serving %s on %s:%d, notes in %s' % (ROOT, addr, port, FB), flush=True)
    srv.serve_forever()


if __name__ == '__main__':
    main(sys.argv)
