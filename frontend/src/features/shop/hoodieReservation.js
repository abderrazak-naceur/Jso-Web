// Keep the pre-reservation flow limited to the official JSO 1973 Classique hoodie.
export function isHoodieReservationProduct(product) {
  if (!product || typeof product !== 'object') return false

  const slug = String(product.slug ?? product.Slug ?? '')
  const name = String(product.name ?? product.Name ?? '')
  const category = String(product.category ?? product.Category ?? '')
  const identity = `${slug} ${name} ${category}`

  return /jso[\\s-]*1973[\\s-]*classique/i.test(identity)
    || (/(hoodie|sweat)/i.test(`${slug} ${name}`) && /(jso|1973)/i.test(`${name} ${category}`))
}
