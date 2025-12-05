"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
import { Calendar, FileText, CheckCircle } from "lucide-react"

interface AssignmentWithModule {
  moduleId: string
  moduleName: string
  assignment: (typeof modules)[0]["assignments"][0]
  status: "pending" | "submitted" | "graded"
  submittedDate?: string
  grade?: number
}

export default function AssignmentsPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [filter, setFilter] = useState<"all" | "pending" | "submitted" | "graded">("all")

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  // Generate assignments list from modules
  const allAssignments: AssignmentWithModule[] = modules.flatMap((module) =>
    module.assignments.map((assignment) => ({
      moduleId: module.id,
      moduleName: module.title,
      assignment,
      status: Math.random() > 0.6 ? "graded" : Math.random() > 0.5 ? "submitted" : "pending",
      submittedDate: Math.random() > 0.5 ? "2025-01-10" : undefined,
      grade: Math.random() > 0.5 ? 85 : undefined,
    })),
  )

  const filteredAssignments = filter === "all" ? allAssignments : allAssignments.filter((a) => a.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-muted text-muted-foreground"
      case "submitted":
        return "bg-secondary/10 text-secondary"
      case "graded":
        return "bg-primary/10 text-primary"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const isOverdue = (dueDate: string) => new Date(dueDate) < new Date()

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Assignments</h1>
          <p className="text-lg text-muted-foreground">Track and submit your course assignments</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {(["all", "pending", "submitted", "graded"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className="ml-2 text-sm">
                ({allAssignments.filter((a) => (status === "all" ? true : a.status === status)).length})
              </span>
            </button>
          ))}
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {filteredAssignments.length === 0 ? (
            <div className="text-center py-12 bg-card border border-border rounded-lg">
              <FileText className="mx-auto text-muted-foreground mb-4" size={48} />
              <p className="text-lg text-muted-foreground mb-4">No {filter === "all" ? "" : filter} assignments</p>
              <Link href="/modules" className="text-primary font-semibold hover:underline">
                Browse modules to get started
              </Link>
            </div>
          ) : (
            filteredAssignments.map((item) => (
              <div
                key={`${item.moduleId}-${item.assignment.id}`}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-4 gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Link href={`/modules/${item.moduleId}`} className="text-sm text-primary hover:underline">
                        {item.moduleName}
                      </Link>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(item.status)} capitalize`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.assignment.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{item.assignment.description}</p>
                  </div>

                  {item.status === "graded" && item.grade && (
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm text-muted-foreground mb-1">Grade</p>
                      <p className="text-3xl font-bold text-primary">{item.grade}%</p>
                    </div>
                  )}
                </div>

                {/* Requirements */}
                <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-2">Requirements:</p>
                  <ul className="space-y-1">
                    {item.assignment.requirements.map((req, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} />
                      Due: {item.assignment.dueDate}
                    </span>
                    {item.submittedDate && (
                      <span className="flex items-center gap-2 text-secondary">
                        <CheckCircle size={16} />
                        Submitted: {item.submittedDate}
                      </span>
                    )}
                  </div>

                  {item.status === "pending" && (
                    <Link
                      href={`/assignments/${item.assignment.id}?moduleId=${item.moduleId}`}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
                    >
                      Start Assignment
                    </Link>
                  )}
                  {item.status === "submitted" && (
                    <Link
                      href={`/assignments/${item.assignment.id}?moduleId=${item.moduleId}`}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition"
                    >
                      View Submission
                    </Link>
                  )}
                  {item.status === "graded" && (
                    <Link
                      href={`/assignments/${item.assignment.id}?moduleId=${item.moduleId}`}
                      className="px-4 py-2 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition"
                    >
                      View Feedback
                    </Link>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
