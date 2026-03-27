export type AssetStatus = 'working' | 'damaged' | 'under_repair'

export interface Asset {
  id: number
  name: string
  type: string
  location: string
  latitude: number
  longitude: number
  status: AssetStatus
  created_at?: string
  updated_at?: string
}

export interface CreateAssetPayload {
  name: string
  type: string
  location: string
  latitude: number
  longitude: number
  status: AssetStatus
}
