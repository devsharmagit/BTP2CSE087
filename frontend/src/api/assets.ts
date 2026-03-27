import type { Asset, AssetStatus, CreateAssetPayload } from '../types/asset'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:5001').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    let message = `API error: ${response.status}`
    try {
      const payload = (await response.json()) as { error?: string }
      if (payload.error) {
        message = payload.error
      }
    } catch {
      // Keep default message when error payload is not JSON.
    }
    throw new Error(message)
  }

  return (await response.json()) as T
}

export function getAssets(): Promise<Asset[]> {
  return request<Asset[]>('/assets')
}

export function getAssetById(id: number): Promise<Asset> {
  return request<Asset>(`/assets/${id}`)
}

export function createAsset(payload: CreateAssetPayload): Promise<Asset> {
  return request<Asset>('/assets', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateAssetStatus(id: number, status: AssetStatus): Promise<Asset> {
  return request<Asset>(`/assets/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  })
}

export function getAssetQrUrl(id: number): string {
  return `${API_BASE_URL}/assets/${id}/qr`
}
