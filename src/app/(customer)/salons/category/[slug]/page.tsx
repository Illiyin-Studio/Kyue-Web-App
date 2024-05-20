import { Metadata } from 'next';
import Main from './main';
import { callAPIFromServer } from '@/lib/serverAxiosHelper';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Salons Category | Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
};

async function validateSalonCategory(slug: string) {
  // Prepare our payload
  const payload = {
    uuid: slug,
  };

  // Let's hit the API
  const { status, data, ok, error } = await callAPIFromServer('/categories/show', 'POST', payload);

  // console.log(error);
  // console.log(status);
  // console.log(data);

  // You just need the 'ok' indicator to detect is it success or not
  return ok && data ? data : null;
}

const Page = async ({ params: { slug } }: { params: { slug: string } }) => {
  const salonCategory = await validateSalonCategory(slug);
  if (!salonCategory) return notFound();

  return <Main data={salonCategory} />;
};

export default Page;
