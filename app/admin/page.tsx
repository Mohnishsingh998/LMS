"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
import { Users, BookOpen, DollarSign, AlertCircle, Settings } from "lucide-react"

export default function AdminDashboard() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()
  const [selectedTab, setSelectedTab] = useState("overview")

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      router.push("/login")
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.role !== "admin") return null

  const totalStudents = 5250
  const totalRevenue = 125400
  const activeModules = modules.length
  const pendingReviews = 12

  const recentSubmissions = [
    {
      id: 1,
      student: "John Doe",
      assignment: "Nanoparticle Identification",
      status: "pending",
      submittedAt: "2025-01-12",
    },
    {
      id: 2,
      student: "Jane Smith",
      assignment: "Materials Synthesis Project",
      status: "submitted",
      submittedAt: "2025-01-11",
    },
    {
      id: 3,
      student: "Alex Johnson",
      assignment: "Medical Application Case Study",
      status: "pending",
      submittedAt: "2025-01-10",
    },
    {
      id: 4,
      student: "Sarah Williams",
      assignment: "Nanoparticle Identification",
      status: "graded",
      submittedAt: "2025-01-09",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage courses, students, and submissions</p>
          </div>
          <Link
            href="/admin/settings"
            className="flex items-center gap-2 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition"
          >
            <Settings size={18} />
            Settings
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Users, label: "Total Students", value: totalStudents.toLocaleString() },
            { icon: DollarSign, label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}` },
            { icon: BookOpen, label: "Active Modules", value: activeModules },
            { icon: AlertCircle, label: "Pending Reviews", value: pendingReviews, highlighted: true },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className={`p-6 rounded-lg border transition ${
                  stat.highlighted ? "bg-destructive/10 border-destructive/30" : "bg-card border-border hover:shadow-lg"
                }`}
              >
                <Icon className={stat.highlighted ? "text-destructive" : "text-primary"} size={28} className="mb-3" />
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          {["overview", "submissions", "modules", "users"].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-3 font-medium border-b-2 transition -mb-px ${
                selectedTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {selectedTab === "overview" && (
          <div className="space-y-8">
            {/* Revenue Chart */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">Revenue Overview</h2>
              <div className="space-y-4">
                {[
                  { module: "Nanomaterials and Applications", revenue: 44550, percentage: 35 },
                  { module: "Nanotechnology in Medicine", revenue: 47760, percentage: 38 },
                  { module: "Introduction to Nanotechnology", revenue: 33090, percentage: 26 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">{item.module}</span>
                      <span className="text-sm font-bold text-foreground">${item.revenue.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary h-full transition-all duration-300"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    href="/admin/modules/new"
                    className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition text-center"
                  >
                    Create New Module
                  </Link>
                  <Link
                    href="/admin/users"
                    className="block px-4 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition text-center"
                  >
                    Manage Users
                  </Link>
                </div>
              </div>

              <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">System Health</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Server Status</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-600 rounded text-xs font-medium">
                      Healthy
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Database</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-600 rounded text-xs font-medium">
                      Connected
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Last Backup</span>
                    <span className="text-foreground font-medium">2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Submissions Tab */}
        {selectedTab === "submissions" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Student</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Assignment</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Submitted</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSubmissions.map((submission) => (
                      <tr key={submission.id} className="border-b border-border hover:bg-muted/50 transition">
                        <td className="px-6 py-3 text-sm text-foreground">{submission.student}</td>
                        <td className="px-6 py-3 text-sm text-muted-foreground">{submission.assignment}</td>
                        <td className="px-6 py-3 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              submission.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-600"
                                : submission.status === "submitted"
                                  ? "bg-blue-500/20 text-blue-600"
                                  : "bg-green-500/20 text-green-600"
                            }`}
                          >
                            {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-sm text-muted-foreground">{submission.submittedAt}</td>
                        <td className="px-6 py-3 text-sm">
                          <button className="text-primary hover:underline font-medium">
                            {submission.status === "pending" ? "Review" : "View"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Modules Tab */}
        {selectedTab === "modules" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => (
                <div key={module.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{module.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    {module.lessons.length} lessons • {module.assignments.length} assignments
                  </p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-muted-foreground">{module.studentsEnrolled} students</span>
                    {module.isPremium && (
                      <span className="px-2 py-1 bg-accent text-accent-foreground rounded text-xs font-medium">
                        Premium
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/modules/${module.id}`}
                      className="flex-1 px-3 py-2 bg-muted text-foreground rounded text-xs font-medium hover:bg-muted/80 transition text-center"
                    >
                      Edit
                    </Link>
                    <button className="flex-1 px-3 py-2 border border-destructive text-destructive rounded text-xs font-medium hover:bg-destructive/5 transition">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {selectedTab === "users" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "John Doe", email: "john@example.com", status: "active", joined: "2025-01-01" },
                      { name: "Jane Smith", email: "jane@example.com", status: "active", joined: "2025-01-02" },
                      { name: "Alex Johnson", email: "alex@example.com", status: "active", joined: "2025-01-03" },
                    ].map((student, i) => (
                      <tr key={i} className="border-b border-border hover:bg-muted/50 transition">
                        <td className="px-6 py-3 text-sm text-foreground">{student.name}</td>
                        <td className="px-6 py-3 text-sm text-muted-foreground">{student.email}</td>
                        <td className="px-6 py-3 text-sm">
                          <span className="px-3 py-1 bg-green-500/20 text-green-600 rounded-full text-xs font-medium">
                            {student.status}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-sm text-muted-foreground">{student.joined}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
