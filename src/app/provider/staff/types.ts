export interface StaffList {
  id_staff: number,
  name: string,
  email: string,
  position: string,
  profile_icon?: string,
}

export interface Staff {
  id_staff: number,
  id_partner: number,
  name: string,
  email: string,
  position: string,
  description: string,
  star_rating: number,
  profile_icon?: string,
  soft_delete: number,
  created_at?: string,
  updated_at?: string,
  staff_availability: {
    id_staff_availability: number,
    number_of_week: number,
    day: string,
    short_day: string,
    status: number,
    start_time?: string,
    end_time?: string
  }[],
  staff_specialization: [],
  review: {
    id_review: number,
    star_rating?: number,
    comment: string,
    review_asset?: {
      id_review_asset: number,
      id_review: number,
      asset_url: string
    }[]
  }[]
}