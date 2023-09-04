import { Metadata } from "next";
import Main from "./main";

export const metadata: Metadata = {
  title: 'Choose Your Interest | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}

const Page = () => <Main />

export default Page