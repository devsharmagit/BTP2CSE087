import type { AssetStatus } from '../types/asset'

type StatusPillProps = {
  status: AssetStatus
}

const labels: Record<AssetStatus, string> = {
  working: 'Working',
  damaged: 'Damaged',
  under_repair: 'Under Repair',
}

const classes: Record<AssetStatus, string> = {
  working: 'status-pill bg-signal-ok/15 text-signal-ok',
  damaged: 'status-pill bg-signal-bad/15 text-signal-bad',
  under_repair: 'status-pill bg-signal-repair/15 text-signal-repair',
}

export function StatusPill({ status }: StatusPillProps) {
  return <span className={classes[status]}>{labels[status]}</span>
}
