import Stripe from 'stripe';

let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }
    stripeInstance = new Stripe(key, {
      apiVersion: '2026-02-25.clover' as any,
    });
  }
  return stripeInstance;
}

export const LETTER_PACKAGE_PRICE = 1299; // $12.99 in cents
export const LETTER_PACKAGE_NAME = 'Wage Recovery Letter Package';
