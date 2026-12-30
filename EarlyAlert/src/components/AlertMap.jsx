import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { AREAS } from '../data/areas.js'
import { STRINGS } from '../data/strings.js'

const DEFAULT_CENTER = [25.61, 85.15]

function getMarkerStyle(count, levelOverride) {
  if (levelOverride === 'high') {
    return { color: '#b91c1c', fillColor: '#dc2626', label: STRINGS.dashboard.levels.high.shortLabel }
  }
  if (levelOverride === 'medium') {
    return { color: '#b45309', fillColor: '#d97706', label: STRINGS.dashboard.levels.medium.shortLabel }
  }
  if (levelOverride === 'low') {
    return { color: '#047857', fillColor: '#059669', label: STRINGS.dashboard.levels.low.shortLabel }
  }
  if (levelOverride === 'no_data') {
    return { color: '#475569', fillColor: '#64748b', label: STRINGS.dashboard.levels.no_data.shortLabel }
  }

  if (count >= 10) {
    return { color: '#b91c1c', fillColor: '#dc2626', label: '10+ reports' }
  }
  if (count >= 5) {
    return { color: '#b45309', fillColor: '#d97706', label: '5-9 reports' }
  }
  return { color: '#047857', fillColor: '#059669', label: 'Under 5 reports' }
}

export default function AlertMap({
  reports = [],
  areaCounts = null,
  levelByPincode = null,
  focusPincode = '',
}) {
  const counts = {}

  if (areaCounts && typeof areaCounts === 'object') {
    for (const [pin, n] of Object.entries(areaCounts)) {
      const value = Number(n) || 0
      if (value > 0) counts[pin] = value
    }
  } else {
    for (const report of reports) {
      if (report?.pincode) {
        counts[report.pincode] = (counts[report.pincode] || 0) + 1
      }
    }
  }

  const mappableEntries = Object.entries(counts).filter(([pin]) =>
    Boolean(AREAS[pin]),
  )

  const center =
    (focusPincode && AREAS[focusPincode]) ||
    (mappableEntries.length === 1 ? AREAS[mappableEntries[0][0]] : DEFAULT_CENTER)

  const zoom = focusPincode && AREAS[focusPincode] ? 13 : 12

  return (
    <div className="alert-map-block">
      <div className="alert-map-wrap">
        <MapContainer
          key={`${center[0]}-${center[1]}-${zoom}`}
          center={center}
          zoom={zoom}
          scrollWheelZoom={false}
          className="alert-map"
        >
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          {mappableEntries.map(([pin, n]) => {
            const levelOverride = levelByPincode?.[pin]
            const style = getMarkerStyle(n, levelOverride)
            const unit =
              n === 1
                ? STRINGS.dashboard.countUnitSingular
                : STRINGS.dashboard.countUnit

            return (
              <CircleMarker
                key={pin}
                center={AREAS[pin]}
                radius={10 + Math.min(n, 20)}
                pathOptions={{
                  color: style.color,
                  fillColor: style.fillColor,
                  fillOpacity: 0.42,
                  weight: 2,
                }}
              >
                <Popup>
                  <strong>{pin}</strong>
                  <br />
                  {n} {unit} · {style.label}
                </Popup>
              </CircleMarker>
            )
          })}
        </MapContainer>
      </div>
      <p className="field-hint">{STRINGS.dashboard.mapNote}</p>
    </div>
  )
}
