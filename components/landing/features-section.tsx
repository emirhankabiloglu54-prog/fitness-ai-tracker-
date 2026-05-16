"use client"

import { motion } from "framer-motion"
import { Brain, LineChart, Dumbbell, Sparkles, Target, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI PR Predictions",
    description: "Get accurate predictions for your bench, squat, and deadlift in 30, 90, and 180 days",
    color: "text-primary",
  },
  {
    icon: LineChart,
    title: "Physique Evolution",
    description: "Visualize your body transformation with predicted weight and body fat changes",
    color: "text-accent",
  },
  {
    icon: Dumbbell,
    title: "Bulk or Cut",
    description: "Receive personalized recommendations based on your goals and current stats",
    color: "text-chart-3",
  },
  {
    icon: Sparkles,
    title: "Aura Score",
    description: "Track your aesthetic score and see how your physique ranks among others",
    color: "text-chart-4",
  },
  {
    icon: Target,
    title: "Weak Point Analysis",
    description: "Identify lagging muscle groups and get targeted improvement strategies",
    color: "text-chart-5",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Beautiful charts and analytics to track your journey over time",
    color: "text-primary",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4">
            Your Complete <span className="text-primary">Fitness AI</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to predict, track, and optimize your gym performance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:glow-primary"
            >
              <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
