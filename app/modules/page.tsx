"use client"

import { Navbar } from "@/components/ui/navbar"
import { modules } from "@/lib/modules-data"
import Link from "next/link"
import { Clock, Users, Filter } from "lucide-react"
import { useState } from "react"

export default function ModulesPage() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const levels = ["beginner", "intermediate", "advanced"]
  const categories = Array.from(new Set(modules.map((m) => m.category)))

  const filteredModules = modules.filter((module) => {
    if (selectedLevel && module.level !== selectedLevel) return false
    if (selectedCategory && module.category !== selectedCategory) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-2">Browse Modules</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Explore our comprehensive collection of nanotechnology courses
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-20 space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Filter size={18} />
                  Filters
                </h3>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-3">Difficulty Level</h4>
                <div className="space-y-2">
                  {levels.map((level) => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedLevel === level}
                        onChange={() => setSelectedLevel(selectedLevel === level ? null : level)}
                        className="rounded"
                      />
                      <span className="text-sm text-muted-foreground capitalize">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                        className="rounded"
                      />
                      <span className="text-sm text-muted-foreground">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {(selectedLevel || selectedCategory) && (
                <button
                  onClick={() => {
                    setSelectedLevel(null)
                    setSelectedCategory(null)
                  }}
                  className="w-full py-2 text-sm text-primary hover:underline font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          </aside>

          {/* Modules Grid */}
          <div className="flex-1">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModules.map((module) => (
                <Link key={module.id} href={`/modules/${module.id}`}>
                  <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer h-full flex flex-col group">
                    <div className="aspect-video bg-muted overflow-hidden relative">
                      <img
                        src={module.image || "/placeholder.svg"}
                        alt={module.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition"
                      />
                      {module.isPremium && (
                        <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                          Premium
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{module.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{module.description}</p>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {module.duration}h
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {module.studentsEnrolled.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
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

            {filteredModules.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No modules match your filters</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
