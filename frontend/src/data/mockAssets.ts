import type { Asset } from '../types/asset'

const now = new Date().toISOString()

export const mockAssets: Asset[] = [
  {
    id: 1,
    name: 'Central Park Street Light 12',
    type: 'Street Light',
    location: 'Central Park, Sector 4',
    latitude: 28.6139,
    longitude: 77.209,
    status: 'working',
    created_at: now,
    updated_at: now,
  },
  {
    id: 2,
    name: 'Bus Stop Bench A3',
    type: 'Bench',
    location: 'City Bus Hub Gate 2',
    latitude: 28.6195,
    longitude: 77.221,
    status: 'damaged',
    created_at: now,
    updated_at: now,
  },
  {
    id: 3,
    name: 'Utility Pole 45-B',
    type: 'Pole',
    location: 'Old Market Road',
    latitude: 28.6056,
    longitude: 77.1984,
    status: 'under_repair',
    created_at: now,
    updated_at: now,
  },
]
