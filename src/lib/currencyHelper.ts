export const euroFormatter = (amount: number = 0) => {
  const formatter = new Intl.NumberFormat('en-DE', {
    style: 'currency',
    currency: 'EUR'
  })

  return formatter.format(parseFloat(amount.toFixed(2))).replace(/[^0-9.,-]+/g, '').trim()
}