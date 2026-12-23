const number = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const shortMonth = new Intl.DateTimeFormat('pt-BR', { month: 'short' })
const longMonth = new Intl.DateTimeFormat('pt-BR', { month: 'long' })

export const amount = (value: number) => number.format(value)

export const reais = (value: number) => `R$ ${amount(value)}`

const monthAhead = (offset: number) => {
  const today = new Date()
  return new Date(today.getFullYear(), today.getMonth() + offset, 1)
}

export const monthShort = (offset = 0) => shortMonth.format(monthAhead(offset)).replace('.', '')

export const monthLong = (offset = 0) => longMonth.format(monthAhead(offset))

export const today = () => new Date().getDate()
