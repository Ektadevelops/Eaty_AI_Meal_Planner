from fastapi import APIRouter
from app.services.gemini_service import generate_meal_plan
from app.schemas.meal_schema import MealRequest

router = APIRouter()

@router.post("/generate-meal")
def generate_meal(data: MealRequest):

    meal = generate_meal_plan(data)

    return {
        "success": True,
        "meal_plan": meal
    }