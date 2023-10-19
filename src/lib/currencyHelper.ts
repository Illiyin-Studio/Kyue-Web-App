export const euroFormatter = (amount: number = 0) => {
  const formatter = new Intl.NumberFormat('en-DE', {
    //* This will help provide the symbol in the appropriate position based on the locale
    // style: 'currency',
    // currency: 'EUR'
  })

  return formatter.format(parseFloat(amount.toFixed(2)))
}