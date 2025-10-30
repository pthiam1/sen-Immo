"use client"

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import React from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Use CDN marker icons to avoid bundling issues
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

L.Marker.prototype.options.icon = DefaultIcon

export default function MapView({
  center,
  zoom = 13,
  title,
}: {
  center: { lat: number; lng: number }
  zoom?: number
  title?: string
}) {
  if (!center) return null

  return (
    <div className="w-full h-64 rounded-lg overflow-hidden shadow">
      <MapContainer center={[center.lat, center.lng]} zoom={zoom} scrollWheelZoom={false} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[center.lat, center.lng]}>
          <Popup>{title || 'Emplacement'}</Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
