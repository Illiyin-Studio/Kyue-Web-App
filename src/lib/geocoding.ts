import {
  setKey,
  setDefaults,
  setLanguage,
  setRegion,
  fromAddress,
  fromLatLng,
  fromPlaceId,
  setLocationType,
  geocode,
  RequestType,
} from 'react-geocode';

// Set default response language (optional).
// This sets the default language for geocoding responses.
setLanguage('en'); // Default language for responses.

interface ReverseGeocodingProps {
  lat: number
  lng: number
  key: string
}

export const reverseGeocoding = async ({ lat, lng, key }: ReverseGeocodingProps) => new Promise(async (resolve, reject) => {
  try {
    const response = await fromLatLng(lat, lng, key)
    resolve(response)
  } catch (error) {
    reject(error)
  }
})