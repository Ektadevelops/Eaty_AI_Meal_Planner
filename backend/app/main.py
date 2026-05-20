from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.meal_routes import router as meal_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meal_router)

@app.get("/")
def home():
    return {
        "message": "Eaty API Running"
    }