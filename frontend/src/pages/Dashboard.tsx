import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAssets } from '../api/assets'
import { mockAssets } from '../data/mockAssets'
import { StatCard } from '../components/StatCard'
import { StatusPill } from '../components/StatusPill'
import type { Asset } from '../types/asset'

export function Dashboard() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [isUsingMock, setIsUsingMock] = useState(false)

  useEffect(() => {
    let mounted = true

    async function loadAssets() {
      try {
        const data = await getAssets()
        if (!mounted) return
        setAssets(data)
        setIsUsingMock(false)
      } catch {
        if (!mounted) return
        setAssets(mockAssets)
        setIsUsingMock(true)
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

  const recent = useMemo(
    () =>
      [...assets]
        .sort((a, b) => {
          const aDate = new Date(a.updated_at ?? a.created_at ?? 0).getTime()
          const bDate = new Date(b.updated_at ?? b.created_at ?? 0).getTime()
          return bDate - aDate
        })
        .slice(0, 6),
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
          <h2 className="text-xl font-semibold text-ink-900">Recently Updated Assets</h2>
          {isUsingMock ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              Backend Offline: Showing Demo Data
            </span>
          ) : null}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-ink-100 text-left text-sm">
            <thead className="bg-ink-50/70">
              <tr>
                <th className="px-5 py-3 font-semibold text-ink-700">Asset</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Type</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Location</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Status</th>
                <th className="px-5 py-3 font-semibold text-ink-700">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 bg-white">
              {recent.map((asset) => (
                <tr key={asset.id}>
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
