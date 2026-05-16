"use client"

import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"

interface PRPrediction {
  current: number
  day30: number
  day90: number
  day180: number
}

interface PRPredictionsProps {
  bench: PRPrediction
  squat: PRPrediction
  deadlift: PRPrediction
}

export function PRPredictions({ bench, squat, deadlift }: PRPredictionsProps) {
  const lifts = [
    { name: "Bench Press", data: bench, color: "bg-primary" },
    { name: "Squat", data: squat, color: "bg-accent" },
    { name: "Deadlift", data: deadlift, color: "bg-chart-3" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-card border border-border"
    >
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">PR Predictions</h3>
      </div>

      <div className="space-y-6">
        {lifts.map((lift, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{lift.name}</span>
              <span className="text-xs text-muted-foreground">
                Current: {lift.data.current} lbs
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "30 Days", value: lift.data.day30 },
                { label: "90 Days", value: lift.data.day90 },
                { label: "180 Days", value: lift.data.day180 },
              ].map((prediction, pIndex) => (
                <motion.div
                  key={pIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + pIndex * 0.1 }}
                  className="p-3 rounded-xl bg-secondary text-center"
                >
                  <div className="text-xs text-muted-foreground mb-1">{prediction.label}</div>
                  <div className="text-lg font-bold">{prediction.value}</div>
                  <div className="text-xs text-accent">
                    +{prediction.value - lift.data.current} lbs
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((lift.data.day180 - lift.data.current) / lift.data.current) * 100}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className={`h-full ${lift.color} rounded-full max-w-full`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
