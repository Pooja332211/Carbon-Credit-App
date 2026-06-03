"""Add missing farmer registration columns to the SQLite database.

This project does not use Alembic yet, so the application startup migration in
db.init_db() owns the actual schema repair. Run this file manually when you want
to apply the same idempotent migration without starting the API.
"""

import sys
from pathlib import Path

backend_dir = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(backend_dir))

from db import init_db


if __name__ == "__main__":
    init_db()
    print("Farmer registration schema migration complete.")
