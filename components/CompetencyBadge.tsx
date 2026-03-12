import { SELCompetency, COMPETENCY_META } from '@/types'

interface Props {
  competency: SELCompetency
  size?: 'sm' | 'md'
}

export default function CompetencyBadge({ competency, size = 'md' }: Props) {
  const meta = COMPETENCY_META[competency]
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${padding}`}
      style={{ backgroundColor: meta.bg, color: meta.color }}
    >
      <span>{meta.emoji}</span>
      <span>{meta.label}</span>
    </span>
  )
}
