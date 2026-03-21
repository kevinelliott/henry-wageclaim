import Stripe from 'stripe'

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2026-02-25.clover' })
}

export const LETTER_PACKAGE_PRICE = 1299
export const LETTER_PACKAGE_NAME = 'Wage Recovery Letter Package'
