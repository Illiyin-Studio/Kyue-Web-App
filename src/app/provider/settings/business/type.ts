export interface ProviderSettings {
  id_partner: number
  email: string
  company_name: string
  address: string
  about: string
  slug: string
  postcode: string
  city: string
  country: string
  fullname: string
  phone: string
  birth: string
  profile_icon: string
  id_country: number
  short: string
  phone_code: string
  country_icon: string
  latitude?: number
  longitude?: number
  partner_images: {
    id_partner_images: number
    icon: string
  }[]
}
