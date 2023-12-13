import { createMollieClient } from '@mollie/api-client';
import { NextApiRequest, NextApiResponse } from 'next';

const mollieClient = createMollieClient({ apiKey: 'YOUR_MOLLIE_API_KEY' });

export default async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'POST') {
    try {
      const payment = await mollieClient.payments.create({
        amount: {
          currency: 'GBP',
          value: '10.00'
        },
        description: 'Order #5',
        redirectUrl: 'https://webshop.example.org/order/12345/',
        webhookUrl: 'https://webshop.example.org/payments/webhook/',
      });

      res.json(payment);
    } catch (error) {
      console.error('Error creating Mollie payment:', error);
      res.status(500).json({ error: 'Payment creation failed' });
    }
  } else {
    res.status(405).end(); // Method not allowed
  }
};