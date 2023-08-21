import { Metadata } from "next";
import Main from "./main";

export const metadata: Metadata = {
  title: 'Email Verification | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

// TODO: Add a middleware for this page. Get token params and validate on the API, return not found if invalid
const Page = ({ params: { token } }: { params: { token: string } }) => {
  const data = {
    email: token
  }
  return <Main data={data} />
}

export default Page