import { Metadata } from "next";
import Main from "./main";
import { createMollieClient, PaymentMethod } from '@mollie/api-client';

export const metadata: Metadata = {
  title: 'Kyue - The Complete Booking Solution',
  description: 'Your complete booking solution to find and book appointments for beauty, wellness & fitness services.',
}
const mollieClient = createMollieClient({ apiKey: 'test_wmbWQ6rsckz7B9bnSqjTw7hfvdCmTj' });

async function createMolliePayment() {
  try{
    const payment = await mollieClient.payments.create({
      amount: {
        currency: 'GBP',
        value: '10.00'
      },
      description: 'Order #5',
      redirectUrl: 'https://webshop.example.org/order/12345/',
      webhookUrl: 'https://webshop.example.org/payments/webhook/',
    });  
  
    return payment.getPaymentUrl()

  } catch (error) {
    console.error('Error creating Mollie payment:', error);
  }
}

const Page = () => <Main />

export default Page