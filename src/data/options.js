export const ringSizes = ['US 5', 'US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', "I'll send my size on WhatsApp"]
export const bandSizes = ['US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13', 'US 14', "I'll send my size on WhatsApp"]

export const optionGroups = {
  ringsize: { id: 'ringsize', label: 'Ring size', required: true, kind: 'variant', choices: ringSizes.map((label) => ({ id: label, label })) },
  band: {
    id: 'band', label: 'Male band', required: false, kind: 'addon',
    choices: [
      { id: 'none', label: 'No male band', price: 0 },
      { id: 'add', label: 'Add male band', price: 25000 }, // ESTIMATE
    ],
  },
  bandsize: { id: 'bandsize', label: 'Band size', required: true, kind: 'variant', choices: bandSizes.map((label) => ({ id: label, label })) },
  style: {
    id: 'style', label: 'Earring style', required: true, kind: 'variant',
    choices: [
      { id: 'cross', label: 'Cross Studs', price: 185000, image: 'earring-cross.jpg' },
      { id: 'flower', label: 'Flower Cluster Studs', price: 185000, image: 'earring-flower-cluster.jpg' },
      { id: 'square', label: 'Square Cluster Studs', price: 185000, image: 'earring-square-cluster.jpg' },
      { id: 'snowflake', label: 'Snowflake Studs', price: 150000, image: 'earring-snowflake.jpg' }, // ESTIMATE
      { id: 'solitaire-standard', label: 'Solitaire Studs (Standard)', price: 190000, image: 'earring-solitaire.jpg' },
      { id: 'solitaire-large', label: 'Solitaire Studs (Large)', price: 220000, image: 'earring-solitaire.jpg' },
    ],
  },
  npstyle: {
    id: 'npstyle', label: 'Pendant style', required: true, kind: 'variant',
    choices: [
      { id: 'infinity', label: 'Infinity Drop', price: 120000, image: 'necklace-infinity.jpg' }, // ESTIMATE
      { id: 'heart', label: 'Heart Swirl', price: 120000, image: 'necklace-heart-swirl.jpg' }, // ESTIMATE
      { id: 'sunflower', label: 'Sunflower V', price: 150000, image: 'necklace-sunflower.jpg' }, // ESTIMATE
    ],
  },
  dcombo: {
    id: 'dcombo', label: 'Choose your set', required: true, kind: 'variant',
    choices: [
      { id: 'necklace', label: 'Necklace and Dollar Pendant', price: 980000, image: 'dollar-combo.jpg' },
      { id: 'bracelet', label: 'Flower Bracelet', price: 1500000, image: 'dollar-combo.jpg' },
      { id: 'both', label: 'Both', price: 2480000, image: 'dollar-combo.jpg' },
    ],
  },
  lcase: {
    id: 'lcase', label: 'Case finish', required: true, kind: 'variant',
    choices: [
      { id: 'gold', label: 'Gold Case', price: 49000, image: 'chrono-leather-gold.jpg' },
      { id: 'silver', label: 'Silver Case', price: 49000, image: 'chrono-leather-silver.jpg' },
    ],
  },
  cdial: {
    id: 'cdial', label: 'Dial colour', required: true, kind: 'variant',
    choices: [
      { id: 'red', label: 'Red Dial', price: 58000, image: 'chrono-red.jpg' },
      { id: 'blue', label: 'Blue Dial', price: 58000, image: 'chrono-blue.jpg' },
    ],
  },
  wstrap: {
    id: 'wstrap', label: 'Strap colour', required: true, kind: 'variant',
    choices: [
      { id: 'black', label: 'Black Strap', price: 55000, image: 'watch-set-black.jpg' },
      { id: 'brown', label: 'Brown Strap', price: 55000, image: 'watch-set-brown.jpg' },
    ],
  },
  lset: {
    id: 'lset', label: 'Set style', required: true, kind: 'variant',
    choices: [
      { id: 'green', label: 'Green Dial and Clover Bracelet', price: 38000, image: 'ladies-green-set.jpg' },
      { id: 'rose', label: 'Rose Gold and Nail Bangle', price: 38000, image: 'ladies-rose-set.jpg' },
    ],
  },
}
