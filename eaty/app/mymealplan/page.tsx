"use client";

import { useState } from "react";
import { api } from "../services/api";

export default function Home() {
  const [dietType, setDietType] = useState("");
  const [calories, setCalories] = useState("");
  const [goal, setGoal] = useState("");

  const [mealPlan, setMealPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateMeal() {
    try {
      setLoading(true);

      const response = await api.post("/generate-meal", {
        diet_type: dietType,
        calories: Number(calories),
        goal,
      });

      setMealPlan(response.data.meal_plan);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Hero Section */}

        <div className="text-center mb-14">

          <h1 className="text-6xl font-extrabold text-gray-900 mb-5">
            AI Meal Planner
          </h1>

          <p className="text-xl text-gray-800 max-w-2xl mx-auto">
            Personalized AI-powered meal plans based on your goals,
            calories, and dietary preferences.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Form Card */}

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">

            <h2 className="text-2xl font-bold mb-8">
              Generate Your Plan
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Diet Type
                </label>

                <input
                  type="text"
                  placeholder="Vegetarian"
                  value={dietType}
                  onChange={(e) => setDietType(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Calories
                </label>

                <input
                  type="number"
                  placeholder="1800"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Goal
                </label>

                <input
                  type="text"
                  placeholder="Weight Loss"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <button
                onClick={generateMeal}
                className="w-full bg-green-500 hover:bg-green-600 transition-all text-white py-4 rounded-xl font-semibold text-lg shadow-lg"
              >
                {loading ? "Generating..." : "Generate Meal Plan"}
              </button>

            </div>
          </div>

          {/* Result Card */}

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">

            <h2 className="text-2xl font-bold mb-8">
              Your AI Meal Plan
            </h2>

            {!mealPlan && (
              <div className="h-full flex items-center justify-center text-gray-400 text-lg">
                Your generated meals will appear here 🍽️
              </div>
            )}

            {mealPlan && (
              <div className="bg-gradient-to-br from-green-50 to-orange-50 rounded-2xl p-6 whitespace-pre-wrap leading-8 text-gray-700">
                {mealPlan}
              </div>
            )}

          </div>

        </div>

      </div>

    </main>
  );
}