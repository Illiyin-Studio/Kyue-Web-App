import { Metadata } from "next";
import Main from "./main";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { callAPIFromServer } from "@/lib/serverAxiosHelper";
import { AllCategoryListItem, StaffListItem } from "./types";

export const metadata: Metadata = {
  title: 'Services | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function getCategories() {
  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/categories/show', 'POST', null, true)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.length ? data : []
}

async function getStaffs(id_partner: string) {
  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/partner-staff/list', 'POST', { id_partner }, true)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.length ? data : []
}


const Page = async () => {
  const authorization = await getServerSession(authOptions)
  if (!authorization?.user) return notFound()

  const categories = await getCategories()
  const staffs = await getStaffs(authorization.user.id)

  return <Main session={authorization} categories={categories as AllCategoryListItem[]} staffs={staffs as StaffListItem[]} />
}

export default Page