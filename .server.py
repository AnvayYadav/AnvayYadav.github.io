#!/usr/bin/env python3
"""
Simple HTTP server with live reload capability for portfolio development
Run: python3 .server.py
"""
import http.server
import socketserver
import os
import sys
from pathlib import Path

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add headers to prevent caching (useful for development)
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        # Custom logging
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), format % args))

    def do_GET(self):
        # Handle routing for /contact → /contact.html
        if self.path == '/contact':
            self.path = '/contact.html'
        elif self.path.endswith('/') and self.path != '/':
            # Try to serve index.html for directory requests
            self.path += 'index.html'
        super().do_GET()

if __name__ == '__main__':
    os.chdir(Path(__file__).parent)
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🚀 Server running at http://localhost:{PORT}")
        print(f"📁 Serving from: {os.getcwd()}")
        print(f"⏱️  Disable caching for instant refreshes")
        print(f"🛑 Press Ctrl+C to stop\n")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")
            sys.exit(0)
