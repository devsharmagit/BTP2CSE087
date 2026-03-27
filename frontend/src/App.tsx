import { NavLink, Route, Routes } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { MapView } from './pages/MapView'
import { AddAsset } from './pages/AddAsset'
import { AssetDetail } from './pages/AssetDetail'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 bg-mesh-grid bg-grid opacity-35" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-10">
        <header className="card mb-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
              Public Assets Tracking
            </p>
            <h1 className="mt-1 text-2xl font-bold text-ink-900 sm:text-3xl">
              City Asset Command Center
            </h1>
          </div>
          <nav className="flex flex-wrap gap-2">
            <TopLink to="/">Dashboard</TopLink>
            <TopLink to="/map">Map View</TopLink>
            <TopLink to="/assets/new">Add Asset</TopLink>
          </nav>
        </header>

        <main className="animate-[fadeIn_500ms_ease-out]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/assets/new" element={<AddAsset />} />
            <Route path="/assets/:id" element={<AssetDetail />} />
            <Route
              path="*"
              element={
                <div className="card p-8 text-center">
                  <h2 className="text-2xl font-semibold text-ink-900">Page Not Found</h2>
                  <p className="mt-2 text-ink-600">
                    This route is not part of the tracking dashboard yet.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  )
}

type TopLinkProps = {
  to: string
  children: string
}

function TopLink({ to, children }: TopLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-full border px-4 py-2 text-sm font-semibold transition ${
          isActive
            ? 'border-ink-700 bg-ink-800 text-white'
            : 'border-ink-200 bg-white text-ink-700 hover:border-ink-500 hover:text-ink-900'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default App
