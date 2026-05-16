"use client"

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

interface AuraScoreProps {
  score: number
  label?: string
}

export function AuraScore({ score, label = "Aura Score" }: AuraScoreProps) {
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (score / 100) * circumference

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-accent"
    if (score >= 75) return "text-primary"
    if (score >= 60) return "text-chart-3"
    return "text-chart-5"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Elite"
    if (score >= 75) return "Advanced"
    if (score >= 60) return "Solid"
    return "Developing"
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 rounded-2xl bg-card border border-border text-center"
    >
      <div className="flex items-center justify-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">{label}</h3>
      </div>

      <div className="relative w-32 h-32 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-secondary"
          />
          <motion.circle
            cx="64"
            cy="64"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            className={getScoreColor(score)}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`text-3xl font-bold ${getScoreColor(score)}`}
          >
            {score}
          </motion.span>
        </div>
      </div>

      <div className={`text-sm font-medium ${getScoreColor(score)}`}>
        {getScoreLabel(score)}
      </div>
    </motion.div>
  )
}
