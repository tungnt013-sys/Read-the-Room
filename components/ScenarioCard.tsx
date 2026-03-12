'use client'

import Link from 'next/link'
import { Scenario, COMPETENCY_META } from '@/types'
import CompetencyBadge from './CompetencyBadge'

interface Props {
  scenario: Scenario
}

const DIFFICULTY_LABELS = ['', 'Easy', 'Medium', 'Hard']

export default function ScenarioCard({ scenario }: Props) {
  const meta = COMPETENCY_META[scenario.competency]

  return (
    <Link href={`/scenario/${scenario.id}`} className="group block">
      <div className="relative bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 h-full">
        {/* top color bar */}
        <div className="h-1.5 w-full" style={{ backgroundColor: meta.color }} />

        <div className="p-6 flex flex-col gap-3 h-full">
          {/* header row */}
          <div className="flex items-start justify-between gap-2">
            <CompetencyBadge competency={scenario.competency} size="sm" />
            <DifficultyDots level={scenario.difficulty} color={meta.color} />
          </div>

          {/* title */}
          <div>
            <h3 className="text-[#0A0A0A] font-bold text-lg leading-snug group-hover:opacity-80 transition-opacity">
              {scenario.title}
            </h3>
            <p className="text-[#6B7280] text-sm mt-1 leading-snug">
              {scenario.subtitle}
            </p>
          </div>

          {/* footer */}
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xs text-[#9CA3AF] font-medium">
              {DIFFICULTY_LABELS[scenario.difficulty]}
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: meta.color }}
            >
              {scenario.character}
            </span>
          </div>
        </div>

      </div>
    </Link>
  )
}

function DifficultyDots({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex items-center gap-1 pt-0.5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full transition-colors"
          style={{
            backgroundColor: i <= level ? color : '#E5E7EB',
          }}
        />
      ))}
    </div>
  )
}
