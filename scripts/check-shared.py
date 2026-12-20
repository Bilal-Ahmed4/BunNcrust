"""Exercise two independent production processes with disposable, real Redis.

This loopback-only test bridge translates the three REST commands the app uses
to Redis' wire protocol. It never reads a hosted database or a project PIN.
"""
import contextlib
import http.server
import json
import os
import secrets
import socket
import subprocess
import tempfile
import sys
import threading
import time
import urllib.request
from pathlib import Path

token = secrets.token_hex(32)


class Bridge(http.server.BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def do_POST(self):
        if self.headers.get("Authorization") != "Bearer " + token:
            return self.send_error(401)
        args = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        if not args or args[0] not in ("SET", "GET", "EVAL"):
            return self.send_error(403)
        with socket.create_connection(redis_address, timeout=4) as conn:
            command = b"*" + str(len(args)).encode() + b"\r\n"
            for arg in args:
                data = arg.encode()
                command += b"$" + str(len(data)).encode() + b"\r\n" + data + b"\r\n"
            conn.sendall(b"AUTH " + token.encode() + b"\r\n" + command)
            with conn.makefile("rb") as stream:
                if stream.readline() != b"+OK\r\n":
                    return self.send_error(500)
                line = stream.readline().rstrip(b"\r\n")
                if line.startswith(b":"):
                    result = int(line[1:])
                elif line == b"+OK":
                    result = "OK"
                elif line == b"$-1":
                    result = None
                elif line.startswith(b"$"):
                    result = stream.read(int(line[1:])).decode()
                else:
                    return self.send_error(500)
        body = json.dumps({"result": result}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


@contextlib.contextmanager
def child(args, **kwargs):
    with subprocess.Popen(args, **kwargs) as proc:
        try:
            yield proc
        finally:
            proc.terminate()
            try:
                proc.wait(5)
            except subprocess.TimeoutExpired:
                proc.kill()


def check(*args):
    subprocess.run(args, env=env, check=True, timeout=600)


def server(stack):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = str(sock.getsockname()[1])
    url = "http://127.0.0.1:" + port
    proc = stack.enter_context(child(["node_modules/.bin/next", "start", "--hostname", "127.0.0.1",
                                      "--port", port], env=env, stdout=subprocess.DEVNULL))
    for _ in range(80):
        if proc.poll() is not None:
            raise RuntimeError("Next exited before readiness")
        try:
            with urllib.request.urlopen(url + "/api/health", timeout=4) as r:
                if json.load(r)["repository"] == "redis":
                    return url
        except OSError:
            time.sleep(.25)
    raise RuntimeError("No healthy Redis demo")


with tempfile.TemporaryDirectory() as directory, contextlib.ExitStack() as stack:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        redis_address = sock.getsockname()
    config = Path(directory) / "redis.conf"
    config.write_text(f"bind 127.0.0.1\nport {redis_address[1]}\nrequirepass {token}\nsave \"\"\nappendonly no\n")
    redis = stack.enter_context(child([os.environ.get("REDIS_SERVER", "redis-server"), str(config)],
                                      cwd=directory, stdout=subprocess.DEVNULL))
    for _ in range(50):
        if redis.poll() is not None:
            raise RuntimeError("Isolated Redis exited before readiness")
        try:
            with socket.create_connection(redis_address, timeout=1):
                break
        except OSError:
            time.sleep(.1)
    bridge = stack.enter_context(http.server.ThreadingHTTPServer(("127.0.0.1", 0), Bridge))
    threading.Thread(target=bridge.serve_forever, daemon=True).start()
    stack.callback(bridge.shutdown)
    env = dict(os.environ, REPOSITORY="redis", DEMO_NAMESPACE="ci-" + secrets.token_hex(8),
               NEXT_PUBLIC_DEMO_MODE="true", NEXT_TELEMETRY_DISABLED="1", MOCK_LATENCY_MS="10-30",
               STAFF_SESSION_SECRET=secrets.token_hex(32), STAFF_PINS="manager:" + str(500000 + secrets.randbelow(499999)),
               TEST_MODE_PIN=str(100000 + secrets.randbelow(399999)), UPSTASH_REDIS_REST_TOKEN=token,
               UPSTASH_REDIS_REST_URL="http://127.0.0.1:" + str(bridge.server_port))
    check("npm", "run", "demo:seed")
    env["DEMO_A"], env["DEMO_B"] = server(stack), server(stack)
    check("node", "--import", "tsx", "scripts/check-shared.ts")
    if "--browsers" in sys.argv:
        for suite in ("check-study", "check-staff", "check-polish", "check-recovery", "check-customer", "check-catalog"):
            check("npm", "run", suite)
    check("npm", "run", "demo:reset", "--", env["DEMO_NAMESPACE"])
    check("node", "--import", "tsx", "scripts/check-shared.ts", "after-reset")
    print("PASS: independent Next processes, shared Redis and isolated reset")
