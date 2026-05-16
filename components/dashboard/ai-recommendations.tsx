"use client"

import { motion } from "framer-motion"
import { Lightbulb, Utensils, Dumbbell, Moon, Activity } from "lucide-react"

interface AIRecommendation {
  category: string
  icon: "nutrition" | "training" | "recovery" | "lifestyle"
  title: string
  description: string
}

interface AIRecommendationsProps {
  recommendations: AIRecommendation[]
}

const iconMap = {
  nutrition: Utensils,
  training: Dumbbell,
  recovery: Moon,
  lifestyle: Activity,
}

export function AIRecommendations({ recommendations }: AIRecommendationsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-card border border-border"
    >
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">AI Recommendations</h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {recommendations.map((rec, index) => {
          const Icon = iconMap[rec.icon]
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-primary uppercase tracking-wider">{rec.category}</span>
                  <h4 className="font-medium mt-1">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{rec.description}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
