import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export async function POST(req: Request) {
    try {
        const { items, price } = await req.json();

        // In a real app, you should validate the price on the server
        // based on the item IDs provided to prevent tampering.
        const amount = Math.round(price * 100);

        const paymentIntent = await getStripe().paymentIntents.create({
            amount,
            currency: 'usd',
            automatic_payment_methods: {
                enabled: true,
            },
            metadata: {
                // Add useful metadata for webhooks
                items: JSON.stringify(items),
            },
        });

        return NextResponse.json({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error: any) {
        console.error('PaymentIntent Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create payment intent' },
            { status: 500 }
        );
    }
}
