import type { ProfileOption } from "@/types/profile"

interface ChatInputProps {
  options: ProfileOption[]
  onSelect: (value: string) => void
  disabled?: boolean
}

export function ChatInput({ options, onSelect, disabled }: ChatInputProps) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          disabled={disabled}
          aria-label={opt.label}
          className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3 text-left text-sm text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-700/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light disabled:opacity-50"
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
