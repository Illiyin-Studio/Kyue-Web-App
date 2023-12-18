export interface BookingItem {
  id_booking: number,
  id_customer: number,
  id_staff: number,
  datetime: string,
  end_datetime: string,
  comment: string,
  total_discount: number,
  total_payment: number,
  status: number,
  booking_code: string,
  payment_type: number,
  payment_ref: string,
  formatted_datetime: string,
  customer: {
    id_customer: number,
    fullname: string,
    email: string,
    phone: string,
    birth: string,
    profile_icon?: string
  },
  staff: {
    id_staff: number,
    name: string,
    email: string,
    position: string,
    description: string,
    star_rating: number,
    profile_icon: null
  },
  many_booking_service: {
    id_booking_service: number,
    id_booking: number,
    id_partner_service: number,
    range_time: string,
    one_partner_service: {
      id_partner_service: number,
      id_partner_category: number,
      name_service: string,
      price: number,
      duration: string,
      description: string
    }
  }[]
}