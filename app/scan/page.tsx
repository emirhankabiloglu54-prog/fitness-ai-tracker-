"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/landing/navbar"
import { Activity, ChevronRight, Loader2, Target, TrendingUp, Zap } from "lucide-react"

type Goal = "bulk" | "cut" | "recomp"

interface FormData {
  weight: string
  height: string
  bodyFat: string
  bench: string
  squat: string
  deadlift: string
  experience: string
  goal: Goal
}

export default function ScanPage() {
  const router = useRouter()
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    weight: "",
    height: "",
    bodyFat: "",
    bench: "",
    squat: "",
    deadlift: "",
    experience: "intermediate",
    goal: "bulk",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsScanning(true)
    
    // Simulate AI scanning with progress
    for (let i = 0; i <= 100; i += 5) {
      await new Promise(resolve => setTimeout(resolve, 100))
      setScanProgress(i)
    }
    
    // Store form data in sessionStorage for the dashboard
    sessionStorage.setItem("physiqueData", JSON.stringify(formData))
    
    // Navigate to dashboard
    router.push("/dashboard")
  }

  if (isScanning) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md"
          >
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">{scanProgress}%</span>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Analyzing Your Physique</h2>
            
            <div className="space-y-3 text-left">
              {[
                { label: "Processing body metrics", complete: scanProgress >= 25 },
                { label: "Calculating PR predictions", complete: scanProgress >= 50 },
                { label: "Generating recommendations", complete: scanProgress >= 75 },
                { label: "Computing Aura Score", complete: scanProgress >= 100 },
              ].map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${step.complete ? "bg-accent" : "bg-secondary"}`}>
                    {step.complete && <span className="text-xs text-accent-foreground">✓</span>}
                  </div>
                  <span className={step.complete ? "text-foreground" : "text-muted-foreground"}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Physique Scanner</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">Enter Your Stats</h1>
            <p className="text-muted-foreground">
              Input your current metrics and the AI will predict your future physique
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Body Metrics */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Body Metrics
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Weight (lbs)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                    placeholder="175"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Height (inches)</label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    required
                    placeholder="70"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Body Fat %</label>
                  <input
                    type="number"
                    name="bodyFat"
                    value={formData.bodyFat}
                    onChange={handleChange}
                    required
                    placeholder="18"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Lifting Stats */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Current PRs (lbs)
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Bench Press</label>
                  <input
                    type="number"
                    name="bench"
                    value={formData.bench}
                    onChange={handleChange}
                    required
                    placeholder="185"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Squat</label>
                  <input
                    type="number"
                    name="squat"
                    value={formData.squat}
                    onChange={handleChange}
                    required
                    placeholder="275"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Deadlift</label>
                  <input
                    type="number"
                    name="deadlift"
                    value={formData.deadlift}
                    onChange={handleChange}
                    required
                    placeholder="315"
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Experience & Goals */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-chart-3" />
                Experience & Goals
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Training Experience</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  >
                    <option value="beginner">Beginner (0-1 years)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="advanced">Advanced (3-5 years)</option>
                    <option value="elite">Elite (5+ years)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Goal</label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                  >
                    <option value="bulk">Bulk - Build Muscle</option>
                    <option value="cut">Cut - Lose Fat</option>
                    <option value="recomp">Recomp - Both</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isScanning}
              className="w-full flex items-center justify-center gap-2 px-8 py-5 bg-primary text-primary-foreground font-bold text-lg rounded-xl glow-primary transition-all disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze My Physique
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </main>
  )
}
