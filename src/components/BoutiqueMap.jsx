import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { boutiqueCoords, brand } from '../data/siteConfig'

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

export default function BoutiqueMap() {
  return (
    <MapContainer
      center={boutiqueCoords}
      zoom={15}
      className="footer-map"
      style={{ height: '100%', width: '100%', borderRadius: '8px', border: '1px solid var(--gold)' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={boutiqueCoords}>
        <Popup>
          <strong>Sampradaya Women's Couture</strong>
          <br />
          {brand.address}
        </Popup>
      </Marker>
    </MapContainer>
  )
}
