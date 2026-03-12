'use client'

import { useState } from 'react'
import { scenarios } from '@/data/scenarios'
import { SELCompetency, COMPETENCY_META } from '@/types'
import ScenarioCard from '@/components/ScenarioCard'
import { useProgress } from '@/hooks/useProgress'
import { useRouter } from 'next/navigation'

type DifficultyFilter = 'all' | 1 | 2 | 3
type CompetencyFilter = 'all' | SELCompetency

const TOPIC_SUGGESTIONS = [
  'Bullying or exclusion', 'Sexual harassment', 'Academic pressure',
  'Social media drama', 'Racial bias', 'Friend group conflict',
  'Mental health stigma', 'Cheating & academic integrity',
]

const DIFFICULTY_OPTIONS: { value: DifficultyFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 1, label: 'Easy' },
  { value: 2, label: 'Medium' },
  { value: 3, label: 'Hard' },
]

export default function HomePage() {
  const router = useRouter()
  const { isCompleted } = useProgress()
  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all')
  const [compFilter, setCompFilter] = useState<CompetencyFilter>('all')
  const [showBuildModal, setShowBuildModal] = useState(false)

  const filtered = scenarios.filter((s) => {
    if (diffFilter !== 'all' && s.difficulty !== diffFilter) return false
    if (compFilter !== 'all' && s.competency !== compFilter) return false
    return true
  })

  function handleRandom() {
    const unplayed = filtered.filter((s) => !isCompleted(s.id))
    const pool = unplayed.length > 0 ? unplayed : filtered
    if (pool.length === 0) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    router.push(`/scenario/${pick.id}`)
  }


  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* hero */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <h1 className="text-5xl font-bold text-[#0A0A0A] tracking-tight leading-none">
              Read the Room
            </h1>
            <p className="text-[#6B7280] text-lg mt-3 leading-relaxed max-w-lg">
              Real scenarios. No script. Just you figuring out where you stand.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            {/* Build Your Own — coming soon */}
            <div className="relative">
              <button
                onClick={() => setShowBuildModal(true)}
                className="flex items-center gap-2 bg-white border border-dashed border-gray-300 text-[#6B7280] rounded-2xl px-5 py-3 text-sm font-semibold hover:border-[#A78BFA] hover:text-[#A78BFA] transition-colors"
              >
                <span>✦</span> Build Your Own
              </button>
              <span className="absolute -top-2.5 -right-2.5 bg-[#A78BFA] text-white text-[10px] font-bold px-2 py-0.5 rounded-full leading-tight tracking-wide uppercase shadow-sm">
                Soon
              </span>
            </div>

            <button
              onClick={handleRandom}
              className="bg-[#0A0A0A] text-white rounded-2xl px-5 py-3 text-sm font-semibold hover:bg-[#1a1a1a] transition-colors whitespace-nowrap"
            >
              Random ↗
            </button>
          </div>
        </div>
      </div>

      {/* filters */}
      <div className="max-w-5xl mx-auto px-6 pb-8">
        <div className="flex flex-wrap gap-4">
          {/* difficulty */}
          <div className="flex items-center gap-1 bg-white rounded-2xl p-1 shadow-sm border border-gray-100">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={String(opt.value)}
                onClick={() => setDiffFilter(opt.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  diffFilter === opt.value
                    ? 'bg-[#0A0A0A] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#0A0A0A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* competency */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setCompFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                compFilter === 'all'
                  ? 'bg-[#0A0A0A] text-white border-transparent'
                  : 'bg-white text-[#6B7280] border-gray-200 hover:border-gray-300'
              }`}
            >
              All topics
            </button>
            {(Object.keys(COMPETENCY_META) as SELCompetency[]).map((c) => {
              const meta = COMPETENCY_META[c]
              const active = compFilter === c
              return (
                <button
                  key={c}
                  onClick={() => setCompFilter(active ? 'all' : c)}
                  className="px-4 py-2 rounded-full text-sm font-medium border transition-all"
                  style={{
                    backgroundColor: active ? meta.color : 'white',
                    color: active ? 'white' : meta.color,
                    borderColor: active ? meta.color : meta.bg,
                  }}
                >
                  {meta.emoji} {meta.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* grid */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#9CA3AF] text-lg">No scenarios match these filters.</p>
            <button
              onClick={() => { setDiffFilter('all'); setCompFilter('all') }}
              className="mt-4 text-sm text-[#6B7280] underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((s) => (
              <ScenarioCard
                key={s.id}
                scenario={s}
              />
            ))}
          </div>
        )}
      </div>

      {/* Build Your Own modal */}
      {showBuildModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
          onClick={() => setShowBuildModal(false)}
        >
          <div
            className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Coming soon banner */}
            <div className="bg-[#A78BFA] text-white text-center text-xs font-bold tracking-widest uppercase py-2 px-4">
              ✦ This feature is coming soon — get a sneak peek below
            </div>

            <div className="p-8 select-none" style={{ opacity: 0.55 }}>
              <h2 className="text-2xl font-bold text-[#0A0A0A] mb-1">Build Your Own Scenario</h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Describe a real challenge students face. We'll turn it into a branching story with SEL-aligned choices and a debrief.
              </p>

              {/* Topic suggestions */}
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">Common topics</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {TOPIC_SUGGESTIONS.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 bg-[#F5F3FF] text-[#7C3AED] text-xs font-medium rounded-full border border-[#DDD6FE]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Input */}
              <textarea
                disabled
                placeholder="e.g. A student keeps getting left out of group chats after switching friend groups..."
                className="w-full border border-gray-200 rounded-2xl p-4 text-sm text-[#0A0A0A] placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-[#A78BFA] bg-[#FAFAFA]"
                rows={4}
              />

              {/* Options row */}
              <div className="flex gap-3 mt-4">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1.5">SEL Focus</p>
                  <select disabled className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-[#0A0A0A] bg-[#FAFAFA]">
                    <option>Auto-detect</option>
                  </select>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1.5">Difficulty</p>
                  <select disabled className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-[#0A0A0A] bg-[#FAFAFA]">
                    <option>Medium</option>
                  </select>
                </div>
              </div>

              <button
                disabled
                className="mt-6 w-full bg-[#0A0A0A] text-white rounded-2xl py-3.5 text-sm font-bold"
              >
                Generate Scenario →
              </button>
            </div>

            {/* Overlay message */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ top: '36px' }}>
              <div className="bg-white/90 rounded-2xl px-6 py-4 text-center shadow-lg border border-[#EDE9FE] mx-8">
                <p className="text-2xl mb-1">🚧</p>
                <p className="text-sm font-bold text-[#7C3AED]">Feature in development</p>
                <p className="text-xs text-[#9CA3AF] mt-1">AI-powered scenario generation is on the way.</p>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={() => setShowBuildModal(false)}
              className="absolute top-10 right-4 text-white/70 hover:text-white text-lg leading-none"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
