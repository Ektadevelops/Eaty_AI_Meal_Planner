import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("models/gemini-2.5-flash")

def generate_meal_plan(data):

    prompt = f"""
    Generate a healthy meal plan.

    Diet Type: {data.diet_type}
    Calories: {data.calories}
    Goal: {data.goal}

    Include:
    - breakfast
    - lunch
    - dinner
    - snacks
    """

    response = model.generate_content(prompt)

    return response.text