import { Metadata } from "next";
import Main from "./main";

export const metadata: Metadata = {
  title: 'Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

const Page = () => <Main geocodingAPIKey={process.env.GEOCODING_API_KEY || ''} />

export default Page