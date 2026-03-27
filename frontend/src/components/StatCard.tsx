type StatCardProps = {
  label: string
  value: number
  tone: 'neutral' | 'danger' | 'repair'
}

const toneClasses: Record<StatCardProps['tone'], string> = {
  neutral: 'text-ink-900 bg-gradient-to-br from-white to-ink-50',
  danger: 'text-signal-bad bg-gradient-to-br from-white to-red-50',
  repair: 'text-signal-repair bg-gradient-to-br from-white to-sky-50',
}

export function StatCard({ label, value, tone }: StatCardProps) {
  return (
    <article className={`card p-5 ${toneClasses[tone]}`}>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-500">{label}</p>
      <p className="mt-3 text-3xl font-bold leading-none">{value}</p>
    </article>
  )
}
