import createMollieClient, { Payment } from '@mollie/api-client';
import { NextApiRequest, NextApiResponse } from 'next';

const mollieClient = createMollieClient({ apiKey: 'test_wmbWQ6rsckz7B9bnSqjTw7hfvdCmTj' });

export const createMolliePayment = async () => {
  try {
    const payment: Payment = await mollieClient.payments.create({
      amount: {
        currency: 'EUR',
        value: '21.02', // You must send the correct number of decimals, thus we enforce the use of strings
      },
      description: 'My first payment',
      redirectUrl: 'https://webshop.example.org/order/12345/',
      webhookUrl: 'https://webshop.example.org/payments/webhook/',
      metadata: {
        order_id: '12345',
      },
    });

    console.log(payment);
    return payment;
  } catch (error) {
    console.warn(error);
    return error;
  }
};