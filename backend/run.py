import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
LOCAL_PACKAGES = PROJECT_ROOT / ".python-packages"

if LOCAL_PACKAGES.exists() and sys.version_info[:2] == (3, 12):
    sys.path.insert(0, str(LOCAL_PACKAGES))

if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from backend import create_app

app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
