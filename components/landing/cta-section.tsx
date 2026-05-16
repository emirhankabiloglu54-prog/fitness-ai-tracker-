"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ChevronRight, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Free to try</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
          Ready to See Your <span className="text-primary text-glow">Future Self?</span>
        </h2>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Enter your stats and get instant AI predictions for your physique, PRs, and personalized recommendations
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/scan"
            className="group flex items-center gap-2 px-10 py-5 bg-primary text-primary-foreground font-bold text-lg rounded-xl glow-primary transition-all hover:scale-105"
          >
            Start Your Scan Now
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          No credit card required • Instant results
        </p>
      </motion.div>
    </section>
  )
}
