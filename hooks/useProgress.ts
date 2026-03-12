'use client'

import { useEffect, useState } from 'react'

interface ProgressData {
  completedScenarios: string[]
  pathsTaken: Record<string, string[]>
}

const STORAGE_KEY = 'sel-compass-progress'

const defaultProgress: ProgressData = {
  completedScenarios: [],
  pathsTaken: {},
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(defaultProgress)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setProgress(JSON.parse(raw))
    } catch {
      // ignore
    }
    setLoaded(true)
  }, [])

  function markComplete(scenarioId: string, choicePath: string[]) {
    setProgress((prev) => {
      const next: ProgressData = {
        completedScenarios: prev.completedScenarios.includes(scenarioId)
          ? prev.completedScenarios
          : [...prev.completedScenarios, scenarioId],
        pathsTaken: { ...prev.pathsTaken, [scenarioId]: choicePath },
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  function isCompleted(scenarioId: string) {
    return progress.completedScenarios.includes(scenarioId)
  }

  function resetProgress() {
    setProgress(defaultProgress)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return { progress, loaded, markComplete, isCompleted, resetProgress }
}
