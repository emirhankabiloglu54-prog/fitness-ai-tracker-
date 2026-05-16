"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/landing/navbar"
import { AuraScore } from "@/components/dashboard/aura-score"
import { PRPredictions } from "@/components/dashboard/pr-predictions"
import { PhysiqueEvolution } from "@/components/dashboard/physique-evolution"
import { WeakPoints } from "@/components/dashboard/weak-points"
import { ProgressChart } from "@/components/dashboard/progress-chart"
import { AIRecommendations } from "@/components/dashboard/ai-recommendations"
import { Activity, Share2, Download } from "lucide-react"
import Link from "next/link"

// Generate predictions based on user data
function generatePredictions(data: {
  weight: number
  height: number
  bodyFat: number
  bench: number
  squat: number
  deadlift: number
  experience: string
  goal: string
}) {
  // Experience multipliers
  const expMultiplier = {
    beginner: 1.15,
    intermediate: 1.08,
    advanced: 1.04,
    elite: 1.02,
  }[data.experience] || 1.08

  // PR predictions
  const benchPredictions = {
    current: data.bench,
    day30: Math.round(data.bench * (1 + (expMultiplier - 1) / 6)),
    day90: Math.round(data.bench * (1 + (expMultiplier - 1) / 2)),
    day180: Math.round(data.bench * expMultiplier),
  }

  const squatPredictions = {
    current: data.squat,
    day30: Math.round(data.squat * (1 + (expMultiplier - 1) / 6)),
    day90: Math.round(data.squat * (1 + (expMultiplier - 1) / 2)),
    day180: Math.round(data.squat * expMultiplier),
  }

  const deadliftPredictions = {
    current: data.deadlift,
    day30: Math.round(data.deadlift * (1 + (expMultiplier - 1) / 6)),
    day90: Math.round(data.deadlift * (1 + (expMultiplier - 1) / 2)),
    day180: Math.round(data.deadlift * expMultiplier),
  }

  // Physique predictions based on goal
  let targetWeight = data.weight
  let targetBodyFat = data.bodyFat
  let recommendation: "bulk" | "cut" | "recomp" = data.goal as "bulk" | "cut" | "recomp"

  if (data.goal === "bulk") {
    targetWeight = Math.round(data.weight * 1.08)
    targetBodyFat = Math.min(data.bodyFat + 2, 25)
  } else if (data.goal === "cut") {
    targetWeight = Math.round(data.weight * 0.92)
    targetBodyFat = Math.max(data.bodyFat - 6, 8)
  } else {
    targetWeight = data.weight
    targetBodyFat = Math.max(data.bodyFat - 3, 10)
  }

  // Aura score calculation
  const strengthScore = ((data.bench + data.squat + data.deadlift) / (data.weight * 6)) * 100
  const leanScore = (25 - data.bodyFat) * 3
  const auraScore = Math.min(Math.round((strengthScore + leanScore) / 2), 99)

  // Weak points analysis
  const total = data.bench + data.squat + data.deadlift
  const benchRatio = data.bench / total
  const squatRatio = data.squat / total
  const deadliftRatio = data.deadlift / total

  const weakPoints = [
    {
      muscle: "Chest",
      score: Math.min(Math.round(benchRatio * 300), 95),
      recommendation: benchRatio < 0.25 ? "Focus on progressive overload with bench variations" : "Maintain current chest training volume",
    },
    {
      muscle: "Legs",
      score: Math.min(Math.round(squatRatio * 280), 95),
      recommendation: squatRatio < 0.35 ? "Add more squat variations and leg accessories" : "Leg development is solid, maintain intensity",
    },
    {
      muscle: "Back",
      score: Math.min(Math.round(deadliftRatio * 260), 95),
      recommendation: deadliftRatio < 0.4 ? "Incorporate more pulling movements and deadlift variations" : "Back strength is excellent, focus on definition",
    },
    {
      muscle: "Shoulders",
      score: Math.min(Math.round(((data.bench * 0.6) / data.weight) * 100), 90),
      recommendation: "Add lateral raises and overhead pressing for balanced delts",
    },
  ].sort((a, b) => a.score - b.score)

  // Progress chart data
  const progressData = [
    { month: "Now", weight: data.weight, bodyFat: data.bodyFat, strength: data.bench + data.squat + data.deadlift },
    { month: "Month 1", weight: Math.round(data.weight + (targetWeight - data.weight) / 6), bodyFat: data.bodyFat, strength: Math.round((data.bench + data.squat + data.deadlift) * 1.02) },
    { month: "Month 2", weight: Math.round(data.weight + (targetWeight - data.weight) / 3), bodyFat: Math.round((data.bodyFat + targetBodyFat) / 2 * 10) / 10, strength: Math.round((data.bench + data.squat + data.deadlift) * 1.04) },
    { month: "Month 3", weight: Math.round(data.weight + (targetWeight - data.weight) / 2), bodyFat: Math.round((data.bodyFat * 2 + targetBodyFat) / 3 * 10) / 10, strength: Math.round((data.bench + data.squat + data.deadlift) * 1.06) },
    { month: "Month 4", weight: Math.round(data.weight + (targetWeight - data.weight) * 0.7), bodyFat: Math.round((data.bodyFat + targetBodyFat * 2) / 3 * 10) / 10, strength: Math.round((data.bench + data.squat + data.deadlift) * 1.07) },
    { month: "Month 5", weight: Math.round(data.weight + (targetWeight - data.weight) * 0.85), bodyFat: Math.round(targetBodyFat * 10) / 10, strength: Math.round((data.bench + data.squat + data.deadlift) * 1.08) },
    { month: "Month 6", weight: targetWeight, bodyFat: targetBodyFat, strength: benchPredictions.day180 + squatPredictions.day180 + deadliftPredictions.day180 },
  ]

  // AI recommendations
  const recommendations = [
    {
      category: "Nutrition",
      icon: "nutrition" as const,
      title: data.goal === "bulk" ? "Caloric Surplus" : data.goal === "cut" ? "Caloric Deficit" : "Maintenance Calories",
      description: data.goal === "bulk" 
        ? `Aim for ${Math.round(data.weight * 18)} calories daily with 1g protein per lb of bodyweight`
        : data.goal === "cut"
        ? `Target ${Math.round(data.weight * 12)} calories daily while keeping protein at 1.2g per lb`
        : `Maintain ${Math.round(data.weight * 15)} calories with high protein to support recomposition`,
    },
    {
      category: "Training",
      icon: "training" as const,
      title: "Progressive Overload",
      description: `Based on your ${data.experience} level, aim to increase weights by 2.5-5 lbs weekly on compound lifts`,
    },
    {
      category: "Recovery",
      icon: "recovery" as const,
      title: "Sleep Optimization",
      description: "Target 7-9 hours of quality sleep for optimal muscle recovery and hormone production",
    },
    {
      category: "Lifestyle",
      icon: "lifestyle" as const,
      title: "Consistency is Key",
      description: "Train 4-5 days per week with at least 48 hours between training the same muscle group",
    },
  ]

  return {
    benchPredictions,
    squatPredictions,
    deadliftPredictions,
    currentWeight: data.weight,
    currentBodyFat: data.bodyFat,
    targetWeight,
    targetBodyFat,
    recommendation,
    auraScore,
    weakPoints,
    progressData,
    recommendations,
  }
}

// Default data for demo
const defaultData = {
  weight: 175,
  height: 70,
  bodyFat: 18,
  bench: 185,
  squat: 275,
  deadlift: 315,
  experience: "intermediate",
  goal: "bulk",
}

export default function DashboardPage() {
  const [predictions, setPredictions] = useState(() => generatePredictions(defaultData))
  const [userData, setUserData] = useState(defaultData)

  useEffect(() => {
    // Load user data from sessionStorage
    const stored = sessionStorage.getItem("physiqueData")
    if (stored) {
      const data = JSON.parse(stored)
      const parsed = {
        weight: Number(data.weight) || defaultData.weight,
        height: Number(data.height) || defaultData.height,
        bodyFat: Number(data.bodyFat) || defaultData.bodyFat,
        bench: Number(data.bench) || defaultData.bench,
        squat: Number(data.squat) || defaultData.squat,
        deadlift: Number(data.deadlift) || defaultData.deadlift,
        experience: data.experience || defaultData.experience,
        goal: data.goal || defaultData.goal,
      }
      setUserData(parsed)
      setPredictions(generatePredictions(parsed))
    }
  }, [])

  return (
    <main className="min-h-screen pb-20">
      <Navbar />

      <div className="pt-32 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-primary" />
                <span className="text-sm text-primary font-medium">AI Analysis Complete</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold">Your Results Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Based on your stats: {userData.weight} lbs, {userData.bodyFat}% BF, Goal: {userData.goal}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-colors">
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <Link
                href="/progress"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
              >
                <Download className="w-4 h-4" />
                Track Progress
              </Link>
            </div>
          </motion.div>

          {/* Dashboard Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <AuraScore score={predictions.auraScore} />
              <PhysiqueEvolution
                currentWeight={predictions.currentWeight}
                currentBodyFat={predictions.currentBodyFat}
                targetWeight={predictions.targetWeight}
                targetBodyFat={predictions.targetBodyFat}
                recommendation={predictions.recommendation}
              />
            </div>

            {/* Middle Column */}
            <div className="lg:col-span-2 space-y-6">
              <PRPredictions
                bench={predictions.benchPredictions}
                squat={predictions.squatPredictions}
                deadlift={predictions.deadliftPredictions}
              />
              <ProgressChart data={predictions.progressData} />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <WeakPoints weakPoints={predictions.weakPoints} />
            <AIRecommendations recommendations={predictions.recommendations} />
          </div>
        </div>
      </div>
    </main>
  )
}
