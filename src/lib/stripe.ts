import Stripe from 'stripe';

let client: Stripe | null = null;

/**
 * Returns the server Stripe client, created on first use so builds and pages that never
 * charge don't need STRIPE_SECRET_KEY. Throws a clear error when the key is missing.
 */
export function getStripe(): Stripe {
    if (client) return client;
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error('STRIPE_SECRET_KEY is not configured');
    client = new Stripe(key, {
        apiVersion: '2024-12-18.acacia' as any,
        typescript: true,
    });
    return client;
}
