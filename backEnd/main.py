from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import shutil
import os

app = FastAPI(title="Receipt AI")

# Разрешаем запросы с React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.get("/")
def home():
    return {"message": "Receipt AI Backend is running 🚀"}


@app.post("/api/upload")
async def upload_receipt(file: UploadFile = File(...)):
    """
    Upload receipt image
    """

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Здесь позже будет вызов Gemini
    result = {
        "store": "Hi",
        "date": "2026-07-22",
        "total": 53.21,
        "currency": "USD",
        "categories": [
            "Groceries",
            "Bakery",
            "Dairy"
        ]
    }

    return result