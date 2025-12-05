"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"

interface ModuleProgress {
  moduleId: string
  completed: boolean
  progress: number // 0-100
  videosWatched: number
  assignmentsSubmitted: number
}

interface ProgressContextType {
  progress: ModuleProgress[]
  getModuleProgress: (moduleId: string) => ModuleProgress | undefined
  updateModuleProgress: (moduleId: string, progress: Partial<ModuleProgress>) => void
  isModuleUnlocked: (moduleId: string) => boolean
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ModuleProgress[]>([])

  const getModuleProgress = (moduleId: string) => {
    return progress.find((p) => p.moduleId === moduleId)
  }

  const updateModuleProgress = (moduleId: string, updates: Partial<ModuleProgress>) => {
    setProgress((prev) => {
      const existing = prev.find((p) => p.moduleId === moduleId)
      if (existing) {
        return prev.map((p) => (p.moduleId === moduleId ? { ...p, ...updates } : p))
      }
      return [
        ...prev,
        { moduleId, completed: false, progress: 0, videosWatched: 0, assignmentsSubmitted: 0, ...updates },
      ]
    })
  }

  const isModuleUnlocked = (moduleId: string) => {
    // TODO: Implement unlock logic based on requirements
    return true
  }

  return (
    <ProgressContext.Provider
      value={{
        progress,
        getModuleProgress,
        updateModuleProgress,
        isModuleUnlocked,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error("useProgress must be used within ProgressProvider")
  }
  return context
}
