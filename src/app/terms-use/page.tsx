import { Metadata } from "next"
import Main from "./main"
import { callAPIFromServer } from "@/lib/serverAxiosHelper"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: 'Terms Of Use | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function retrievePage() {
  const { status, data, ok, error } = await callAPIFromServer('/additional-pages/terms-use-show', 'GET')

  return ok && data ? data : null
}

const Page = async () => {
  const terms = await retrievePage()
  if (!terms) return notFound()

  return <Main data={terms} />
}

export default Page