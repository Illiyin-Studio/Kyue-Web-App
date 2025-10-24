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

// FIXED: Removed redundant parameters
export const reverseGeocoding = async (lat: number, lng: number): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      await waitForRateLimit()

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'KyueApp'
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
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

        resolve(formattedResponse)
      } else {
        reject(new Error('No results found'))
      }
    } catch (error) {
      reject(error)
    }
  })
}

export const forwardGeocoding = async ({ address }: ForwardGeocodingProps): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      await waitForRateLimit()

      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'KyueApp'
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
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

        resolve(formattedResponse)
      } else {
        reject(new Error('No results found'))
      }
    } catch (error) {
      reject(error)
    }
  })
}

export const autocompleteAddress = async (input: string, limit: number = 5): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      await waitForRateLimit()

      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&format=json&addressdetails=1&limit=${limit}&countrycodes=gb`

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'KyueApp'
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: NominatimResponse[] = await response.json()

      resolve(data)
    } catch (error) {
      reject(error)
    }
  })
}
