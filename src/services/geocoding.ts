/** Reverse geocoding for map clicks. Asks for English names so they match our country keys. */
export async function reverseGeocodeCountry(lat: number, lng: number): Promise<string | null> {
  const params = new URLSearchParams({
    format: 'jsonv2',
    lat: String(lat),
    lon: String(lng),
    zoom: '3',
    addressdetails: '1',
    'accept-language': 'en',
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params.toString()}`);
  if (!response.ok) {
    return null;
  }
  const data = await response.json();
  return data.address?.country ?? null;
}
