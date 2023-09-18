import { Metadata } from "next"
import Main from "./main"
import { callAPIFromServer } from "@/lib/serverAxiosHelper"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: 'Booking Form | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

const Page = async () => {
  return <Main />
}

export default Page