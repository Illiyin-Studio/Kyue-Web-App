export interface SearchResult {
  service: {
    name_service: string
  }[],
  partner: {
    id_partner: number
    uuid: string
    company_name: string
    address: string
    star_rating: number
    profile_icon: string
    city: string
    country: string
    registered_date: string
  }[]

}
export interface SearchListResultItem {
  id_partner: number
  uuid: string
  company_name: string
  address: string
  star_rating: number
  profile_icon: string
  city: string
  country: string
  registered_date: string
  distance: number
  start_price: number
  latitude: string
  longitude: string
}