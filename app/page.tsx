"use client"

import { Navbar } from "@/components/ui/navbar"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center py-12 md:py-20">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Master Nanotechnology at Your Pace
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Learn cutting-edge nanotechnology through interactive video lessons, hands-on assignments, and expert
            guidance from industry professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Start Learning Today
            </Link>
            <Link
              href="/modules"
              className="px-8 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition font-semibold"
            >
              Explore Modules
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-8 py-12">
          {[
            { title: "Video Lessons", description: "High-quality video content from expert instructors" },
            { title: "Interactive Assignments", description: "Practical assignments to reinforce learning" },
            { title: "Track Progress", description: "Monitor your learning journey with detailed analytics" },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
