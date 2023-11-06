import { Metadata } from "next";
import Main from "./main";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export const metadata: Metadata = {
  title: 'Terms of Payment - Business Settings | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

const Page = async () => {
  const authorization = await getServerSession(authOptions)
  if (!authorization?.user) return notFound()

  return <Main session={authorization} />
}

export default Page