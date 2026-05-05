import karamavakay from '../assets/karamavakay.png'
import magaypickle from '../assets/magaypickle.png'
import nimmakaypickle from '../assets/nimmakaypickle.png'
import dhabbakaypickle from '../assets/dhabbakaypickle.png'
import tometoepickle from '../assets/tometoepickle.png'

export const products = [
  {
    slug: 'avakaya',
    name: 'Avakaya',
    image: karamavakay,
    description: 'Classic Andhra raw mango pickle. Choose between fiery Karam or sweet-spicy Bellam style.',
    longDescription: `Avakaya is the king of Andhra pickles. Made from raw, unripe mangoes sourced directly from village orchards, hand-cut and mixed with freshly ground mustard seeds, red chillies, rock salt and cold-pressed sesame oil. Choose Karam for bold heat or Bellam for a sweet-spicy twist with village jaggery.`,
    highlights: ['Hand-cut raw mangoes', 'Cold-pressed sesame oil', 'Freshly ground spices', 'No artificial colours'],
    variants: [
      {
        label: 'Karam',
        prices: [
          { weight: '1kg', price: 249 },
          { weight: '500g', price: 149 },
          { weight: '250g', price: 99 },
        ],
      },
      {
        label: 'Bellam',
        prices: [
          { weight: '1kg', price: 269 },
          { weight: '500g', price: 169 },
          { weight: '250g', price: 119 },
        ],
      },
    ],
  },
  {
    slug: 'magay',
    name: 'Magay',
    image: magaypickle,
    description: 'Thin-strip raw mango pickle. Choose bold spicy Karam or sweet jaggery Bellam style.',
    longDescription: `Magay is made from raw mangoes cut into thin long strips, giving a unique texture and faster marination. Karam Magay is loaded with mustard, fiery red chilli and sesame oil. Bellam Magay adds village jaggery for a sweet-spicy balance. Both are slow-marinated the traditional way.`,
    highlights: ['Thin-strip cut mangoes', 'Bold mustard & chilli', 'Cold-pressed sesame oil', 'Village jaggery option'],
    variants: [
      {
        label: 'Karam',
        prices: [
          { weight: '1kg', price: 249 },
          { weight: '500g', price: 149 },
          { weight: '250g', price: 99 },
        ],
      },
      {
        label: 'Bellam',
        prices: [
          { weight: '1kg', price: 269 },
          { weight: '500g', price: 169 },
          { weight: '250g', price: 119 },
        ],
      },
    ],
  },
  {
    slug: 'tomato-pickle',
    name: 'Tomato Pickle',
    image: tometoepickle,
    description: 'Sun-ripened tomatoes slow-cooked with village spices. Perfect with rice, roti or dosa.',
    longDescription: `Our Tomato Pickle is slow-cooked in iron kadais over wood fire, the traditional way. Sun-ripened country tomatoes are blended with mustard, fenugreek, dried red chillies and a generous pour of sesame oil. Rich, tangy and deeply flavourful.`,
    highlights: ['Sun-ripened country tomatoes', 'Wood-fire slow cooked', 'Iron kadai prepared', 'Zero preservatives'],
    variants: [
      {
        label: 'Regular',
        prices: [
          { weight: '1kg', price: 149 },
          { weight: '500g', price: 99 },
          { weight: '250g', price: 69 },
        ],
      },
    ],
  },
  {
    slug: 'gongura-pickle',
    name: 'Gongura Pickle',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
    description: 'Tangy sorrel leaves (gongura) blended with fiery red chillies and aromatic spices. An Andhra favourite.',
    longDescription: `Gongura (sorrel leaves) is the soul of Andhra cuisine. Fresh, hand-picked sorrel leaves are sun-dried and cooked with whole red chillies, garlic, mustard and sesame oil. The natural tartness of gongura combined with village chillies makes this irresistible.`,
    highlights: ['Fresh hand-picked gongura', 'Sun-dried naturally', 'Village red chillies', 'Traditional recipe'],
    variants: [
      {
        label: 'Regular',
        prices: [
          { weight: '1kg', price: 149 },
          { weight: '500g', price: 99 },
          { weight: '250g', price: 69 },
        ],
      },
    ],
  },
  {
    slug: 'nimmakay-pickle',
    name: 'Nimmakay Pickle',
    image: nimmakaypickle,
    description: 'Classic lemon pickle made with whole country lemons, rock salt and village spices. Tangy and addictive.',
    longDescription: `Nimmakay (lemon) pickle is a timeless classic in every Telugu household. Small, thin-skinned country lemons are cut and sun-cured with rock salt, red chilli powder, mustard and fenugreek. The slow sun-curing deepens the flavour and gives it that authentic village taste.`,
    highlights: ['Country lemons', 'Sun-cured naturally', 'Rock salt used', 'No artificial preservatives'],
    variants: [
      {
        label: 'Regular',
        prices: [
          { weight: '1kg', price: 149 },
          { weight: '500g', price: 99 },
          { weight: '250g', price: 69 },
        ],
      },
    ],
  },
  {
    slug: 'dhabbakay-pickle',
    name: 'Dhabbakay Pickle',
    image: dhabbakaypickle,
    description: 'Bold and spicy raw citron (dhabbakay) pickle — a rare village delicacy with intense tangy heat.',
    longDescription: `Dhabbakay is a large, thick-skinned citron fruit prized in Andhra villages for its intense sourness and aroma. Hand-cut and slow-marinated with mustard seeds, red chilli, sesame oil and rock salt. Deeply flavourful and fiery — perfect with curd rice or dal rice.`,
    highlights: ['Rare village citron fruit', 'Hand-cut & slow-marinated', 'Sesame oil base', 'Intense tangy flavour'],
    variants: [
      {
        label: 'Regular',
        prices: [
          { weight: '1kg', price: 179 },
          { weight: '500g', price: 109 },
          { weight: '250g', price: 79 },
        ],
      },
    ],
  },
]
