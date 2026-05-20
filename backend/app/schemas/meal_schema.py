from pydantic import BaseModel

class MealRequest(BaseModel):
    diet_type: str
    calories: int
    goal: str