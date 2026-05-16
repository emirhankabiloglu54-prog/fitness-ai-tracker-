"use client"

import { motion } from "framer-motion"
import { Scale, TrendingDown, TrendingUp } from "lucide-react"

interface PhysiqueEvolutionProps {
  currentWeight: number
  currentBodyFat: number
  targetWeight: number
  targetBodyFat: number
  recommendation: "bulk" | "cut" | "recomp"
}

export function PhysiqueEvolution({
  currentWeight,
  currentBodyFat,
  targetWeight,
  targetBodyFat,
  recommendation,
}: PhysiqueEvolutionProps) {
  const weightChange = targetWeight - currentWeight
  const bodyFatChange = targetBodyFat - currentBodyFat

  const getRecommendationDetails = (rec: string) => {
    switch (rec) {
      case "bulk":
        return {
          title: "BULK",
          subtitle: "Build Muscle Mass",
          color: "text-accent",
          bgColor: "bg-accent/10",
          borderColor: "border-accent/20",
        }
      case "cut":
        return {
          title: "CUT",
          subtitle: "Lose Body Fat",
          color: "text-chart-5",
          bgColor: "bg-chart-5/10",
          borderColor: "border-chart-5/20",
        }
      default:
        return {
          title: "RECOMP",
          subtitle: "Build & Burn",
          color: "text-primary",
          bgColor: "bg-primary/10",
          borderColor: "border-primary/20",
        }
    }
  }

  const recDetails = getRecommendationDetails(recommendation)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-card border border-border"
    >
      <div className="flex items-center gap-2 mb-6">
        <Scale className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Physique Evolution</h3>
      </div>

      {/* Recommendation Badge */}
      <div className={`p-4 rounded-xl ${recDetails.bgColor} border ${recDetails.borderColor} mb-6`}>
        <div className="text-center">
          <span className={`text-2xl font-bold ${recDetails.color}`}>{recDetails.title}</span>
          <p className="text-sm text-muted-foreground mt-1">{recDetails.subtitle}</p>
        </div>
      </div>

      {/* Evolution Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-secondary">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Weight</span>
            {weightChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-accent" />
            ) : (
              <TrendingDown className="w-4 h-4 text-chart-5" />
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{targetWeight}</span>
            <span className="text-sm text-muted-foreground">lbs</span>
          </div>
          <div className={`text-sm mt-1 ${weightChange >= 0 ? "text-accent" : "text-chart-5"}`}>
            {weightChange >= 0 ? "+" : ""}{weightChange} from {currentWeight}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-secondary">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Body Fat</span>
            {bodyFatChange <= 0 ? (
              <TrendingDown className="w-4 h-4 text-accent" />
            ) : (
              <TrendingUp className="w-4 h-4 text-chart-5" />
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{targetBodyFat}</span>
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          <div className={`text-sm mt-1 ${bodyFatChange <= 0 ? "text-accent" : "text-chart-5"}`}>
            {bodyFatChange >= 0 ? "+" : ""}{bodyFatChange}% from {currentBodyFat}%
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="text-center">
            <div className="text-muted-foreground">Now</div>
            <div className="font-medium mt-1">{currentWeight} lbs</div>
          </div>
          <div className="flex-1 h-1 mx-4 bg-secondary rounded-full relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            />
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">6 Months</div>
            <div className="font-medium mt-1 text-accent">{targetWeight} lbs</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
