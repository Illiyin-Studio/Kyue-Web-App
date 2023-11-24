import _countriesAndCities from '@/db/countries+cities.json'
import { CountriesAndCities } from '../../types/types'

export interface City { id: string, cityID: number, city: string, countryID: number, country: string }

export const getCities = (): City[] => {
  const countriesAndCities = _countriesAndCities as CountriesAndCities[]
  const modifiedCities: City[] = []
  countriesAndCities.map(({ id: countryID, name: country, cities }) => {
    cities.map(({ id: cityID, name: city }) => {
      modifiedCities.push({ id: `${countryID}-${cityID}`, cityID, city, countryID, country })
    })
  })

  return modifiedCities
}