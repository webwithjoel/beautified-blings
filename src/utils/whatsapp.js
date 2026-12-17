import { formatNaira } from './format.js'
import { cartTotals, lineOriginal, lineSale } from './pricing.js'
import { SALE_PERCENT } from '../data/promo.js'
import { optionGroups } from '../data/options.js'

export function selectedOptionsText(selections = {}) {
  return Object.entries(selections)
    .filter(([, choiceId]) => choiceId)
    .map(([groupId, choiceId]) => {
      const group = optionGroups[groupId]
      const choice = group?.choices.find((item) => item.id === choiceId)
      return choice ? `${group.label}: ${choice.label}` : null
    })
    .filter(Boolean)
    .join(' · ')
}

export function buildOrderMessage(lines, checkout = {}) {
  const totals = cartTotals(lines)
  const items = lines.map((line, index) => {
    const original = lineOriginal(line.product, line.selections, line.qty)
    const sale = lineSale(line.product, line.selections, line.qty)
    const options = selectedOptionsText(line.selections)
    const note = line.note ? `\n   Note: ${line.note}` : ''
    return `${index + 1}. ${line.product.name}${options ? ` (${options})` : ''} x${line.qty}\n   Was ${formatNaira(original)}, now ${formatNaira(sale)} (${SALE_PERCENT}% off)${note}`
  })

  return [
    "Hello Beautified Blings! I'd like to place an order:",
    '',
    ...items,
    '',
    `Total: ${formatNaira(totals.sale)} (you save ${formatNaira(totals.saved)})`,
    '',
    `Deliver to: ${checkout.address}, ${checkout.city}, ${checkout.country}`,
    `Name: ${checkout.name}`,
    `Phone: ${checkout.phone}`,
    checkout.note ? `Order note: ${checkout.note}` : '',
    '',
    'Please confirm availability. Thank you!',
  ].filter((line, index, all) => !(line === '' && all[index - 1] === '')).join('\n')
}

export function whatsappLink(message) {
  return `https://wa.me/2348060128000?text=${encodeURIComponent(message)}`
}
