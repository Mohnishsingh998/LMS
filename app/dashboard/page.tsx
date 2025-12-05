"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
import { BookOpen, Users, Clock, Award } from "lucide-react"

export default function DashboardPage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-lg text-muted-foreground">Continue your nanotechnology learning journey</p>
        </section>

        {/* Stats Cards */}
        <section className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: BookOpen, label: "Modules Enrolled", value: "2" },
            { icon: Clock, label: "Hours Completed", value: "24" },
            { icon: Users, label: "Community Members", value: "5.2K" },
            { icon: Award, label: "Certificates Earned", value: "1" },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition">
                <Icon className="text-primary mb-3" size={28} />
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </section>

        {/* Continue Learning */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Continue Learning</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {modules.slice(0, 2).map((module) => (
              <Link key={module.id} href={`/modules/${module.id}`}>
                <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer h-full">
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={module.image || "/placeholder.svg"}
                      alt={module.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{module.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{module.description}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{module.duration}h course</span>
                      <span>{module.level}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Modules */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Available Modules</h2>
            <Link href="/modules" className="text-primary font-semibold hover:underline">
              View all
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {modules.map((module) => (
              <Link key={module.id} href={`/modules/${module.id}`}>
                <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer h-full flex flex-col">
                  <div className="aspect-video bg-muted overflow-hidden relative">
                    <img
                      src={module.image || "/placeholder.svg"}
                      alt={module.title}
                      className="w-full h-full object-cover"
                    />
                    {module.isPremium && (
                      <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        Premium
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground flex-1">{module.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{module.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {module.duration}h
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {module.studentsEnrolled.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary uppercase">{module.level}</span>
                      {module.price > 0 ? (
                        <span className="font-bold text-foreground">${module.price}</span>
                      ) : (
                        <span className="text-xs font-medium text-secondary">Free</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
