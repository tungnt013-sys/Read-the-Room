'use client'

import { ScenarioNode, SELCompetency, COMPETENCY_META } from '@/types'
import { useRouter } from 'next/navigation'

interface Props {
  node: ScenarioNode
  competency: SELCompetency
  onRestart: () => void
  onComplete: () => void
}

export default function DebriefPanel({
  node,
  competency,
  onRestart,
  onComplete,
}: Props) {
  const router = useRouter()
  const meta = COMPETENCY_META[competency]

  function handleComplete() {
    onComplete()
    router.push('/')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-slide-up"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* colored header strip */}
        <div className="px-8 pt-8 pb-6" style={{ backgroundColor: meta.bg }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{meta.emoji}</span>
            <span
              className="text-sm font-semibold"
              style={{ color: meta.color }}
            >
              {meta.label}
            </span>
          </div>
          <h2 className="text-[#0A0A0A] text-2xl font-bold leading-snug">
            {node.outcomeLabel}
          </h2>
        </div>

        <div className="px-8 py-6 space-y-6">
          {/* ending narration */}
          <p className="text-[#374151] leading-relaxed">{node.text}</p>

          {/* SEL insight */}
          {node.competencyInsight && (
            <div
              className="rounded-2xl p-5"
              style={{ backgroundColor: meta.bg }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: meta.color }}>
                SEL Insight
              </p>
              <p className="text-[#374151] text-sm leading-relaxed">
                {node.competencyInsight}
              </p>
            </div>
          )}

          {/* reflection questions */}
          {node.reflection && node.reflection.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">
                Reflect
              </p>
              <div className="space-y-3">
                {node.reflection.map((q, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
                      style={{ backgroundColor: meta.bg, color: meta.color }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[#374151] text-sm leading-relaxed">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={onRestart}
              className="flex-1 py-3 rounded-2xl border border-gray-200 text-[#374151] font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              Try another path
            </button>
            <button
              onClick={handleComplete}
              className="flex-1 py-3 rounded-2xl text-white font-semibold text-sm transition-colors hover:opacity-90"
              style={{ backgroundColor: meta.color }}
            >
              Back to Compass
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
