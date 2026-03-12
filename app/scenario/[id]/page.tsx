'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { scenarios } from '@/data/scenarios'
import { Choice, ScenarioNode, COMPETENCY_META } from '@/types'
import ChoiceButton from '@/components/ChoiceButton'
import DebriefPanel from '@/components/DebriefPanel'
import CompetencyBadge from '@/components/CompetencyBadge'
import { useProgress } from '@/hooks/useProgress'

interface HistoryEntry {
  nodeId: string
  choiceText?: string
  consequence?: string
}

export default function ScenarioPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { markComplete } = useProgress()

  const scenario = scenarios.find((s) => s.id === id)

  const [currentNodeId, setCurrentNodeId] = useState<string>('')
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [pendingChoice, setPendingChoice] = useState<Choice | null>(null)
  const [showDebrief, setShowDebrief] = useState(false)
  const [choicePath, setChoicePath] = useState<string[]>([])

  useEffect(() => {
    if (scenario) {
      setCurrentNodeId(scenario.startNodeId)
      setHistory([{ nodeId: scenario.startNodeId }])
    }
  }, [scenario])

  if (!scenario) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#6B7280]">Scenario not found.</p>
          <button onClick={() => router.push('/')} className="mt-4 text-sm underline">
            Back to Compass
          </button>
        </div>
      </div>
    )
  }

  const meta = COMPETENCY_META[scenario.competency]
  const currentNode: ScenarioNode = scenario.nodes[currentNodeId]

  if (!currentNode) return null

  const isEnding = currentNode.isEnding || !currentNode.choices

  function handleChoiceClick(choice: Choice) {
    if (pendingChoice) return
    setPendingChoice(choice)
    setChoicePath((prev) => [...prev, choice.id])
  }

  function handleAdvance() {
    if (!pendingChoice) return
    const nextNode = scenario!.nodes[pendingChoice.nextNodeId]
    const newEntry: HistoryEntry = {
      nodeId: pendingChoice.nextNodeId,
      choiceText: pendingChoice.text,
      consequence: pendingChoice.consequence,
    }
    setHistory((prev) => [...prev, newEntry])
    setCurrentNodeId(pendingChoice.nextNodeId)
    setPendingChoice(null)

    if (nextNode?.isEnding || !nextNode?.choices) {
      setShowDebrief(true)
    }
  }

  function handleRestart() {
    setCurrentNodeId(scenario!.startNodeId)
    setHistory([{ nodeId: scenario!.startNodeId }])
    setPendingChoice(null)
    setShowDebrief(false)
    setChoicePath([])
  }

  function handleComplete() {
    markComplete(scenario!.id, choicePath)
  }

  const DIFFICULTY_LABELS = ['', 'Easy', 'Medium', 'Hard']

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* top nav */}
      <div className="max-w-2xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-[#6B7280] text-sm hover:text-[#0A0A0A] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Compass
        </button>
        <div className="flex items-center gap-2">
          <CompetencyBadge competency={scenario.competency} size="sm" />
          <span className="text-xs text-[#9CA3AF]">{DIFFICULTY_LABELS[scenario.difficulty]}</span>
        </div>
      </div>

      {/* scenario header */}
      <div className="max-w-2xl mx-auto px-6 pb-6">
        <div
          className="rounded-3xl p-6"
          style={{ backgroundColor: meta.bg }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: meta.color }}>
            {scenario.character} · {scenario.setting}
          </p>
          <h1 className="text-2xl font-bold text-[#0A0A0A]">{scenario.title}</h1>
        </div>
      </div>

      {/* history trail */}
      {history.length > 1 && (
        <div className="max-w-2xl mx-auto px-6 pb-4 space-y-3">
          {history.slice(1).map((entry, i) => (
            <div key={i} className="animate-fade-in">
              {entry.choiceText && (
                <div className="flex items-start gap-3 mb-2">
                  <div
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: meta.color }}
                  />
                  <p className="text-sm font-medium text-[#0A0A0A]">{entry.choiceText}</p>
                </div>
              )}
              {entry.consequence && (
                <div className="ml-5 bg-white rounded-2xl p-4 border border-gray-100">
                  <p className="text-sm text-[#374151] leading-relaxed">{entry.consequence}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* current node */}
      <div className="max-w-2xl mx-auto px-6 pb-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 animate-fade-in">
          <p className="text-[#0A0A0A] leading-relaxed">{currentNode.text}</p>
        </div>
      </div>

      {/* choices or advance */}
      <div className="max-w-2xl mx-auto px-6 pb-20">
        {!isEnding && !pendingChoice && currentNode.choices && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-4">
              What do you do?
            </p>
            {currentNode.choices.map((choice) => (
              <ChoiceButton
                key={choice.id}
                choice={choice}
                accentColor={meta.color}
                accentBg={meta.bg}
                onSelect={handleChoiceClick}
              />
            ))}
          </div>
        )}

        {pendingChoice && (
          <div className="animate-fade-in">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: meta.color }}>
                You chose
              </p>
              <p className="text-[#0A0A0A] font-medium mb-4">{pendingChoice.text}</p>
              <p className="text-[#374151] leading-relaxed">{pendingChoice.consequence}</p>
            </div>
            <button
              onClick={handleAdvance}
              className="w-full py-4 rounded-2xl text-white font-semibold text-sm transition-colors hover:opacity-90"
              style={{ backgroundColor: meta.color }}
            >
              Continue →
            </button>
          </div>
        )}
      </div>

      {showDebrief && currentNode && (
        <DebriefPanel
          node={currentNode}
          competency={scenario.competency}
          onRestart={handleRestart}
          onComplete={handleComplete}
        />
      )}
    </div>
  )
}
