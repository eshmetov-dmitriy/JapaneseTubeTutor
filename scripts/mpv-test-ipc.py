"""Small IPC driver for a separate MPV integration test window."""
import json
import socket
import sys

with socket.socket(socket.AF_UNIX) as connection:
    connection.connect("/tmp/jtt-visual.sock")
    connection.settimeout(10)
    stream = connection.makefile("rwb", buffering=0)
    for index, command in enumerate(json.loads(sys.argv[1])):
        stream.write((json.dumps({"command": command, "request_id": index}) + "\n").encode())
        while True:
            result = json.loads(stream.readline())
            if result.get("request_id") == index:
                print(json.dumps(result, ensure_ascii=False))
                break
