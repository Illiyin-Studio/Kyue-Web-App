/** Import packages */
import axios, { AxiosHeaders } from "axios"
import https from "https";
import { getSession } from "next-auth/react";

/** Create an HTTPS agent to disable verify the first certificate */
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
})

/** Our contants */
const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN
const AXIOS_CONFIG = {
  httpsAgent
}


/** ---------------------------------------- */

/**
 * Axios helper to make API call easier
 */

type CallAPIReturn = {
  status: number | string
  data: any
  ok: boolean
  error: string | null
}

export const callAPI = async (url: string, method: string, data?: any, authorized?: boolean): Promise<CallAPIReturn | null> => {
  if (!url || !method) return null

  const authorization = authorized && await getSession()

  return await axios({
    ...AXIOS_CONFIG,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authorization && authorization?.user?.accessToken
    },
    url: BASE_URL + url,
    method,
    data
  }).then((response) => {
    const { data: { data, errors, status_code }, status } = response

    if (errors) throw { status: status_code as number || status, message: errors }

    return {
      status,
      data,
      ok: true,
      error: null
    }
  }).catch((error) => {
    return {
      status: (error.status || 'Unknown status') as string,
      data: null,
      ok: false,
      error: (typeof error === 'string' ? error || 'Unknown error' : (error?.message.toString() || error?.response.toString() || error?.status.toString() || 'Unknown error')) as string
    }
  })
}