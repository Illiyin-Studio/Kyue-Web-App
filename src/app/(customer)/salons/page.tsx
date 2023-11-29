import { Metadata } from "next"
import Main from "./main"
import { callAPIFromServer } from "@/lib/serverAxiosHelper"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: 'Salons | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function validateSalons() {
  
  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/partner/show-all', 'GET')

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data ? data : null
}

const Page = async () => {
  const salon = await validateSalons()
  
  return <Main data={salon} />
}

export default Page