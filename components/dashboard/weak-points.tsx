"use client"

import { motion } from "framer-motion"
import { Target, AlertTriangle, CheckCircle } from "lucide-react"

interface WeakPoint {
  muscle: string
  score: number
  recommendation: string
}

interface WeakPointsProps {
  weakPoints: WeakPoint[]
}

export function WeakPoints({ weakPoints }: WeakPointsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-accent"
    if (score >= 60) return "text-primary"
    if (score >= 40) return "text-chart-3"
    return "text-chart-5"
  }

  const getScoreIcon = (score: number) => {
    if (score >= 70) return <CheckCircle className="w-4 h-4 text-accent" />
    return <AlertTriangle className="w-4 h-4 text-chart-3" />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-card border border-border"
    >
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Weak Point Analysis</h3>
      </div>

      <div className="space-y-4">
        {weakPoints.map((point, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-secondary"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {getScoreIcon(point.score)}
                <span className="font-medium">{point.muscle}</span>
              </div>
              <span className={`font-bold ${getScoreColor(point.score)}`}>
                {point.score}/100
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${point.score}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className={`h-full rounded-full ${
                  point.score >= 80 ? "bg-accent" :
                  point.score >= 60 ? "bg-primary" :
                  point.score >= 40 ? "bg-chart-3" : "bg-chart-5"
                }`}
              />
            </div>

            <p className="text-xs text-muted-foreground">{point.recommendation}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
