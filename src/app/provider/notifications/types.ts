export interface NotificationItem {
  id_booking: number,
  status: number,
  id_customer: number,
  notification: number,
  formatted_datetime: string,
  customer: {
    id_customer: number,
    fullname: string,
    email: string,
    phone: string,
    birth: string,
    profile_icon?: string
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