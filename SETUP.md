# Quick Setup Guide (Flask + SQLAlchemy Backend)

## Step 1: Python Backend

```powershell
cd "C:\\Users\\ALICK MASIH\\Downloads\\nexora assignment\\backend"
python -m venv venv
.\\venv\\Scripts\\Activate.ps1
pip install -r requirements.txt

# .env
$env:PORT = "5000"
$env:DATABASE_URL = "sqlite:///ecom_cart.db"
# or create a .env file with the same key/values

python app.py
```

Backend runs at `http://localhost:5000`.

## Step 2: React Frontend

```powershell
cd "C:\\Users\\ALICK MASIH\\Downloads\\nexora assignment\\frontend"
npm install
npm run dev
```

Frontend runs at `http://localhost:3000` (with `/api` proxied to the backend).

## Step 3: Test the Application

1. Visit `http://localhost:3000`
2. Add products to cart
3. Go to Cart and adjust quantities
4. Proceed to Checkout and submit

## Troubleshooting

- If API calls fail, ensure backend is running on port 5000
- For DB issues, delete `backend/ecom_cart.db` to reset
- To use another RDBMS (e.g. Postgres), set `DATABASE_URL` accordingly

