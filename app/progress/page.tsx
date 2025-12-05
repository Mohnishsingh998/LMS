"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useProgress } from "@/context/progress-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { modules } from "@/lib/modules-data"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp, Clock, CheckCircle2, BookOpen } from "lucide-react"

export default function ProgressPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const { progress } = useProgress()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  // Mock data for charts
  const learningData = [
    { week: "Week 1", hours: 4 },
    { week: "Week 2", hours: 6 },
    { week: "Week 3", hours: 5 },
    { week: "Week 4", hours: 8 },
    { week: "Week 5", hours: 7 },
  ]

  const moduleStats = modules.map((module) => ({
    name: module.title.substring(0, 20),
    progress: Math.floor(Math.random() * 100),
    students: module.studentsEnrolled,
  }))

  const totalHours = modules.reduce((acc, m) => acc + m.duration, 0)
  const completedModules = Math.floor(modules.length * 0.6)
  const assignments = modules.reduce((acc, m) => acc + m.assignments.length, 0)

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Learning Progress</h1>
          <p className="text-lg text-muted-foreground">Track your learning journey and achievements</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Clock, label: "Total Learning Hours", value: totalHours.toString(), color: "text-blue-500" },
            {
              icon: CheckCircle2,
              label: "Modules Completed",
              value: completedModules.toString(),
              color: "text-green-500",
            },
            {
              icon: BookOpen,
              label: "Active Modules",
              value: (modules.length - completedModules).toString(),
              color: "text-purple-500",
            },
            { icon: TrendingUp, label: "Average Progress", value: "68%", color: "text-orange-500" },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <Icon className={`${stat.color} mb-3`} size={28} />
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Learning Hours Over Time */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Learning Hours Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={learningData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
                <Line
                  type="monotone"
                  dataKey="hours"
                  stroke="var(--color-primary)"
                  dot={{ fill: "var(--color-primary)" }}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Module Progress */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Module Progress</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={moduleStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
                <Bar dataKey="progress" fill="var(--color-secondary)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Module Progress */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Detailed Module Progress</h2>
          <div className="space-y-4">
            {modules.map((module, i) => {
              const moduleProgress = Math.floor(Math.random() * 100)
              return (
                <div key={module.id} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-foreground">{module.title}</h3>
                    <span className="text-sm font-bold text-primary">{moduleProgress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-300"
                      style={{ width: `${moduleProgress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>{module.lessons.length} lessons</span>
                    <span>{module.assignments.length} assignments</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
