import { PRICES } from './prices.js'

const moissaniteDefault = 'Full moissanite gems, available as seen. Passes the diamond tester. Comes in its original package with a GRA authentication certificate and card, a lifetime warranty and a free diamond tester.'

export const products = [
  { id: 'engagement-set', name: 'Moissanite Engagement Ring', category: 'rings', price: PRICES['engagement-set'], image: 'engagement-set.jpg', groups: ['ringsize', 'band', 'bandsize'], tester: true, description: `A moissanite engagement ring, shown with a matching male band. Available in all sizes. ${moissaniteDefault}` },
  { id: 'halo-set', name: 'Halo Moissanite Wedding Set', category: 'rings', price: PRICES['halo-set'], image: 'halo-wedding-set.jpg', groups: ['ringsize', 'band', 'bandsize'], tester: true, description: `A moissanite wedding and engagement ring set, available in all sizes. ${moissaniteDefault}` },
  { id: 'bold-solitaire', name: 'Bold Solitaire Engagement Set', category: 'rings', price: PRICES['bold-solitaire'], image: 'bold-solitaire-set.jpg', groups: ['ringsize', 'band', 'bandsize'], tester: true, description: `A moissanite wedding and engagement ring set, available in all sizes. ${moissaniteDefault}` },
  { id: 'heart-cut', name: 'Heart-Cut Halo Wedding Set', category: 'rings', price: PRICES['heart-cut'], image: 'heart-cut-set.jpg', groups: ['ringsize', 'band', 'bandsize'], tester: true, description: `A moissanite wedding and engagement ring set, available in all sizes. ${moissaniteDefault}` },
  { id: 'dollar-ring', name: 'Moissanite Dollar Statement Ring', category: 'rings', price: PRICES['dollar-ring'], image: 'dollar-ring.jpg', groups: ['ringsize'], tester: true, description: `A bold iced dollar-sign statement ring in full moissanite stones. ${moissaniteDefault}` },
  { id: 'earrings', name: 'VVS Moissanite Unisex Earrings', category: 'earrings', price: PRICES.earrings, image: 'earring-cross.jpg', groups: ['style'], tester: true, description: `VVS moissanite unisex earrings in full stones. The solitaire studs are pure 925 sterling silver with a VVS1 moissanite stone. ${moissaniteDefault}` },
  { id: 'pendant-necklace', name: 'Moissanite Pendant Necklace', category: 'necklaces', price: PRICES['pendant-necklace'], image: 'necklace-infinity.jpg', groups: ['npstyle'], tester: true, description: `A moissanite pendant necklace for her, perfect as a gift. ${moissaniteDefault}` },
  { id: 'heart-set', name: 'Heart Earring and Necklace Set', category: 'necklaces', price: PRICES['heart-set'], image: 'heart-set.jpg', groups: [], tester: true, description: `A heart earring and heart necklace set in moissanite, a perfect gift for her. ${moissaniteDefault}` },
  { id: 'gift-set', name: 'Necklace, Earring and Ring Gift Set', category: 'necklaces', price: PRICES['gift-set'], image: 'gift-set.jpg', groups: ['ringsize'], tester: true, description: `Necklace, earring and ring sets in moissanite, ready to gift. ${moissaniteDefault}` },
  { id: 'dollar-combo', name: 'Tennis Necklace, Dollar Pendant and Flower Bracelet', category: 'chains', price: PRICES['dollar-combo'], image: 'dollar-combo.jpg', groups: ['dcombo'], tester: true, description: `A moissanite tennis necklace with an iced dollar pendant, or a flower bracelet, or both. ${moissaniteDefault}` },
  { id: 'goat-pendant', name: 'Tennis Necklace with Goat Pendant', category: 'chains', price: PRICES['goat-pendant'], image: 'goat-pendant.jpg', groups: [], tester: true, description: `An iced goat pendant on a moissanite tennis necklace. ${moissaniteDefault}` },
  { id: 'ankh-pendant', name: 'Ankh Pendant on Tennis Necklace', category: 'chains', price: PRICES['ankh-pendant'], image: 'ankh-pendant.jpg', groups: [], tester: true, description: `An ankh pendant on a tennis necklace in pure 925 sterling silver with VVS1 moissanite stones. ${moissaniteDefault}` },
  { id: 'black-tennis', name: 'Black Moissanite Unisex Tennis Chain', category: 'chains', price: PRICES['black-tennis'], image: 'black-tennis-chain.jpg', groups: [], tester: true, description: `A unisex tennis chain in black moissanite gems. ${moissaniteDefault}` },
  { id: 'clover-bracelet', name: 'Iced Clover Cuban Bracelet', category: 'chains', price: PRICES['clover-bracelet'], image: 'clover-bracelet.jpg', groups: [], tester: true, description: `An iced clover cuban bracelet in full moissanite stones. ${moissaniteDefault}` },
  { id: 'bugatti-bracelet', name: 'VVS Moissanite Bugatti Bracelet', category: 'chains', price: PRICES['bugatti-bracelet'], image: 'bugatti-bracelet.jpg', groups: [], tester: true, description: `An iced baguette bracelet in VVS moissanite. ${moissaniteDefault}` },
  { id: 'chrono-leather', name: 'Mid-Grade Chronograph Watch, Leather Strap', category: 'watches', price: PRICES['chrono-leather'], image: 'chrono-leather-gold.jpg', groups: ['lcase'], tester: false, description: 'A mid-grade wristwatch with a working chronograph and a leather strap, in a gold or silver case.' },
  { id: 'chrono-sport', name: 'Mid-Grade Chronograph Watch, Red or Blue', category: 'watches', price: PRICES['chrono-sport'], image: 'chrono-red.jpg', groups: ['cdial'], tester: false, description: 'A mid-grade wristwatch with a working chronograph, in a red or a blue dial. Comes in its box.' },
  { id: 'chrono-set', name: 'Chronograph Watch and Bracelet Set (boxed)', category: 'watches', price: PRICES['chrono-set'], image: 'watch-set-black.jpg', groups: ['wstrap'], tester: false, description: 'A mid-grade watch set with a working chronograph, boxed with a matching bracelet. Choose a black or brown strap.' },
  { id: 'iced-bezel', name: 'Iced Bezel Watch (boxed)', category: 'watches', price: PRICES['iced-bezel'], image: 'iced-bezel-watch.jpg', groups: [], tester: false, description: 'A watch with an iced bezel and a red dial. Comes boxed with its bag and warranty card.' },
  { id: 'green-dial', name: 'Jubilee Bracelet Watch, Green Dial (boxed)', category: 'watches', price: PRICES['green-dial'], image: 'green-dial-watch.jpg', groups: [], tester: false, description: 'A jubilee-bracelet watch with a green dial. Comes boxed with its bag and papers.' },
  { id: 'ladies-set', name: 'Ladies Watch and Bracelet Set', category: 'ladies-watches', price: PRICES['ladies-set'], image: 'ladies-green-set.jpg', groups: ['lset'], tester: false, description: 'A ladies watch and bracelet set, gift boxed. Choose the green dial with a clover bracelet or the rose gold watch with a nail bangle.' },
  { id: 'mk-set', name: 'Ladies Chronograph Watch and Bracelet Set (boxed)', category: 'ladies-watches', price: PRICES['mk-set'], image: 'mk-set.jpg', groups: [], tester: false, description: 'A ladies chronograph watch and bracelet set in a gift box.' },
]

export const featuredIds = [
  'engagement-set',
  'earrings',
  'pendant-necklace',
  'dollar-combo',
  'bugatti-bracelet',
  'chrono-leather',
  'ladies-set',
  'iced-bezel',
]

export const featuredProducts = featuredIds.map((id) => products.find((product) => product.id === id))
