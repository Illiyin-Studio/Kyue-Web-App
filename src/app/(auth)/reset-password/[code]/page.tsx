import { Metadata } from "next";
import Main from "./main";
import { callAPIFromServer } from "@/lib/serverAxiosHelper";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: 'Reset Password | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function validateEncryptedForgotPasswordCode(code: string) {
  // Prepare our payload
  const payload = {
    code
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/customer/forgot-password/check-code', 'POST', payload)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.email ? data.email : null
}


const Page = async ({ params: { code } }: { params: { code: string } }) => {
  const email = await validateEncryptedForgotPasswordCode(code)

  if (!email) return notFound()

  const data = {
    email,
    code
  }

  return <Main data={data} />
}

export default Page