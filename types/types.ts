export interface User {
  id: string
  token: string
}

export interface CountriesAndCities {
  id: number
  name: string
  iso3: string
  iso2: string
  numeric_code: string
  phone_code: string
  capital: string
  currency: string
  currency_name: string
  currency_symbol: string
  tld: string
  native: string
  region: string
  region_id: string
  subregion: string
  subregion_id: string
  nationality: string
  timezones: {
    zoneName: string
    gmtOffset: number
    gmtOffsetName: string
    abbreviation: string
    tzName: string
  }[]
  translations: { [key: string]: string }
  latitude: string
  longitude: string
  emoji: string
  emojiU: string
  cities: {
    id: number
    name: string
    latitude: string
    longitude: string
  }[]
}