const money = new Intl.NumberFormat('ru-RU')

export function formatMoney(value: number) {
  return `${money.format(value)} ₸`
}
