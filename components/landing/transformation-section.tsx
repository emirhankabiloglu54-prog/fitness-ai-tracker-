"use client"

import { motion } from "framer-motion"
import { TrendingUp, Zap, Target } from "lucide-react"

const transformations = [
  {
    name: "Alex M.",
    before: { weight: 165, bodyFat: 22, bench: 135 },
    after: { weight: 175, bodyFat: 14, bench: 225 },
    duration: "6 months",
    quote: "The AI predictions were scary accurate",
    auraScore: 87,
  },
  {
    name: "Jordan K.",
    before: { weight: 200, bodyFat: 28, bench: 185 },
    after: { weight: 185, bodyFat: 16, bench: 245 },
    duration: "4 months",
    quote: "Finally understood my weak points",
    auraScore: 92,
  },
  {
    name: "Sam R.",
    before: { weight: 145, bodyFat: 18, bench: 95 },
    after: { weight: 165, bodyFat: 12, bench: 185 },
    duration: "8 months",
    quote: "Bulk predictions were spot on",
    auraScore: 84,
  },
]

export function TransformationSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent uppercase tracking-wider">Transformations</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4">
            Real <span className="text-accent">Results</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how our AI predictions helped others achieve their fitness goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {transformations.map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 rounded-2xl gradient-border bg-card overflow-hidden"
            >
              {/* Aura Score Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-bold">
                <Zap className="w-4 h-4" />
                {person.auraScore}
              </div>

              <h3 className="text-lg font-semibold mb-4">{person.name}</h3>
              
              {/* Before/After Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Weight</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{person.before.weight} lbs</span>
                    <TrendingUp className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-foreground">{person.after.weight} lbs</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Body Fat</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{person.before.bodyFat}%</span>
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{person.after.bodyFat}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Bench PR</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{person.before.bench} lbs</span>
                    <TrendingUp className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-foreground">{person.after.bench} lbs</span>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <p className="text-sm text-muted-foreground italic mb-4">&quot;{person.quote}&quot;</p>
              
              {/* Duration */}
              <div className="text-xs text-primary font-medium">{person.duration} transformation</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
