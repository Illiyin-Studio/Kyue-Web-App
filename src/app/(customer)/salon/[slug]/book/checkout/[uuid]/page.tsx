import { Metadata } from "next"
import Main from "./main"
import { callAPIFromServer } from "@/lib/serverAxiosHelper"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: 'Checkout | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function validateBooking(uuid: string) {
  // Prepare our payload
  const payload = {
    uuid
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/booking/show', 'POST', payload, true)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data ? data : null
}

const Page = async ({ params: { uuid } }: { params: { uuid: string } }) => {
  const book = await validateBooking(uuid)
  if (!book) return notFound()

  return <Main data={book} />
}

export default Page