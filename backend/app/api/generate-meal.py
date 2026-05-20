@app.get("/generate-meal")
def generate_meal():

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "user",
                "content": "Generate a healthy Indian vegetarian meal plan"
            }
        ]
    )

    return {
        "meal_plan": response.choices[0].message.content
    }