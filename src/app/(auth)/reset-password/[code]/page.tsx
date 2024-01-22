import { Metadata } from "next"
import Main from "./main"
import { callAPIFromServer } from "@/lib/serverAxiosHelper"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: 'Reset Password | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function validateCustomerEncryptedForgotPasswordCode(code: string) {
  // Prepare our payload
  const payload = {
    code
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/customer/forgot-password/check-code', 'POST', payload)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.email ? data.email : null
}

async function validateProviderEncryptedForgotPasswordCode(code: string) {
  // Prepare our payload
  const payload = {
    code
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/partner/forgot-password/check-code', 'POST', payload)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.email ? data.email : null
}


const Page = async ({ params: { code } }: { params: { code: string } }) => {
  let type_account = 'customer'
  let email = await validateCustomerEncryptedForgotPasswordCode(code)

  if (!email) {
    type_account = 'partner'
    email = await validateProviderEncryptedForgotPasswordCode(code)
  }
  if (!email) return notFound()

  const data = {
    type_account,
    email,
    code
  }

  return <Main data={data} />
}

export default Page