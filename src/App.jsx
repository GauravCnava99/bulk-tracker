import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Dumbbell,
  Trophy,
  TrendingUp,
  Check,
  Target,
  Moon,
  GlassWater,
} from "lucide-react";

export default function BulkTrackerApp() {
  const calorieGoal = 3344;
  const proteinGoal = 160;
  const targetWeight = 75;

  const defaultMeals = [
    {
      id: 1,
      time: "08:00 AM",
      name: "Power Breakfast",
      calories: 720,
      protein: 32,
      icon: "🥣",
      items:
        "High-protein oats + full cream milk + peanut butter + banana",
      completed: false,
    },
    {
      id: 2,
      time: "01:30 PM",
      name: "Solid Lunch",
      calories: 980,
      protein: 40,
      icon: "🍛",
      items:
        "Rotis/Rice + Dal + Paneer/Chicken + Curd",
      completed: false,
    },
    {
      id: 3,
      time: "05:30 PM",
      name: "Twig-Killer Shake",
      calories: 860,
      protein: 45,
      icon: "🥤",
      items:
        "Milk + banana + peanut butter + oats + honey",
      completed: false,
    },
    {
      id: 4,
      time: "09:00 PM",
      name: "Recovery Dinner",
      calories: 600,
      protein: 35,
      icon: "🍳",
      items:
        "Rotis + Soya chunks/Egg Bhurji + Veggies",
      completed: false,
    },
    {
      id: 5,
      time: "10:30 PM",
      name: "Night Snack",
      calories: 184,
      protein: 10,
      icon: "🥛",
      items: "Almonds/Walnuts + optional warm milk",
      completed: false,
    },
  ];

  const [meals, setMeals] = useState(defaultMeals);
  const [weight, setWeight] = useState(56);
  const [water, setWater] = useState(3);
  const [streak, setStreak] = useState(6);

  useEffect(() => {
    const savedMeals = localStorage.getItem("bulk-meals");
    const savedWeight = localStorage.getItem("bulk-weight");

    if (savedMeals) {
      setMeals(JSON.parse(savedMeals));
    }

    if (savedWeight) {
      setWeight(Number(savedWeight));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bulk-meals", JSON.stringify(meals));
    localStorage.setItem("bulk-weight", weight.toString());
  }, [meals, weight]);

  const completedMeals = meals.filter((meal) => meal.completed);

  const caloriesConsumed = useMemo(() => {
    return completedMeals.reduce((acc, meal) => acc + meal.calories, 0);
  }, [completedMeals]);

  const proteinConsumed = useMemo(() => {
    return completedMeals.reduce((acc, meal) => acc + meal.protein, 0);
  }, [completedMeals]);

  const calorieProgress = Math.min(
    (caloriesConsumed / calorieGoal) * 100,
    100
  );

  const proteinProgress = Math.min(
    (proteinConsumed / proteinGoal) * 100,
    100
  );

  const weightProgress = Math.min((weight / targetWeight) * 100, 100);

  const toggleMeal = (id) => {
    setMeals((prev) =>
      prev.map((meal) =>
        meal.id === id
          ? { ...meal, completed: !meal.completed }
          : meal
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-sm text-gray-500 mb-2">
              Gaurav's Mass Gain System
            </p>

            <h1 className="text-5xl font-semibold tracking-tight leading-none">
              Bulk Tracker
            </h1>

            <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">
              Track calories, protein, meals, bodyweight and consistency like a
              machine. Clean. Fast. Focused.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-white rounded-[32px] p-6 shadow-sm w-full lg:w-[420px]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Daily Goal</p>
                <h2 className="text-3xl font-semibold mt-1">
                  {calorieGoal}
                </h2>
              </div>

              <div className="w-20 h-20 rounded-full border-[10px] border-black flex items-center justify-center font-semibold text-lg">
                {Math.round(calorieProgress)}%
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-[#fafafa] rounded-3xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Flame size={16} /> Calories
                </div>

                <h3 className="text-2xl font-semibold mt-2">
                  {caloriesConsumed}
                </h3>
              </div>

              <div className="bg-[#fafafa] rounded-3xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Dumbbell size={16} /> Protein
                </div>

                <h3 className="text-2xl font-semibold mt-2">
                  {proteinConsumed}g
                </h3>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-xl border border-white rounded-[36px] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    Today's Meals
                  </h2>
                  <p className="text-gray-500 text-sm mt-2">
                    Complete every meal to hit your bulk goals.
                  </p>
                </div>

                <div className="bg-black text-white rounded-2xl px-5 py-3 text-sm font-medium">
                  {completedMeals.length}/{meals.length} Done
                </div>
              </div>

              <div className="space-y-4">
                {meals.map((meal) => (
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    key={meal.id}
                    className={`rounded-[32px] p-5 border transition-all ${
                      meal.completed
                        ? "bg-black text-white border-black"
                        : "bg-[#fafafa] border-gray-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                            meal.completed
                              ? "bg-white/10"
                              : "bg-white shadow-sm"
                          }`}
                        >
                          {meal.icon}
                        </div>

                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-xl font-semibold">
                              {meal.name}
                            </h3>

                            <span
                              className={`text-xs px-3 py-1 rounded-full ${
                                meal.completed
                                  ? "bg-white/10 text-gray-200"
                                  : "bg-white border border-gray-200 text-gray-500"
                              }`}
                            >
                              {meal.time}
                            </span>
                          </div>

                          <p
                            className={`mt-2 text-sm max-w-lg leading-relaxed ${
                              meal.completed
                                ? "text-gray-300"
                                : "text-gray-500"
                            }`}
                          >
                            {meal.items}
                          </p>

                          <div className="flex gap-3 mt-4 text-sm flex-wrap">
                            <div
                              className={`px-3 py-2 rounded-2xl ${
                                meal.completed
                                  ? "bg-white/10"
                                  : "bg-white border border-gray-100"
                              }`}
                            >
                              {meal.calories} kcal
                            </div>

                            <div
                              className={`px-3 py-2 rounded-2xl ${
                                meal.completed
                                  ? "bg-white/10"
                                  : "bg-white border border-gray-100"
                              }`}
                            >
                              {meal.protein}g protein
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleMeal(meal.id)}
                        className={`min-w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                          meal.completed
                            ? "bg-white text-black"
                            : "bg-black text-white"
                        }`}
                      >
                        <Check size={24} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-xl border border-white rounded-[36px] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    Weekly Progress
                  </h2>
                  <p className="text-gray-500 text-sm mt-2">
                    Slow growth. Massive payoff.
                  </p>
                </div>

                <TrendingUp className="text-gray-400" size={28} />
              </div>

              <div className="flex items-end gap-4 h-56">
                {[55, 55.4, 55.6, 55.9, 56, 56.2, 56].map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${value * 2.4}px` }}
                      transition={{ duration: 0.6, delay: index * 0.08 }}
                      className="w-full rounded-t-[28px] bg-black"
                    />

                    <p className="text-xs text-gray-400 mt-3">
                      Day {index + 1}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white rounded-[36px] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Current Weight</p>
                  <h2 className="text-4xl font-semibold mt-2">{weight}kg</h2>
                </div>

                <div className="w-20 h-20 rounded-full bg-[#f5f5f7] flex items-center justify-center">
                  <Target size={30} />
                </div>
              </div>

              <div className="mt-7">
                <div className="flex justify-between text-sm mb-2 text-gray-500">
                  <span>Progress to 75kg</span>
                  <span>{Math.round(weightProgress)}%</span>
                </div>

                <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${weightProgress}%` }}
                    className="bg-black h-full rounded-full"
                  />
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={() => setWeight((prev) => Number((prev - 0.1).toFixed(1)))}
                  className="flex-1 bg-[#f5f5f7] rounded-2xl py-3 font-medium"
                >
                  -0.1kg
                </button>

                <button
                  onClick={() => setWeight((prev) => Number((prev + 0.1).toFixed(1)))}
                  className="flex-1 bg-black text-white rounded-2xl py-3 font-medium"
                >
                  +0.1kg
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-black text-white rounded-[36px] p-6 relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Consistency</p>
                    <h2 className="text-5xl font-semibold mt-2">
                      {streak}
                    </h2>
                  </div>

                  <Trophy size={36} />
                </div>

                <p className="text-gray-400 mt-5 leading-relaxed text-sm">
                  Your body is built from repeated days, not random motivation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-xl border border-white rounded-[36px] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-500 text-sm">Water Intake</p>
                  <h2 className="text-3xl font-semibold mt-2">
                    {water}L
                  </h2>
                </div>

                <GlassWater size={30} className="text-gray-500" />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setWater((prev) => Math.max(0, prev - 1))}
                  className="flex-1 bg-[#f5f5f7] rounded-2xl py-3 font-medium"
                >
                  -1L
                </button>

                <button
                  onClick={() => setWater((prev) => prev + 1)}
                  className="flex-1 bg-black text-white rounded-2xl py-3 font-medium"
                >
                  +1L
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-white to-[#f0f0f0] border border-white rounded-[36px] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Recovery</p>
                  <h2 className="text-2xl font-semibold mt-2">
                    Sleep Target
                  </h2>
                </div>

                <Moon size={28} className="text-gray-500" />
              </div>

              <div className="mt-5 bg-white rounded-3xl p-4 border border-gray-100">
                <div className="flex justify-between text-sm mb-2">
                  <span>8 Hours</span>
                  <span>Complete</span>
                </div>

                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div className="w-[85%] bg-black h-full rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
