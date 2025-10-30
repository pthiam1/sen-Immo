export type Coords = { lat: number; lng: number }

const CITY_COORDS: Record<string, Coords> = {
  Dakar: { lat: 14.716677, lng: -17.467686 },
  Plateau: { lat: 14.6928, lng: -17.4416 },
  Yoff: { lat: 14.7692, lng: -17.4981 },
  Rufisque: { lat: 14.7164, lng: -17.2738 },
  Thiès: { lat: 14.7928, lng: -16.9190 },
  Saly: { lat: 14.4311, lng: -16.9122 },
  SaintLouis: { lat: 16.0167, lng: -16.4833 },
  Kaolack: { lat: 14.1388, lng: -16.0768 },
  Ziguinchor: { lat: 12.5833, lng: -16.2711 },
  Louga: { lat: 15.5999, lng: -16.2167 },
}

export function detectCityFromTitle(title?: string): string | null {
  if (!title) return null
  const keys = Object.keys(CITY_COORDS)
  for (const k of keys) {
    const re = new RegExp(`\\b${k}\\b`, 'i')
    if (re.test(title)) return k
  }
  // try more loose matches
  if (/dakar/i.test(title)) return 'Dakar'
  if (/saly/i.test(title)) return 'Saly'
  if (/thi[eè]s/i.test(title)) return 'Thiès'
  if (/rufisque/i.test(title)) return 'Rufisque'
  if (/yoff/i.test(title)) return 'Yoff'
  if (/plateau/i.test(title)) return 'Plateau'
  if (/kaolack/i.test(title)) return 'Kaolack'
  if (/ziguinchor/i.test(title)) return 'Ziguinchor'
  if (/saint-louis/i.test(title)) return 'Saint-Louis'
  if (/louga/i.test(title)) return 'Louga'
  return null
}

export function getCoordsForAnnonce(annonce: any): Coords | null {
  // If annonce has explicit lat/lng fields (optional), prefer them
  if (annonce?.latitude && annonce?.longitude) {
    return { lat: Number(annonce.latitude), lng: Number(annonce.longitude) }
  }

  const city = detectCityFromTitle(annonce?.titre)
  if (city && CITY_COORDS[city]) return CITY_COORDS[city]
  return null
}
