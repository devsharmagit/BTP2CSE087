import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAssets } from '../api/assets'
import { StatCard } from '../components/StatCard'
import { StatusPill } from '../components/StatusPill'
import type { Asset } from '../types/asset'

export function Dashboard() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function loadAssets() {
      try {
        const data = await getAssets()
        if (!mounted) return
        setAssets(data)
        setError(null)
      } catch (err) {
        if (!mounted) return
        setAssets([])
        setError(err instanceof Error ? err.message : 'Failed to load assets')
      }
    }

    loadAssets()

    return () => {
      mounted = false
    }
  }, [])

  const stats = useMemo(() => {
    const total = assets.length
    const damaged = assets.filter((item) => item.status === 'damaged').length
    const underRepair = assets.filter((item) => item.status === 'under_repair').length
    return { total, damaged, underRepair }
  }, [assets])

  const allAssetsSorted = useMemo(
    () =>
      [...assets]
        .sort((a, b) => {
          const aDate = new Date(a.updated_at ?? a.created_at ?? 0).getTime()
          const bDate = new Date(b.updated_at ?? b.created_at ?? 0).getTime()
          return bDate - aDate
        }),
    [assets],
  )

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Assets" value={stats.total} tone="neutral" />
        <StatCard label="Damaged" value={stats.damaged} tone="danger" />
        <StatCard label="Under Repair" value={stats.underRepair} tone="repair" />
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <h2 className="text-xl font-semibold text-ink-900">All Assets</h2>
          </div>
          {error ? <span className="text-xs font-semibold text-signal-bad">{error}</span> : null}
        </div>

        <div className="overflow-x-auto overflow-y-auto max-h-[60vh]">
          <table className="min-w-full divide-y divide-ink-100 text-left text-sm">
            <thead className="bg-ink-50/70 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3 font-semibold text-ink-700">Asset</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Type</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Location</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Status</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 bg-white">
              {allAssetsSorted.map((asset) => (
                <tr key={asset.id} className="hover:bg-ink-50/50 transition-colors">
                  <td className="px-5 py-3 font-medium text-ink-900">{asset.name}</td>
                  <td className="px-5 py-3 text-ink-700">{asset.type}</td>
                  <td className="px-5 py-3 text-ink-600">{asset.location}</td>
                  <td className="px-5 py-3">
                    <StatusPill status={asset.status} />
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      className="font-semibold text-ink-700 underline-offset-4 hover:text-ink-900 hover:underline"
                      to={`/assets/${asset.id}`}
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
