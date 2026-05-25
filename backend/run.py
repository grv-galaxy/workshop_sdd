import os, sys
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend import create_app

app = create_app()

if __name__ == '__main__':
    # Development server
    app.run(host='127.0.0.1', port=5000, debug=True)
