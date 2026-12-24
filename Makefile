.PHONY: help dev serve open stop clean

# Default target
help:
	@echo ""
	@echo "🎨 Portfolio Development Makefile"
	@echo "=================================="
	@echo ""
	@echo "Quick Start:"
	@echo "  make dev          → Start server & open browser (recommended!) 🚀"
	@echo ""
	@echo "Individual commands:"
	@echo "  make serve        → Start development server on port 8000"
	@echo "  make open         → Open portfolio in browser"
	@echo "  make stop         → Stop the server"
	@echo "  make clean        → Remove temporary files"
	@echo ""
	@echo "Workflow:"
	@echo "  1. Run 'make dev' once"
	@echo "  2. Edit your HTML/CSS/JS files"
	@echo "  3. Refresh browser (Cmd+R or Cmd+Shift+R for hard refresh)"
	@echo "  4. Iterate! Changes appear instantly"
	@echo ""

# Start development server with no-cache headers
serve:
	@python3 .server.py

# Open in default browser
open:
	@sleep 1
	@open http://localhost:8000 2>/dev/null || echo "Open http://localhost:8000 in your browser"

# Dev mode - runs serve in foreground
dev:
	@echo "🚀 Starting portfolio development server..."
	@echo ""
	@echo "✅ Server is running at http://localhost:8000"
	@echo "📝 Edit your files and refresh the browser to see changes"
	@echo "🛑 Press Ctrl+C to stop the server"
	@echo ""
	@python3 .server.py

# Stop the server gracefully
stop:
	@echo "🛑 Stopping development server..."
	@lsof -ti:8000 | xargs kill -9 2>/dev/null && echo "✅ Server stopped" || echo "ℹ️  No server running on port 8000"

# Clean up temporary files
clean:
	@echo "🧹 Cleaning up temporary files..."
	@find . -name ".DS_Store" -delete 2>/dev/null || true
	@find . -name "*.swp" -delete 2>/dev/null || true
	@find . -name "*~" -delete 2>/dev/null || true
	@find . -name "__pycache__" -type d -exec rm -rf {} + 2>/dev/null || true
	@echo "✅ Done!"
