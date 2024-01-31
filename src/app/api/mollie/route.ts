import createMollieClient, { Payment } from "@mollie/api-client"
import { NextApiRequest, NextApiResponse } from "next"
import { NextResponse } from "next/server"

const mollieClient = createMollieClient({
  apiKey: "test_fBRjk5xNSj754uDFDCArw4KQcSmMfu",
})
const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

export async function GET(request: Request) {
  // const { searchParams } = new URL(request.url)
  // const id = searchParams.get('id')
  // const res = await fetch(`https://<domain>/category/${id}`, {
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  // })
  // const product = await res.json()

  return NextResponse.json([
    { id: 1, name: "Test" },
    { id: 2, name: "Test" },
  ])
}

export async function POST(request: Request) {
  const body = await request.json()

  try {
    const payment: Payment = await mollieClient.payments.create({
      amount: {
        currency: "GBP",
        value: `${body.total_payment.toFixed(2)}`, // You must send the correct number of decimals, thus we enforce the use of strings
      },
      description: `Booking - ${body.booking_uuid}`,
      redirectUrl: `${body.redirectUrl}?paymentStatus=paid`,
      webhookUrl: BASE_URL + `/booking/webhook-mollie/accept?uuid=${body.booking_uuid}`,
      cardToken: `${body.cc_token}`
    })

    return NextResponse.json({ data: payment, ok: true })
  } catch (error) {
    return NextResponse.json({ data: error, ok: false })
  }
}
