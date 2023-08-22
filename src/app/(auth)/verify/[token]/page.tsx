import { Metadata } from "next";
import Main from "./main";
import { callAPIFromServer } from '@/lib/serverAxiosHelper';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Email Verification | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function getData(token: string) {
  const payload = {
    token
  }

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/customer/check-token', 'POST', payload)

  // You just need the 'ok' indicator to detect is it success or not
  return ok ? data : null
}

// TODO: Add a middleware for this page. Get token params and validate on the API, return not found if invalid
const Page = async ({ params: { token } }: { params: { token: string } }) => {
  const result = await getData(token)
  if (!result) return notFound()

  const data = {
    email: result.email,
    token
  }
  return <Main data={data} />
}

export default Page