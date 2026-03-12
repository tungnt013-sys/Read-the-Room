'use client'

import { Choice } from '@/types'

interface Props {
  choice: Choice
  accentColor: string
  accentBg: string
  onSelect: (choice: Choice) => void
  disabled?: boolean
}

export default function ChoiceButton({
  choice,
  accentColor,
  accentBg,
  onSelect,
  disabled,
}: Props) {
  return (
    <button
      onClick={() => !disabled && onSelect(choice)}
      disabled={disabled}
      className="w-full text-left bg-white border border-gray-100 rounded-2xl p-5 shadow-sm transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 hover:border-gray-200 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
          style={{ backgroundColor: accentBg }}
        >
          <svg
            className="w-4 h-4"
            style={{ color: accentColor }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
        <span className="text-[#0A0A0A] font-medium leading-snug group-hover:opacity-80 transition-opacity">
          {choice.text}
        </span>
      </div>
    </button>
  )
}
