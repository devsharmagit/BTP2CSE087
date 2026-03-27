import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { createAsset } from '../api/assets'
import { mockAssets } from '../data/mockAssets'
import type { AssetStatus } from '../types/asset'

type FormState = {
  name: string
  type: string
  location: string
  latitude: string
  longitude: string
  status: AssetStatus
}

const initialState: FormState = {
  name: '',
  type: 'Street Light',
  location: '',
  latitude: '28.6139',
  longitude: '77.2090',
  status: 'working',
}

export function AddAsset() {
  const [form, setForm] = useState<FormState>(initialState)
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSaving(true)

    const payload = {
      ...form,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
    }

    try {
      const created = await createAsset(payload)
      navigate(`/assets/${created.id}`)
    } catch {
      const fallbackId = Math.max(...mockAssets.map((item) => item.id)) + 1
      mockAssets.push({
        id: fallbackId,
        name: payload.name,
        type: payload.type,
        location: payload.location,
        latitude: payload.latitude,
        longitude: payload.longitude,
        status: payload.status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      navigate(`/assets/${fallbackId}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="card p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-ink-900">Register New Asset</h2>
      <p className="mt-2 text-ink-600">Add basic asset details, location, and initial status.</p>

      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <Input
          label="Asset Name"
          value={form.name}
          onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
          required
        />
        <Input
          label="Asset Type"
          value={form.type}
          onChange={(value) => setForm((prev) => ({ ...prev, type: value }))}
          required
        />
        <Input
          label="Location"
          value={form.location}
          onChange={(value) => setForm((prev) => ({ ...prev, location: value }))}
          required
        />
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink-700">Status</label>
          <select
            className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm outline-none focus:border-ink-500"
            value={form.status}
            onChange={(event) =>
              setForm((prev) => ({
                ...prev,
                status: event.target.value as AssetStatus,
              }))
            }
          >
            <option value="working">Working</option>
            <option value="damaged">Damaged</option>
            <option value="under_repair">Under Repair</option>
          </select>
        </div>

        <Input
          label="Latitude"
          type="number"
          step="any"
          value={form.latitude}
          onChange={(value) => setForm((prev) => ({ ...prev, latitude: value }))}
          required
        />
        <Input
          label="Longitude"
          type="number"
          step="any"
          value={form.longitude}
          onChange={(value) => setForm((prev) => ({ ...prev, longitude: value }))}
          required
        />

        <div className="sm:col-span-2">
          {error ? <p className="mb-3 text-sm text-signal-bad">{error}</p> : null}
          <button
            disabled={isSaving}
            type="submit"
            className="rounded-xl bg-ink-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? 'Saving...' : 'Create Asset'}
          </button>
        </div>
      </form>
    </section>
  )
}

type InputProps = {
  label: string
  value: string
  type?: string
  step?: string
  required?: boolean
  onChange: (value: string) => void
}

function Input({ label, value, type = 'text', step, required, onChange }: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-ink-700">{label}</label>
      <input
        value={value}
        type={type}
        step={step}
        required={required}
        className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm outline-none focus:border-ink-500"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
