import frontPhoto from './assets/split-shade-front.webp'

export const product = {
  name: 'Split Shade',
  priceInCents: 3400,
  image: {
    src: frontPhoto,
    alt: 'Split Shade prototype with a black half and a translucent white half',
    cutout: true,
  },
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatPrice(cents) {
  return currency.format(cents / 100)
}
