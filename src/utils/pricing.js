import { SALE_PERCENT } from '../data/promo.js'
import { optionGroups } from '../data/options.js'

export function salePrice(original) {
  return Math.round(original * (1 - SALE_PERCENT / 100))
}

export function unitOriginal(product, selections = {}) {
  let original = product.price
  for (const groupId of product.groups || []) {
    const group = optionGroups[groupId]
    if (!group) continue
    const choiceId = selections[groupId]
    if (!choiceId) continue
    const choice = group.choices.find((item) => item.id === choiceId)
    if (!choice?.price) continue
    if (group.kind === 'variant') original = choice.price
    if (group.kind === 'addon') original += choice.price
  }
  return original
}

export function unitSale(product, selections = {}) {
  return salePrice(unitOriginal(product, selections))
}

export function lineOriginal(product, selections = {}, qty = 1) {
  return unitOriginal(product, selections) * qty
}

export function lineSale(product, selections = {}, qty = 1) {
  return salePrice(lineOriginal(product, selections, qty))
}

export function cartTotals(lines) {
  const original = lines.reduce((sum, line) => sum + lineOriginal(line.product, line.selections, line.qty), 0)
  const sale = lines.reduce((sum, line) => sum + lineSale(line.product, line.selections, line.qty), 0)
  return { original, sale, saved: original - sale }
}

export function fromPrice(product) {
  let minimumOriginal = unitOriginal(product, {})
  for (const groupId of product.groups || []) {
    const group = optionGroups[groupId]
    if (!group) continue
    for (const choice of group.choices) {
      if (choice.price) {
        const candidateSelections = { [groupId]: choice.id }
        minimumOriginal = Math.min(minimumOriginal, unitOriginal(product, candidateSelections))
      }
    }
  }
  return salePrice(minimumOriginal)
}

export function missingRequired(product, selections = {}) {
  for (const groupId of product.groups || []) {
    const group = optionGroups[groupId]
    if (!group?.required) continue
    if (groupId === 'bandsize' && selections.band !== 'add') continue
    if (!selections[groupId]) return groupId
  }
  return null
}
