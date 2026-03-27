import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'
import { getAssets } from '../api/assets'
import { mockAssets } from '../data/mockAssets'
import { StatusPill } from '../components/StatusPill'
import type { Asset } from '../types/asset'

const icon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

export function MapView() {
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

  const center = useMemo<[number, number]>(() => {
    if (!assets.length) return [28.6139, 77.209]

    const latTotal = assets.reduce((acc, item) => acc + item.latitude, 0)
    const lngTotal = assets.reduce((acc, item) => acc + item.longitude, 0)
    return [latTotal / assets.length, lngTotal / assets.length]
  }, [assets])

  return (
    <section className="space-y-4">
      <div className="card flex items-center justify-between p-4">
        <h2 className="text-xl font-semibold text-ink-900">Map View</h2>
        {isUsingMock ? (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            Backend Offline: Showing Demo Data
          </span>
        ) : null}
      </div>

      <div className="card h-[65vh] overflow-hidden">
        <MapContainer center={center} zoom={13} className="h-full w-full" scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {assets.map((asset) => (
            <Marker key={asset.id} position={[asset.latitude, asset.longitude]} icon={icon}>
              <Popup>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold">{asset.name}</h3>
                  <p className="m-0 text-xs text-slate-600">{asset.location}</p>
                  <StatusPill status={asset.status} />
                  <Link className="block text-xs font-semibold text-blue-700" to={`/assets/${asset.id}`}>
                    Open Asset
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  )
}
