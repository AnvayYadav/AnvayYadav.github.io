# Portfolio Development Guide

## Quick Start

```bash
make dev
```

This command will:
1. ✅ Start a local development server on `http://localhost:8000`
2. ✅ Open your portfolio in the default browser
3. ✅ Disable caching so changes appear instantly

## Workflow

1. **Start the server once:**
   ```bash
   make dev
   ```

2. **Edit your files:**
   - `index.html` - Structure and content
   - `style.css` - Styling and layout
   - `script.js` - Functionality and interactivity

3. **Refresh the browser:**
   - **Mac:** `Cmd + R` (soft refresh) or `Cmd + Shift + R` (hard refresh)
   - **Windows/Linux:** `Ctrl + R` or `Ctrl + Shift + R`

4. **See changes immediately** - No git push needed!

## Available Commands

| Command | Purpose |
|---------|---------|
| `make dev` | 🚀 Start server & open browser (recommended) |
| `make serve` | Start just the server (without opening browser) |
| `make open` | Open portfolio in browser (useful if server already running) |
| `make stop` | Stop the development server |
| `make clean` | Remove temporary files (.DS_Store, etc.) |
| `make help` | Show this help menu |

## Tips

- **Hard Refresh:** Use `Cmd+Shift+R` to clear browser cache and see latest changes
- **Multiple Browsers:** Open `http://localhost:8000` in multiple browsers to test
- **Terminal:** Keep the terminal open where you ran `make dev` - it shows server logs
- **Keep Iterating:** Just edit, refresh, repeat - no git pushes needed during development

## Project Structure

```
portfolio/
├── index.html          # Main HTML structure
├── style.css          # All styling
├── script.js          # JavaScript functionality
├── Makefile           # Development commands
├── .server.py         # Development server (custom no-cache headers)
└── DEVELOPMENT.md     # This file
```

## Troubleshooting

**Server won't start?**
- Make sure port 8000 is available
- Check if another server is running: `lsof -i :8000`
- If needed, use `make stop` to kill existing process

**Changes not showing up?**
- Try a hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows/Linux)
- Check browser console for errors: `Cmd+Option+J` (Mac)

**Want to stop the server?**
```bash
make stop
```

---

Happy designing! 🎨
