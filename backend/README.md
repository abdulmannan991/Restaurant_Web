# Savory & Sage Backend (FastAPI)

## Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values as needed

4. Run the backend:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Project Structure

```
backend/
├── main.py           # FastAPI app entry point
├── models.py         # Database models
├── schemas.py        # Pydantic schemas
├── database.py       # Database connection
├── init_db.py        # Database initialization
├── auth.py           # Authentication utilities
├── routers/          # API route handlers
│   ├── auth.py
│   ├── menu.py
│   ├── orders.py
│   ├── contact.py
│   └── categories.py
├── requirements.txt  # Python dependencies
├── .env              # Environment variables (create from .env.example)
└── .env.example      # Example environment variables
```
