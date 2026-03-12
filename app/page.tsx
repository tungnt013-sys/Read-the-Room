'use client'

import { useState } from 'react'
import { scenarios } from '@/data/scenarios'
import { SELCompetency, COMPETENCY_META } from '@/types'
import ScenarioCard from '@/components/ScenarioCard'
import { useProgress } from '@/hooks/useProgress'
import { useRouter } from 'next/navigation'

type DifficultyFilter = 'all' | 1 | 2 | 3
type CompetencyFilter = 'all' | SELCompetency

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
                disabled
                className="flex items-center gap-2 bg-white border border-dashed border-gray-300 text-[#9CA3AF] rounded-2xl px-5 py-3 text-sm font-semibold cursor-not-allowed select-none"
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
    </div>
  )
}
