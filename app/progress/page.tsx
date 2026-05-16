"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/landing/navbar"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts"
import {
  Activity,
  Calendar,
  ChevronDown,
  Dumbbell,
  Plus,
  Scale,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react"

// Mock progress data
const progressHistory = [
  { date: "Jan 1", weight: 175, bodyFat: 18, bench: 185, squat: 275, deadlift: 315, aura: 72 },
  { date: "Jan 15", weight: 176, bodyFat: 17.5, bench: 190, squat: 285, deadlift: 325, aura: 74 },
  { date: "Feb 1", weight: 178, bodyFat: 17, bench: 195, squat: 295, deadlift: 335, aura: 76 },
  { date: "Feb 15", weight: 179, bodyFat: 16.5, bench: 200, squat: 305, deadlift: 345, aura: 78 },
  { date: "Mar 1", weight: 180, bodyFat: 16, bench: 205, squat: 315, deadlift: 355, aura: 80 },
  { date: "Mar 15", weight: 181, bodyFat: 15.5, bench: 210, squat: 325, deadlift: 365, aura: 82 },
  { date: "Apr 1", weight: 182, bodyFat: 15, bench: 215, squat: 335, deadlift: 375, aura: 84 },
  { date: "Apr 15", weight: 183, bodyFat: 14.5, bench: 220, squat: 345, deadlift: 385, aura: 86 },
]

const milestones = [
  { lift: "Bench Press", current: 220, goal: 225, icon: "bench" },
  { lift: "Squat", current: 345, goal: 405, icon: "squat" },
  { lift: "Deadlift", current: 385, goal: 495, icon: "deadlift" },
]

type MetricType = "weight" | "bodyFat" | "strength" | "aura"

export default function ProgressPage() {
  const [activeMetric, setActiveMetric] = useState<MetricType>("strength")
  const [showLogModal, setShowLogModal] = useState(false)
  const [logData, setLogData] = useState({
    weight: "",
    bodyFat: "",
    bench: "",
    squat: "",
    deadlift: "",
  })

  const metrics: { key: MetricType; label: string; icon: React.ReactNode; color: string }[] = [
    { key: "weight", label: "Weight", icon: <Scale className="w-4 h-4" />, color: "text-primary" },
    { key: "bodyFat", label: "Body Fat", icon: <Target className="w-4 h-4" />, color: "text-chart-5" },
    { key: "strength", label: "Total Strength", icon: <Dumbbell className="w-4 h-4" />, color: "text-accent" },
    { key: "aura", label: "Aura Score", icon: <Zap className="w-4 h-4" />, color: "text-chart-3" },
  ]

  const getChartData = () => {
    return progressHistory.map(entry => ({
      ...entry,
      strength: entry.bench + entry.squat + entry.deadlift,
    }))
  }

  const getLatestStats = () => {
    const latest = progressHistory[progressHistory.length - 1]
    const previous = progressHistory[progressHistory.length - 2]
    return {
      weight: { value: latest.weight, change: latest.weight - previous.weight },
      bodyFat: { value: latest.bodyFat, change: latest.bodyFat - previous.bodyFat },
      strength: { 
        value: latest.bench + latest.squat + latest.deadlift, 
        change: (latest.bench + latest.squat + latest.deadlift) - (previous.bench + previous.squat + previous.deadlift) 
      },
      aura: { value: latest.aura, change: latest.aura - previous.aura },
    }
  }

  const stats = getLatestStats()

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    setShowLogModal(false)
    setLogData({ weight: "", bodyFat: "", bench: "", squat: "", deadlift: "" })
  }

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
                <span className="text-sm text-primary font-medium">Progress Tracking</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold">Your Journey</h1>
              <p className="text-muted-foreground mt-2">
                Track your transformation over time
              </p>
            </div>

            <button
              onClick={() => setShowLogModal(true)}
              className="flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Log Progress
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {metrics.map((metric, index) => (
              <button
                key={metric.key}
                onClick={() => setActiveMetric(metric.key)}
                className={`p-4 rounded-2xl border transition-all ${
                  activeMetric === metric.key
                    ? "bg-card border-primary glow-primary"
                    : "bg-card/50 border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-secondary flex items-center justify-center ${metric.color}`}>
                    {metric.icon}
                  </div>
                  {stats[metric.key].change !== 0 && (
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        (metric.key === "bodyFat" ? stats[metric.key].change < 0 : stats[metric.key].change > 0)
                          ? "bg-accent/20 text-accent"
                          : "bg-chart-5/20 text-chart-5"
                      }`}
                    >
                      {stats[metric.key].change > 0 ? "+" : ""}
                      {metric.key === "bodyFat" 
                        ? `${stats[metric.key].change}%`
                        : metric.key === "aura"
                        ? stats[metric.key].change
                        : `${stats[metric.key].change} lbs`}
                    </span>
                  )}
                </div>
                <div className="text-left">
                  <div className="text-2xl font-bold">
                    {stats[metric.key].value}
                    <span className="text-sm text-muted-foreground ml-1">
                      {metric.key === "bodyFat" ? "%" : metric.key === "aura" ? "" : "lbs"}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Main Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-card border border-border mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">
                  {metrics.find(m => m.key === activeMetric)?.label} Progress
                </h3>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-sm">
                <Calendar className="w-4 h-4" />
                Last 4 months
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.75 0.18 185)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.75 0.18 185)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.02 260)" />
                  <XAxis
                    dataKey="date"
                    stroke="oklch(0.6 0 0)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="oklch(0.6 0 0)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    domain={["dataMin - 5", "dataMax + 5"]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.12 0.015 260)",
                      border: "1px solid oklch(0.22 0.02 260)",
                      borderRadius: "12px",
                      color: "oklch(0.95 0 0)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={activeMetric}
                    stroke="oklch(0.75 0.18 185)"
                    strokeWidth={2}
                    fill="url(#colorMetric)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* PR Milestones */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl bg-card border border-border"
            >
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">PR Milestones</h3>
              </div>

              <div className="space-y-6">
                {milestones.map((milestone, index) => {
                  const progress = (milestone.current / milestone.goal) * 100
                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{milestone.lift}</span>
                        <span className="text-sm text-muted-foreground">
                          {milestone.current} / {milestone.goal} lbs
                        </span>
                      </div>
                      <div className="h-3 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-muted-foreground">
                          {Math.round(progress)}% to goal
                        </span>
                        <span className="text-xs text-accent">
                          {milestone.goal - milestone.current} lbs to go
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            {/* Lift Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-2xl bg-card border border-border"
            >
              <div className="flex items-center gap-2 mb-6">
                <Dumbbell className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Lift Breakdown</h3>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: "Bench", current: 220, initial: 185 },
                      { name: "Squat", current: 345, initial: 275 },
                      { name: "Deadlift", current: 385, initial: 315 },
                    ]}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.02 260)" />
                    <XAxis
                      dataKey="name"
                      stroke="oklch(0.6 0 0)"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="oklch(0.6 0 0)"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.12 0.015 260)",
                        border: "1px solid oklch(0.22 0.02 260)",
                        borderRadius: "12px",
                        color: "oklch(0.95 0 0)",
                      }}
                    />
                    <Bar dataKey="initial" fill="oklch(0.22 0.02 260)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="current" fill="oklch(0.75 0.18 185)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-border" />
                  <span className="text-sm text-muted-foreground">Starting</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Current</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Log Progress Modal */}
      <AnimatePresence>
        {showLogModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => setShowLogModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-md p-6 rounded-2xl bg-card border border-border"
            >
              <h2 className="text-xl font-bold mb-6">Log Your Progress</h2>
              
              <form onSubmit={handleLogSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Weight (lbs)</label>
                    <input
                      type="number"
                      value={logData.weight}
                      onChange={e => setLogData(prev => ({ ...prev, weight: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                      placeholder="183"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Body Fat %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={logData.bodyFat}
                      onChange={e => setLogData(prev => ({ ...prev, bodyFat: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                      placeholder="14.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Bench</label>
                    <input
                      type="number"
                      value={logData.bench}
                      onChange={e => setLogData(prev => ({ ...prev, bench: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                      placeholder="220"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Squat</label>
                    <input
                      type="number"
                      value={logData.squat}
                      onChange={e => setLogData(prev => ({ ...prev, squat: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                      placeholder="345"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Deadlift</label>
                    <input
                      type="number"
                      value={logData.deadlift}
                      onChange={e => setLogData(prev => ({ ...prev, deadlift: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
                      placeholder="385"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="flex-1 px-4 py-3 bg-secondary text-secondary-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Save Progress
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
