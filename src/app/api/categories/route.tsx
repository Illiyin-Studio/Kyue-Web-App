/**
 * This is just an example of API router handler
 * For more information please check this docs:
 * https://nextjs.org/docs/app/building-your-application/routing/router-handlers
 */

import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  // const { searchParams } = new URL(request.url)
  // const id = searchParams.get('id')
  // const res = await fetch(`https://<domain>/category/${id}`, {
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  // })
  // const product = await res.json()

  return NextResponse.json([{ id: 1, name: 'Test' }, { id: 2, name: 'Test' }])
}

export async function POST() {
  // const res = await fetch('https://<domain>/category', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ time: new Date().toISOString() }),
  // })

  // const data = await res.json()

  return NextResponse.json({ success: true })
}