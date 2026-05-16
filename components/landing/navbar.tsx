"use client"

import Link from "next/link"
import { Activity } from "lucide-react"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between bg-card/80 backdrop-blur-lg rounded-2xl border border-border px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">PhysiqueAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/scan" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Scan
          </Link>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <Link href="/progress" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Progress
          </Link>
        </div>

        <Link
          href="/scan"
          className="px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </nav>
  )
}
