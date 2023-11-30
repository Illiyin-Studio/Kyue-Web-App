import { Metadata } from "next";
import Main from "./main";

export const metadata: Metadata = {
  title: 'Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

const Page = () => {
  console.log(process.env.GOOGLE_MAPS_API_KEY);

  return <Main googleMapsAPIKey={process.env.GOOGLE_MAPS_API_KEY || ''} />
}

export default Page