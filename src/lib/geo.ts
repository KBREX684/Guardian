import type { GeoLocation } from "@/types/weather"

export const PRESET_LOCATIONS: GeoLocation[] = [
  { lat: 10.85, lon: 76.27, name: "Kerala, India" },
  { lat: 14.60, lon: 121.00, name: "Manila, Philippines" },
  { lat: 25.03, lon: 121.56, name: "Taipei, Taiwan" },
  { lat: 22.54, lon: 114.06, name: "Shenzhen, China" },
  { lat: 35.68, lon: 139.76, name: "Tokyo, Japan" },
  { lat: 25.76, lon: -80.19, name: "Miami, USA" },
  { lat: 29.95, lon: -90.07, name: "New Orleans, USA" },
  { lat: -6.21, lon: 106.85, name: "Jakarta, Indonesia" },
  { lat: 1.35, lon: 103.82, name: "Singapore" },
  { lat: 13.76, lon: 100.50, name: "Bangkok, Thailand" },
  { lat: 19.08, lon: 72.88, name: "Mumbai, India" },
  { lat: 31.23, lon: 121.47, name: "Shanghai, China" },
]

export function getPresetLocation(name: string): GeoLocation | undefined {
  return PRESET_LOCATIONS.find(
    (loc) => loc.name.toLowerCase() === name.toLowerCase()
  )
}

export function searchPresetLocations(query: string): GeoLocation[] {
  const q = query.toLowerCase()
  return PRESET_LOCATIONS.filter((loc) => loc.name.toLowerCase().includes(q))
}
