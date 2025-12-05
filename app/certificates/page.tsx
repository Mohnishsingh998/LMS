"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import { Download, Share2, Award } from "lucide-react"

interface Certificate {
  id: string
  moduleName: string
  completedDate: string
  certificateId: string
  score?: number
}

export default function CertificatesPage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  // Mock certificates data
  const certificates: Certificate[] = [
    {
      id: "1",
      moduleName: "Introduction to Nanotechnology",
      completedDate: "2025-01-15",
      certificateId: "CERT-2025-001",
      score: 92,
    },
  ]

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Certificates</h1>
          <p className="text-lg text-muted-foreground">Showcase your achievements in nanotechnology learning</p>
        </div>

        {certificates.length === 0 ? (
          <div className="text-center py-20 bg-card border border-border rounded-lg">
            <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No Certificates Yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Complete a course to earn your certificate of achievement
            </p>
            <Link
              href="/modules"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              Browse Modules
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {certificates.map((cert) => (
              <div key={cert.id} className="bg-card border border-border rounded-lg p-8">
                {/* Certificate Card */}
                <div className="mb-6 p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary rounded-lg">
                  <div className="text-center">
                    <div className="mb-4 flex justify-center">
                      <Award className="text-primary" size={48} />
                    </div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                      Certificate of Completion
                    </p>
                    <h2 className="text-3xl font-bold text-foreground mb-2">{cert.moduleName}</h2>
                    <p className="text-foreground mb-6">
                      This certifies that <span className="font-semibold">{user?.name}</span> has successfully completed
                      the course
                    </p>
                    {cert.score && <p className="text-lg font-semibold text-primary mb-6">Score: {cert.score}%</p>}
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Completed: {cert.completedDate}</p>
                      <p>Certificate ID: {cert.certificateId}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition">
                    <Download size={18} />
                    Download PDF
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition">
                    <Share2 size={18} />
                    Share
                  </button>
                  <button className="flex-1 px-4 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* How It Works */}
        <div className="mt-16 bg-card border border-border rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">How to Earn Certificates</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Enroll in Course", description: "Choose a course and start learning" },
              { step: "2", title: "Complete Requirements", description: "Watch all lessons and submit assignments" },
              { step: "3", title: "Earn Certificate", description: "Receive your certificate upon completion" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center mx-auto mb-4 text-lg">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
