import { Metadata } from "next";
import Main from "./main";
import { callAPIFromServer } from "@/lib/serverAxiosHelper";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: 'Profile Setup | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function validateEncryptedEmailToken(token: string) {
  // Prepare our payload
  const payload = {
    token,
    step: 2 // Important to add the step indicator for this page
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/partner/check-token', 'POST', payload)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.email ? data.email : null
}

const Page = async ({ params: { token } }: { params: { token: string } }) => {
  const email = await validateEncryptedEmailToken(token)

  if (!email) return notFound()

  const data = {
    email,
    token
  }

  return <Main {...data} geocodingAPIKey={process.env.GEOCODING_API_KEY || ''} />
}

export default Page