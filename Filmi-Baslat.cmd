@echo off
cd /d "%~dp0"
python -c "import http.server,os,webbrowser,socket; os.chdir('web'); url='http://127.0.0.1:14530/'; s=socket.socket(); active=s.connect_ex(('127.0.0.1',14530))==0; s.close(); server=None if active else http.server.ThreadingHTTPServer(('127.0.0.1',14530),http.server.SimpleHTTPRequestHandler); webbrowser.open(url); server and server.serve_forever()"
