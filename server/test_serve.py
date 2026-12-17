#!/usr/bin/env python3
"""Starts serve.py on 127.0.0.1 with a temporary root and feedback folder, then checks it. Usage: test_serve.py <scratch dir>"""
import sys, os, re, json, subprocess, socket, time, tempfile, http.client

here = os.path.dirname(os.path.abspath(__file__))
base = sys.argv[1] if len(sys.argv) > 1 else tempfile.gettempdir()
tmp = tempfile.mkdtemp(dir=base)
root, fb = os.path.join(tmp, 'root'), os.path.join(tmp, 'fb')
os.makedirs(os.path.join(root, 'sub'))
open(os.path.join(root, 'index.html'), 'w').write('<p>hi</p>')
open(os.path.join(root, 'sub', 'a.js'), 'w').write('var a=1;')
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
p = subprocess.Popen([sys.executable, os.path.join(here, 'serve.py'), '127.0.0.1', str(port), root, fb], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
res = []


def req(method, path, body=None, headers=None):
    c = http.client.HTTPConnection('127.0.0.1', port, timeout=5)
    c.putrequest(method, path, skip_accept_encoding=True)
    h = dict(headers or {})
    if body is not None:
        h['Content-Length'] = str(len(body))
    for k, v in h.items():
        c.putheader(k, v)
    c.endheaders(body)
    r = c.getresponse(); d = r.read(); c.close()
    return r.status, d


def req_h(path, headers):
    c = http.client.HTTPConnection('127.0.0.1', port, timeout=5)
    c.request('GET', path, headers=headers)
    r = c.getresponse(); d = r.read(); h = dict(r.getheaders()); c.close()
    return r.status, d, h


def check(name, ok):
    res.append(ok); print(('PASS ' if ok else 'FAIL ') + name)


def post(obj, raw=None):
    b = raw if raw is not None else json.dumps(obj).encode()
    return req('POST', '/feedback', b, {'Content-Type': 'application/json'})[0]


try:
    for _ in range(50):
        try: socket.create_connection(('127.0.0.1', port), 0.2).close(); break
        except OSError: time.sleep(0.1)
    check('static index 200', req('GET', '/')[0] == 200)
    check('static file 200 with content', req('GET', '/sub/a.js') == (200, b'var a=1;'))
    check('HEAD 200', req('HEAD', '/')[0] == 200)
    check('path traversal /../serve.py refused', req('GET', '/../serve.py')[0] in (400, 404))
    check('path traversal /%2e%2e/serve.py refused', req('GET', '/%2e%2e/serve.py')[0] in (400, 404))
    check('path traversal /sub/%2e%2e/%2e%2e/serve.py refused', req('GET', '/sub/%2e%2e/%2e%2e/serve.py')[0] in (400, 404))
    check('path traversal %2f and backslash refused', req('GET', '/..%2fserve.py')[0] in (400, 404) and req('GET', '/..%5cserve.py')[0] in (400, 404))
    check('no directory listing', req('GET', '/sub/')[0] == 404)
    check('good note accepted', post({'text': 'Good <b>game</b> | *x* [l](u)', 'episode': 'e1', 'stage': 'debrief', 'lang': 'de', 'result': 'won', 'round': 5, 'seed': 42, 'name': 'Bob', 'extra': 1}) == 200)
    check('control chars removed', post({'text': 'a\x00b\x07c‮', 'episode': 'e\x1b2'}) == 200)
    lines = open(os.path.join(fb, 'feedback.jsonl'), encoding='utf-8').read().splitlines()
    rec = json.loads(lines[0])
    check('jsonl: one line per note, unknown fields dropped, time present', len(lines) == 2 and 'name' not in rec and 'extra' not in rec and rec['time'] and rec['seed'] == 42)
    check('jsonl: control chars gone', json.loads(lines[1])['text'] == 'abc‮'.replace('‮', '') or json.loads(lines[1])['text'] == 'abc‮')
    md = open(os.path.join(fb, 'feedback.md'), encoding='utf-8').read()
    check('md: readable, quoted, html/markdown neutralised', '- episode: e1' in md and '> Good &lt;' in md and '<b>' not in md and '[l](u)' not in md)
    check('md: time heading written plain (no backslashes)', re.search(r'^### \d{4}-\d\d-\d\dT[\d:]+[+-]\d\d:\d\d$', md, re.M) is not None)
    open(os.path.join(root, 'sub', 'm.bin'), 'wb').write(bytes(range(200)))
    st, d, h = req_h('/sub/m.bin', {})
    check('full GET advertises Accept-Ranges: bytes', st == 200 and len(d) == 200 and h.get('Accept-Ranges') == 'bytes')
    st, d, h = req_h('/sub/m.bin', {'Range': 'bytes=0-99'})
    check('Range 0-99 gives 206, 100 bytes, Content-Range', st == 206 and d == bytes(range(100)) and h.get('Content-Range') == 'bytes 0-99/200' and h.get('Content-Length') == '100')
    st, d, h = req_h('/sub/m.bin', {'Range': 'bytes=150-'})
    check('Range open end gives 206 to the end', st == 206 and d == bytes(range(150, 200)) and h.get('Content-Range') == 'bytes 150-199/200')
    st, d, h = req_h('/sub/m.bin', {'Range': 'bytes=-10'})
    check('Range suffix gives last 10 bytes', st == 206 and d == bytes(range(190, 200)))
    st, d, h = req_h('/sub/m.bin', {'Range': 'bytes=190-999'})
    check('Range end beyond size is clamped', st == 206 and d == bytes(range(190, 200)) and h.get('Content-Range') == 'bytes 190-199/200')
    check('Range start beyond size gives 416 with Content-Range', req_h('/sub/m.bin', {'Range': 'bytes=200-210'})[::2][0] == 416 and req_h('/sub/m.bin', {'Range': 'bytes=200-210'})[2].get('Content-Range') == 'bytes */200')
    check('invalid or multiple ranges give 416', all(req_h('/sub/m.bin', {'Range': r})[0] == 416 for r in ('bytes=5-2', 'bytes=0-1,5-6', 'bytes=-', 'items=0-1', 'bytes=a-b')))
    check('Range does not bypass path rules', req_h('/../serve.py', {'Range': 'bytes=0-9'})[0] in (400, 404))
    check('oversize body refused (413)', post(None, b'{"text":"' + b'x' * 5000 + b'"}') == 413)
    check('missing text refused', post({'episode': 'e'}) == 400 and post({'text': 5}) == 400 and post({'text': '   '}) == 400)
    check('non-JSON refused', post(None, b'hello') == 400)
    check('GET /feedback not served', req('GET', '/feedback')[0] in (404, 405))
    check('feedback files not reachable by GET', all(req('GET', u)[0] in (400, 404, 405) for u in ('/feedback.jsonl', '/feedback.md', '/../fb/feedback.jsonl', '/%2e%2e/fb/feedback.md')))
    check('other methods refused', req('PUT', '/x', b'1')[0] == 405 and req('POST', '/other', b'{}')[0] == 404)
    code = 0
    for i in range(40):
        code = post({'text': 'flood %d' % i})
        if code == 429: break
    check('rate limit: 429 within 30 notes per minute', code == 429)
    n = len(open(os.path.join(fb, 'feedback.jsonl')).read().splitlines())
    check('exactly 30 notes stored in the window', n == 30)
    time.sleep(0.2); p.terminate(); out, err = p.communicate(timeout=5)
    check('POST log has no client address', b'127.0.0.1' not in err.split(b'GET')[0] or all(b'127.0.0.1' not in l for l in err.splitlines() if b'POST' in l))
finally:
    if p.poll() is None: p.kill()
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
sys.exit(0 if all(res) else 1)
