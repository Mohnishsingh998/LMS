"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { MessageSquare } from "lucide-react"

export default function SubmissionReviewPage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()
  const [grade, setGrade] = useState("")
  const [feedback, setFeedback] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      router.push("/login")
    }
  }, [isAuthenticated, user, router])

  const handleSubmitGrade = async () => {
    setLoading(true)
    try {
      // TODO: Submit grade and feedback to backend
      await new Promise((resolve) => setTimeout(resolve, 1000))
      router.push("/admin?tab=submissions")
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated || user?.role !== "admin") return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/admin?tab=submissions"
          className="text-primary hover:underline text-sm font-medium mb-8 inline-block"
        >
          ← Back to submissions
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Student Info */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Assignment Submission</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Student Name</label>
                  <p className="text-foreground font-medium">John Doe</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Assignment</label>
                  <p className="text-foreground font-medium">Nanoparticle Identification</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Submitted</label>
                  <p className="text-foreground font-medium">2025-01-12</p>
                </div>
              </div>
            </div>

            {/* Submission Content */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Submission</h3>
              <div className="bg-muted/30 rounded-lg p-4 text-muted-foreground text-sm leading-relaxed">
                <p className="mb-4">
                  The student has submitted a comprehensive report on nanoparticle identification including:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Detailed classification matrix of different nanoparticles</li>
                  <li>Microscopy analysis results</li>
                  <li>Chemical composition breakdown</li>
                  <li>Real-world application examples</li>
                </ul>
                <p>
                  The report demonstrates good understanding of the fundamentals and practical knowledge of
                  nanotechnology principles.
                </p>
              </div>
            </div>

            {/* Attachments */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Attachments</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm text-foreground font-medium">assignment_report.pdf</span>
                  <button className="text-primary hover:underline text-xs font-medium">Download</button>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm text-foreground font-medium">classification_matrix.xlsx</span>
                  <button className="text-primary hover:underline text-xs font-medium">Download</button>
                </div>
              </div>
            </div>
          </div>

          {/* Grading Sidebar */}
          <aside className="bg-card border border-border rounded-lg p-6 h-fit sticky top-20">
            <h3 className="font-semibold text-foreground mb-6">Grade & Feedback</h3>

            <div className="space-y-4">
              {/* Grade Input */}
              <div>
                <label htmlFor="grade" className="block text-sm font-medium text-foreground mb-2">
                  Grade (0-100)
                </label>
                <input
                  id="grade"
                  type="number"
                  min="0"
                  max="100"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="85"
                  className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                />
              </div>

              {/* Feedback */}
              <div>
                <label htmlFor="feedback" className="block text-sm font-medium text-foreground mb-2">
                  Feedback
                </label>
                <textarea
                  id="feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Provide constructive feedback for the student..."
                  rows={8}
                  className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <button
                onClick={handleSubmitGrade}
                disabled={!grade || loading}
                className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting..." : "Submit Grade"}
              </button>

              <button className="w-full py-2 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition flex items-center justify-center gap-2">
                <MessageSquare size={18} />
                Send Message
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
