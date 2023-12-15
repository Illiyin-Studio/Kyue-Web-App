export interface TermsOfPaymentData {
  id_partner: number,
  uuid: string,
  tax_percentage: number, // Customer Value
  tax_peni: number, // Customer Value
  cancellation_policy: number,
  other_policy: string
}