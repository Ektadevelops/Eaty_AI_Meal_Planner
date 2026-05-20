"use client";
import { redirect } from 'next/navigation'

export default function Home() {
  const redirectToMyMealPlan=()=>{
    redirect("/mymealplan")
  }
  const meals = [
    {
      title: "Protein Power Bowl",
      calories: "520 kcal",
      type: "High Protein",
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Vegan Green Delight",
      calories: "430 kcal",
      type: "Vegan",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Mediterranean Wrap",
      calories: "610 kcal",
      type: "Balanced",
      image:
        "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fffdf7] text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur-lg bg-white/70 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              E
            </div>
            <div>
              <h1 className="text-2xl font-bold">Eaty</h1>
              <p className="text-xs text-gray-500">AI Meal Planner</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-orange-500 transition">
              Features
            </a>
            <a href="#dashboard" className="hover:text-orange-500 transition">
              Dashboard
            </a>
            <a href="#preferences" className="hover:text-orange-500 transition">
              Preferences
            </a>
          </nav>

          <button className="px-5 py-2 rounded-xl bg-gray-900 text-white hover:scale-105 transition-transform">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100 via-pink-50 to-yellow-50 opacity-90" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-orange-200 px-4 py-2 rounded-full shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-gray-700">
                Personalized AI Meal Planning
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Eat Healthy With
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {" "}AI-Powered Meal Plans
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
              Eaty generates personalized meal plans based on your calories,
              allergies, dietary goals, and meal preferences — instantly.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={redirectToMyMealPlan} className="px-7 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-xl hover:scale-105 transition-transform">
                Generate My Meal Plan
              </button>

              <button className="px-7 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 font-semibold">
                Explore Dashboard
              </button>
            </div>

            <div className="mt-10 flex gap-8 text-sm text-gray-600">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">50K+</h3>
                <p>Healthy Meals Generated</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">95%</h3>
                <p>User Satisfaction</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">24/7</h3>
                <p>AI Recommendations</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-300 rounded-full blur-3xl opacity-30" />
            <div className="absolute bottom-0 right-0 w-52 h-52 bg-pink-300 rounded-full blur-3xl opacity-30" />

            <div className="relative bg-white rounded-[32px] shadow-2xl p-6 border border-orange-100">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop"
                alt="Healthy Meal"
                className="rounded-3xl h-[420px] w-full object-cover"
              />

              <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-xl rounded-3xl p-5 shadow-lg border border-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Today's Meal Plan</p>
                    <h3 className="font-bold text-xl">Balanced Nutrition</h3>
                  </div>

                  <div className="px-4 py-2 rounded-xl bg-green-100 text-green-700 font-semibold text-sm">
                    1800 kcal
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="text-orange-500 font-semibold uppercase tracking-wider">
            Features
          </p>
          <h2 className="text-4xl font-bold mt-3">
            Everything You Need For Smart Nutrition
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "AI Meal Generator",
              desc: "Instant personalized meal plans tailored to your goals."
            },
            {
              title: "Allergy Safe",
              desc: "Avoid ingredients that don't work for your body."
            },
            {
              title: "Calorie Tracking",
              desc: "Track nutrition and stay aligned with your fitness goals."
            }
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-8 rounded-3xl shadow-lg border border-orange-100 hover:-translate-y-2 transition-transform"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-500 mb-6" />
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard */}
      <section
        id="dashboard"
        className="bg-gradient-to-b from-white to-orange-50 py-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-orange-500 font-semibold uppercase tracking-wider">
                Dashboard
              </p>
              <h2 className="text-4xl font-bold mt-3">
                Your AI Generated Meals
              </h2>
            </div>

            <button className="px-6 py-3 rounded-2xl bg-gray-900 text-white font-semibold hover:scale-105 transition-transform">
              Save Meal Plan
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {meals.map((meal) => (
              <div
                key={meal.title}
                className="bg-white rounded-[28px] overflow-hidden shadow-xl border border-orange-100"
              >
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold">{meal.title}</h3>
                    <span className="text-sm px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-semibold">
                      {meal.type}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-5">
                    Nutrient-rich meal generated based on your dietary goals.
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg">
                      {meal.calories}
                    </span>

                    <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold">
                      View Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preferences Form */}
      <section id="preferences" className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold uppercase tracking-wider">
            Preferences
          </p>
          <h2 className="text-4xl font-bold mt-3">
            Customize Your Meal Experience
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Tell Eaty about your goals and dietary preferences to generate the
            perfect meal plan.
          </p>
        </div>

        <div className="bg-white rounded-[36px] shadow-2xl p-8 md:p-10 border border-orange-100">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold mb-3">
                Daily Calories
              </label>
              <input
                type="number"
                placeholder="e.g. 1800"
                className="w-full rounded-2xl border border-gray-200 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">
                Meal Type
              </label>
              <select className="w-full rounded-2xl border border-gray-200 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400">
                <option>Balanced Diet</option>
                <option>Weight Loss</option>
                <option>High Protein</option>
                <option>Keto</option>
                <option>Vegan</option>
              </select>
            </div>
          </div>

          <div className="mt-8">
            <label className="block text-sm font-semibold mb-3">
              Allergies & Restrictions
            </label>

            <div className="flex flex-wrap gap-4">
              {[
                "Peanuts",
                "Dairy",
                "Gluten",
                "Seafood",
                "Soy",
                "Eggs"
              ].map((item) => (
                <button
                  key={item}
                  className="px-5 py-3 rounded-2xl border border-gray-200 bg-orange-50 hover:bg-orange-100 transition"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button className="mt-10 w-full py-5 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-lg font-bold shadow-xl hover:scale-[1.01] transition-transform">
            Generate Personalized Meal Plan
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-bold">Eaty</h3>
            <p className="text-gray-400 mt-2">
              Smart AI nutrition for a healthier lifestyle.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
