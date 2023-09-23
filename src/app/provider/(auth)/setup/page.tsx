import { Metadata } from "next";
import Main from "./main";
import { callAPIFromServer } from "@/lib/serverAxiosHelper";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export const metadata: Metadata = {
  title: 'Profile Setup | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

async function getCategories() {
  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/categories/show', 'POST', null, true)

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data?.length ? data : null
}

const Page = async () => {
  const authorization = await getServerSession(authOptions)
  if (!(authorization?.user && (authorization.user.newUser || authorization.user.fillHearAbout))) return notFound()

  const categories = await getCategories()

  if (!categories) return notFound()

  return <Main categories={categories} session={authorization} />
}

export default Page