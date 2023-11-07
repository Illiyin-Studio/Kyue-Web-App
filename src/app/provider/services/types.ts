export interface AllCategoryListItem {
  id_category: number
  category: string
  icon: string
}

export interface CategoryListItem {
  id_partner_category: number,
  id_partner: number,
  id_category: number,
  color: string,
  categories: {
    id_category: number,
    category: string
  },
  partner_service: {
    id_partner_service: number,
    id_partner_category: number,
    name_service: string,
    price: number,
    duration: string,
    description: string
  }[]
}

export interface StaffListItem {
  id_staff: number,
  name: string,
  email: string,
  position: string,
  profile_icon?: string,
}