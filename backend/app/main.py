from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import FileResponse
import os

# ------------------------------
# 🚀 Create app
# ------------------------------
app = FastAPI(title="FastAPI + React Example", version="1.0.0")

# ------------------------------
# 🌐 Allow requests from frontend
# ------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------
# 📩 Data Model for POST requests
# ------------------------------
class Item(BaseModel):
    name: str
    description: str

# ------------------------------
# 🏠 Root route
# ------------------------------
@app.get("/")
def read_root():
    return {"message": "Hello from FastAPI backend on port 9000!"}

# ------------------------------
# 📨 POST route
# ------------------------------
@app.post("/send/")
def send_data(item: Item):
    return {
        "message": f"Received data successfully!",
        "name": item.name,
        "description": item.description
    }

# ------------------------------
# 💡 Optional favicon handler
# ------------------------------
@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    icon_path = os.path.join("app", "favicon.ico")
    if os.path.exists(icon_path):
        return FileResponse(icon_path)
    else:
        return {"info": "No favicon set."}
