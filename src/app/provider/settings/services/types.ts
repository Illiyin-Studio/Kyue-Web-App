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
    category: string,
    icon: string
  },
  partner_services: ServiceListItemOfCategory[]
}

export interface ServiceListItemOfCategory {
  id_partner_service: number,
  id_partner_category: number,
  name_service: string,
  price: number,
  duration: string,
  description: string,
  staff: StaffListItem[]
}

export interface StaffListItem {
  id_staff: number,
  name: string,
  email: string,
  position: string,
  profile_icon?: string,
}

export interface StaffListItemOfCategory {
  id_staff_specialization: number,
  id_staff: number,
  id_partner_category: number,
  soft_delete: number,
  created_at: string,
  updated_at: string,
  staff_detail: StaffListItem
}