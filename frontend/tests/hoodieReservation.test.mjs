import test from 'node:test'
import assert from 'node:assert/strict'
import { isHoodieReservationProduct } from '../src/features/shop/hoodieReservation.js'

test('official JSO 1973 Classique hoodie is eligible for anonymous pre-reservation', () => {
  assert.equal(isHoodieReservationProduct({
    id: 'real-product-id',
    slug: 'jso-1973-classique',
    name: 'JSO 1973 Classique – Hoodie officiel',
    category: 'Collection JSO 1973',
  }), true)
})

test('localized hoodie product names still match when the official slug identifies the model', () => {
  assert.equal(isHoodieReservationProduct({
    slug: 'jso-1973-classique',
    name: 'Sweat officiel',
    category: 'Boutique',
  }), true)
})

test('unrelated shop products keep the normal cart flow', () => {
  assert.equal(isHoodieReservationProduct({
    slug: 'echarpe-jso',
    name: 'Écharpe officielle JSO',
    category: 'Accessoires',
  }), false)
})
