import { Metadata } from 'next';
import Main from './main';
import { callAPIFromServer } from '@/lib/serverAxiosHelper';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Salon | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
};

async function validateSalon(slug: string) {
  // Prepare our payload
  const isUUID = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/.test(slug);
  const payload = !isUUID ? {slug: slug} : {uuid: slug};

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/partner/check', 'POST', payload);

  console.log(data);

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data ? data : null;
}

const Page = async ({ params: { slug } }: { params: { slug: string } }) => {
  const salon = await validateSalon(slug);
  if (!salon) return notFound();

  return <Main data={salon} />;
};

export default Page;
