"""
run.py
───────
Development / production launcher.

Usage:
    python run.py              # dev mode (auto-reload)
    python run.py --prod       # production mode (no reload, 4 workers)
"""
import sys
import uvicorn

if __name__ == "__main__":
    prod = "--prod" in sys.argv
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=not prod,
        workers=4 if prod else 1,
        log_level="info",
    )
