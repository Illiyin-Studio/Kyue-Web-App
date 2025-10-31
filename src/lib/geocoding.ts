interface ReverseGeocodingProps {
  lat: number
  lng: number
}

interface ForwardGeocodingProps {
  address: string
}

interface NominatimResponse {
  place_id: number
  lat: string
  lon: string
  display_name: string
  address: {
    road?: string
    suburb?: string
    city?: string
    town?: string
    village?: string
    state?: string
    postcode?: string
    country?: string
    country_code?: string
  }
  boundingbox: string[]
}

// Rate limiting for Nominatim (max 1 request/second)
let lastRequestTime = 0
const MIN_REQUEST_INTERVAL = 1000 // 1 second

async function waitForRateLimit() {
  const now = Date.now()
  const timeSinceLastRequest = now - lastRequestTime

  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(resolve =>
      setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest)
    )
  }

  lastRequestTime = Date.now()
}

// Validate and normalize coordinates
function validateCoordinates(lat: any, lng: any): { lat: number; lng: number } {
  // Convert to numbers if they're strings
  const numLat = typeof lat === 'string' ? parseFloat(lat) : Number(lat)
  const numLng = typeof lng === 'string' ? parseFloat(lng) : Number(lng)

  if (isNaN(numLat) || isNaN(numLng)) {
    throw new Error(`Invalid coordinates: lat="${lat}", lng="${lng}"`)
  }

  if (numLat < -90 || numLat > 90) {
    throw new Error(`Latitude must be between -90 and 90, got: ${numLat}`)
  }

  if (numLng < -180 || numLng > 180) {
    throw new Error(`Longitude must be between -180 and 180, got: ${numLng}`)
  }

  return { lat: numLat, lng: numLng }
}

export const reverseGeocoding = async (lat: number | { lat: number; lng: number }, lng?: number): Promise<any> => {
  try {
    // Handle both calling patterns: reverseGeocoding(lat, lng) or reverseGeocoding({ lat, lng })
    let actualLat: any, actualLng: any

    if (typeof lat === 'object' && lat !== null && 'lat' in lat && 'lng' in lat) {
      // Called with object: reverseGeocoding({ lat, lng })
      actualLat = lat.lat
      actualLng = lat.lng
    } else {
      // Called with separate params: reverseGeocoding(lat, lng)
      actualLat = lat
      actualLng = lng
    }

    // Validate and normalize coordinates
    const coords = validateCoordinates(actualLat, actualLng)

    await waitForRateLimit()

    // Ensure coordinates are properly formatted (limit decimal places)
    const formattedLat = coords.lat.toFixed(7)
    const formattedLng = coords.lng.toFixed(7)

    const url = `https://nominatim.openstreetmap.org/reverse?lat=${formattedLat}&lon=${formattedLng}&format=json&addressdetails=1`

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'KyueApp/1.0'
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
    }

    const data: NominatimResponse = await response.json()

    if (data && data.display_name) {
      const formattedResponse = {
        results: [{
          formatted_address: data.display_name,
          address_components: [
            ...(data.address.city || data.address.town || data.address.village ? [{
              long_name: data.address.city || data.address.town || data.address.village,
              short_name: data.address.city || data.address.town || data.address.village,
              types: ['locality']
            }] : []),
            ...(data.address.country ? [{
              long_name: data.address.country,
              short_name: data.address.country_code?.toUpperCase(),
              types: ['country']
            }] : []),
            ...(data.address.postcode ? [{
              long_name: data.address.postcode,
              short_name: data.address.postcode,
              types: ['postal_code']
            }] : []),
            ...(data.address.state ? [{
              long_name: data.address.state,
              short_name: data.address.state,
              types: ['administrative_area_level_1']
            }] : [])
          ],
          geometry: {
            location: {
              lat: parseFloat(data.lat),
              lng: parseFloat(data.lon)
            }
          },
          place_id: data.place_id
        }],
        status: 'OK'
      }

      return formattedResponse
    } else {
      throw new Error('No results found')
    }
  } catch (error) {
    console.error('Reverse geocoding error:', error)
    throw error
  }
}

export const forwardGeocoding = async ({ address }: ForwardGeocodingProps): Promise<any> => {
  try {
    if (!address || address.trim().length === 0) {
      throw new Error('Address cannot be empty')
    }

    await waitForRateLimit()

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'KyueApp/1.0'
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
    }

    const data: NominatimResponse[] = await response.json()

    if (data && data.length > 0) {
      const result = data[0]

      const formattedResponse = {
        results: [{
          formatted_address: result.display_name,
          address_components: [
            ...(result.address.city || result.address.town || result.address.village ? [{
              long_name: result.address.city || result.address.town || result.address.village,
              short_name: result.address.city || result.address.town || result.address.village,
              types: ['locality']
            }] : []),
            ...(result.address.country ? [{
              long_name: result.address.country,
              short_name: result.address.country_code?.toUpperCase(),
              types: ['country']
            }] : []),
            ...(result.address.postcode ? [{
              long_name: result.address.postcode,
              short_name: result.address.postcode,
              types: ['postal_code']
            }] : [])
          ],
          geometry: {
            location: {
              lat: parseFloat(result.lat),
              lng: parseFloat(result.lon)
            }
          },
          place_id: result.place_id
        }],
        status: 'OK'
      }

      return formattedResponse
    } else {
      throw new Error('No results found')
    }
  } catch (error) {
    console.error('Forward geocoding error:', error)
    throw error
  }
}

export const autocompleteAddress = async (input: string, limit: number = 5): Promise<any> => {
  try {
    if (!input || input.trim().length === 0) {
      return []
    }

    await waitForRateLimit()

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&format=json&addressdetails=1&limit=${limit}&countrycodes=gb`

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'KyueApp/1.0'
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
    }

    const data: NominatimResponse[] = await response.json()

    return data
  } catch (error) {
    console.error('Autocomplete error:', error)
    throw error
  }
}
