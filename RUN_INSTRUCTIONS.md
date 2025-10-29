# 🚀 How to Run the Application (Flask + SQLAlchemy)

## Start Backend (Terminal 1)
```powershell
cd "C:\\Users\\ALICK MASIH\\Downloads\\nexora assignment\\backend"
python -m venv venv
.\\venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
python app.py
```
Expected output:
```
 * Serving Flask app 'app'
 * Debug mode: on
 Sample products initialized
```

## Start Frontend (Terminal 2)
```powershell
cd "C:\\Users\\ALICK MASIH\\Downloads\\nexora assignment\\frontend"
npm install
npm run dev
```
Expected output:
```
VITE vX.X.X ready in ...ms
➜  Local:   http://localhost:3000/
```

## Open the app
Go to `http://localhost:3000`

## Notes
- API is proxied from frontend to `http://localhost:5000`
- Database defaults to SQLite at `backend/ecom_cart.db`
- To reset DB, stop server and delete `ecom_cart.db`
- To use Postgres/MySQL, set `DATABASE_URL` in `backend/.env`

