"use client"

import { Navbar } from "@/components/ui/navbar"
import { modules } from "@/lib/modules-data"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Clock, Users, Award, BookOpen, Play, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function ModuleDetailPage() {
  const params = useParams()
  const module = modules.find((m) => m.id === (params.id as string))
  const [selectedLesson, setSelectedLesson] = useState(module?.lessons[0])
  const [completedLessons, setCompletedLessons] = useState<string[]>([])

  if (!module) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-lg text-muted-foreground">Module not found</p>
        </main>
      </div>
    )
  }

  const handleCompleteLesson = () => {
    if (selectedLesson && !completedLessons.includes(selectedLesson.id)) {
      setCompletedLessons([...completedLessons, selectedLesson.id])
    }
  }

  const progress = Math.round((completedLessons.length / module.lessons.length) * 100)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link href="/modules" className="text-primary hover:underline text-sm font-medium mb-4 inline-block">
            ← Back to modules
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">{module.title}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{module.description}</p>

          {/* Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mt-8">
            {[
              { icon: Clock, label: "Duration", value: `${module.duration}h` },
              { icon: BookOpen, label: "Lessons", value: `${module.lessons.length}` },
              { icon: Users, label: "Enrolled", value: module.studentsEnrolled.toLocaleString() },
              { icon: Award, label: "Level", value: module.level },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="bg-card border border-border rounded-lg p-4">
                  <Icon className="text-primary mb-2" size={24} />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-semibold text-foreground capitalize">{stat.value}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-foreground">Course Progress</p>
            <p className="text-sm text-muted-foreground">{progress}%</p>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div className="bg-primary h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2">
            {selectedLesson && (
              <div className="space-y-6">
                {/* Video Player */}
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="aspect-video bg-muted flex items-center justify-center relative">
                    <img src="/video-lesson-player.jpg" alt="Video" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition cursor-pointer">
                      <Play className="text-white" size={64} fill="white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">{selectedLesson.title}</h2>
                    <p className="text-muted-foreground mb-6">{selectedLesson.description}</p>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={16} />
                        {selectedLesson.duration} minutes
                      </span>
                      {completedLessons.includes(selectedLesson.id) && (
                        <span className="flex items-center gap-2 text-sm text-secondary">
                          <CheckCircle size={16} />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Complete Lesson Button */}
                {!completedLessons.includes(selectedLesson.id) && (
                  <button
                    onClick={handleCompleteLesson}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
                  >
                    Mark as Completed
                  </button>
                )}

                {/* Assignments */}
                {module.assignments.length > 0 && (
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Assignments</h3>
                    <div className="space-y-4">
                      {module.assignments.map((assignment) => (
                        <div key={assignment.id} className="border border-border rounded-lg p-4">
                          <h4 className="font-semibold text-foreground mb-2">{assignment.title}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{assignment.description}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Due: {assignment.dueDate}</span>
                            <button className="text-primary font-semibold hover:underline">Start Assignment</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Lessons Sidebar */}
          <aside className="bg-card border border-border rounded-lg p-6 h-fit sticky top-20">
            <h3 className="font-semibold text-foreground mb-4">Course Content</h3>
            <div className="space-y-2">
              {module.lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className={`w-full text-left p-3 rounded-lg transition flex items-start gap-3 ${
                    selectedLesson?.id === lesson.id
                      ? "bg-primary/10 border border-primary"
                      : "hover:bg-muted border border-transparent"
                  }`}
                >
                  {completedLessons.includes(lesson.id) ? (
                    <CheckCircle className="text-secondary flex-shrink-0 mt-0.5" size={18} />
                  ) : (
                    <Play className="text-muted-foreground flex-shrink-0 mt-0.5" size={18} />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm line-clamp-2">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">{lesson.duration} min</p>
                  </div>
                </button>
              ))}
            </div>

            {completedLessons.length === module.lessons.length && (
              <button className="w-full mt-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition flex items-center justify-center gap-2">
                <Award size={18} />
                Get Certificate
              </button>
            )}
          </aside>
        </div>
      </main>
    </div>
  )
}
