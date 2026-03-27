import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getAssetById, getAssetQrUrl, updateAssetStatus } from '../api/assets'
import { mockAssets } from '../data/mockAssets'
import { StatusPill } from '../components/StatusPill'
import type { Asset, AssetStatus } from '../types/asset'

export function AssetDetail() {
  const { id } = useParams<{ id: string }>()
  const assetId = Number(id)
  const [asset, setAsset] = useState<Asset | null>(null)
  const [isUsingMock, setIsUsingMock] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    let mounted = true

    async function loadAsset() {
      if (Number.isNaN(assetId)) return

      try {
        const data = await getAssetById(assetId)
        if (!mounted) return
        setAsset(data)
        setIsUsingMock(false)
      } catch {
        if (!mounted) return
        const local = mockAssets.find((item) => item.id === assetId) ?? null
        setAsset(local)
        setIsUsingMock(true)
      }
    }

    loadAsset()

    return () => {
      mounted = false
    }
  }, [assetId])

  const qrUrl = useMemo(() => {
    if (!asset) return ''
    return getAssetQrUrl(asset.id)
  }, [asset])

  async function handleStatusChange(status: AssetStatus) {
    if (!asset) return

    setIsUpdating(true)

    try {
      const updated = await updateAssetStatus(asset.id, status)
      setAsset(updated)
      setIsUsingMock(false)
    } catch {
      setAsset((prev) =>
        prev
          ? {
              ...prev,
              status,
              updated_at: new Date().toISOString(),
            }
          : prev,
      )
      const local = mockAssets.find((item) => item.id === asset.id)
      if (local) {
        local.status = status
        local.updated_at = new Date().toISOString()
      }
      setIsUsingMock(true)
    } finally {
      setIsUpdating(false)
    }
  }

  if (!asset) {
    return (
      <section className="card p-8">
        <h2 className="text-xl font-semibold text-ink-900">Asset Not Found</h2>
        <p className="mt-2 text-ink-600">No asset exists with the requested id.</p>
        <Link className="mt-4 inline-block font-semibold text-ink-700 underline" to="/">
          Back to Dashboard
        </Link>
      </section>
    )
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-500">Asset Detail</p>
            <h2 className="mt-1 text-2xl font-bold text-ink-900">{asset.name}</h2>
          </div>
          <StatusPill status={asset.status} />
        </div>

        {isUsingMock ? (
          <p className="mt-4 rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800">
            Backend unavailable, updates are currently local/demo only.
          </p>
        ) : null}

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Detail label="Type" value={asset.type} />
          <Detail label="Location" value={asset.location} />
          <Detail label="Latitude" value={String(asset.latitude)} />
          <Detail label="Longitude" value={String(asset.longitude)} />
        </dl>

        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-ink-700">Update Status</p>
          <div className="flex flex-wrap gap-2">
            {(['working', 'damaged', 'under_repair'] as AssetStatus[]).map((status) => (
              <button
                key={status}
                type="button"
                disabled={isUpdating}
                onClick={() => handleStatusChange(status)}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  asset.status === status
                    ? 'border-ink-800 bg-ink-800 text-white'
                    : 'border-ink-200 bg-white text-ink-700 hover:border-ink-500'
                }`}
              >
                {status === 'under_repair' ? 'Under Repair' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </article>

      <aside className="card p-6">
        <h3 className="text-lg font-semibold text-ink-900">QR Code</h3>
        <p className="mt-2 text-sm text-ink-600">Scan this code in the field to access this asset page instantly.</p>
        <div className="mt-5 rounded-xl border border-dashed border-ink-200 bg-white p-4">
          <img
            className="mx-auto w-full max-w-[220px] rounded-md"
            src={qrUrl}
            alt={`QR code for ${asset.name}`}
            onError={(event) => {
              const target = event.currentTarget
              target.style.display = 'none'
            }}
          />
          <p className="mt-3 text-center font-mono text-xs text-ink-500">Asset ID: {asset.id}</p>
        </div>
      </aside>
    </section>
  )
}

type DetailProps = {
  label: string
  value: string
}

function Detail({ label, value }: DetailProps) {
  return (
    <div className="rounded-xl border border-ink-100 bg-ink-50/70 p-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink-900">{value}</dd>
    </div>
  )
}
