import type { Asset, AssetStatus, CreateAssetPayload } from '../types/asset'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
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
