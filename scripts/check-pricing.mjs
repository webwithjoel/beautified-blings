import { strict as assert } from 'node:assert'
import { products } from '../src/data/products.js'
import { optionGroups } from '../src/data/options.js'
import { formatNaira } from '../src/utils/format.js'
import { cartTotals, lineOriginal, lineSale, unitOriginal, unitSale } from '../src/utils/pricing.js'

const find = (id) => products.find((product) => product.id === id)
const choiceId = (groupId, label) => optionGroups[groupId].choices.find((choice) => choice.label === label)?.id

const ring = find('engagement-set')
const ringSelections = { ringsize: 'US 7', band: 'none' }
assert.equal(unitOriginal(ring, ringSelections), 180000)
assert.equal(unitSale(ring, ringSelections), 126000)

const ringWithBand = { ringsize: 'US 7', band: 'add', bandsize: 'US 10' }
assert.equal(unitOriginal(ring, ringWithBand), 205000)
assert.equal(unitSale(ring, ringWithBand), 143500)

const earrings = find('earrings')
const large = { style: choiceId('style', 'Solitaire Studs (Large)') }
assert.equal(lineOriginal(earrings, large, 1), 220000)
assert.equal(lineSale(earrings, large, 1), 154000)
const cross = { style: choiceId('style', 'Cross Studs') }
assert.equal(lineOriginal(earrings, cross, 2), 370000)
assert.equal(lineSale(earrings, cross, 2), 259000)

const combo = find('dollar-combo')
const both = { dcombo: 'both' }
assert.equal(unitOriginal(combo, both), 2480000)
assert.equal(unitSale(combo, both), 1736000)

const bugatti = find('bugatti-bracelet')
assert.equal(unitSale(bugatti), 560000)

const leather = find('chrono-leather')
assert.equal(lineOriginal(leather, { lcase: 'gold' }, 2), 98000)
assert.equal(lineSale(leather, { lcase: 'gold' }, 2), 68600)

const ladies = find('ladies-set')
assert.equal(unitOriginal(ladies, { lset: 'green' }), 38000)
assert.equal(unitSale(ladies, { lset: 'green' }), 26600)

const mixed = cartTotals([
  { product: ring, selections: ringSelections, qty: 1 },
  { product: earrings, selections: cross, qty: 1 },
])
assert.deepEqual(mixed, { original: 365000, sale: 255500, saved: 109500 })

console.log('Pricing checks passed')
console.log(formatNaira(mixed.original), '->', formatNaira(mixed.sale), 'saved', formatNaira(mixed.saved))
