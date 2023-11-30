export interface Wallet {
  balance: number
  prev_balance: number
  percentage_profit: number
  transaction_history: TransactionHistoryItem[]
}

export interface TransactionHistoryItem {
  id_transaction_history: number
  id_booking: number
  amount: number
  trasnsaction_date: string
  trasnsaction_time: string
  booking: {
    id_booking: number
    id_customer: number
    datetime: string
    total_payment: number
    customer: {
      id_customer: number
      fullname: string
      email: string
      phone: string
      birth: string
      profile_icon: string
    }
  }
}