export type SELCompetency =
  | 'self-awareness'
  | 'self-management'
  | 'social-awareness'
  | 'relationship-skills'
  | 'responsible-decision-making'

export type Difficulty = 1 | 2 | 3

export interface Choice {
  id: string
  text: string
  consequence: string
  nextNodeId: string
}

export interface ScenarioNode {
  id: string
  text: string
  choices?: Choice[]
  isEnding?: boolean
  reflection?: string[]
  outcomeLabel?: string
  competencyInsight?: string
}

export interface Scenario {
  id: string
  title: string
  subtitle: string
  competency: SELCompetency
  difficulty: Difficulty
  character: string
  setting: string
  nodes: Record<string, ScenarioNode>
  startNodeId: string
}

export const COMPETENCY_META: Record<
  SELCompetency,
  { label: string; color: string; bg: string; emoji: string }
> = {
  'self-awareness': {
    label: 'Self-Awareness',
    color: '#A78BFA',
    bg: '#F5F3FF',
    emoji: '🪞',
  },
  'self-management': {
    label: 'Self-Management',
    color: '#38BDF8',
    bg: '#F0F9FF',
    emoji: '⚡',
  },
  'social-awareness': {
    label: 'Social Awareness',
    color: '#34D399',
    bg: '#ECFDF5',
    emoji: '👁️',
  },
  'relationship-skills': {
    label: 'Relationship Skills',
    color: '#FB7185',
    bg: '#FFF1F2',
    emoji: '💬',
  },
  'responsible-decision-making': {
    label: 'Decision-Making',
    color: '#FB923C',
    bg: '#FFF7ED',
    emoji: '⚖️',
  },
}
