# Local Commands

Run commands from:

```powershell
C:\Users\kumar\Documents\workShop_project\SDD
```

## Backend

Install Python dependencies:

```powershell
pip install -r requirements.txt
```

Start the backend from the project root:

```powershell
python backend\run.py
```

Start the backend from inside `backend/`:

```powershell
python run.py
```

Expected backend URL:

```text
http://127.0.0.1:5000/api
```

## Frontend

Install frontend dependencies:

```powershell
cd frontend
npm install
```

Start the frontend:

```powershell
npm run dev
```

Build the frontend:

```powershell
npm run build
```

## Quick Checks

Check for accidental browser persistence:

```powershell
rg localStorage frontend/src
```

Check frontend API target:

```powershell
rg "127\.0\.0\.1:5000/api|fetch\(" frontend/src
```

