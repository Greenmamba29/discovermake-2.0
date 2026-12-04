import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { resolveCheckoutItem } from '@/lib/pricing';

// Prices come from the server's catalog (template index / bundle list), never from the
// request body: a client-supplied `price` used to be charged as-is.
export async function POST(req: Request) {
    let body: { templateId?: unknown; bundleId?: unknown };
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const item = await resolveCheckoutItem(body);
    if (!item) {
        return NextResponse.json({ error: 'Unknown template or bundle' }, { status: 404 });
    }
    if (item.amountCents < 50) {
        // Free items are granted without Stripe (see TemplateActions); Stripe's USD minimum is $0.50.
        return NextResponse.json({ error: 'This item is free and needs no payment' }, { status: 400 });
    }

    try {
        const paymentIntent = await getStripe().paymentIntents.create({
            amount: item.amountCents,
            currency: 'usd',
            automatic_payment_methods: { enabled: true },
            metadata: { kind: item.kind, item_id: item.id },
        });

        return NextResponse.json({
            clientSecret: paymentIntent.client_secret,
            item: { kind: item.kind, id: item.id, name: item.name, coverImage: item.coverImage, amount: item.amountCents / 100 },
        });
    } catch (error: unknown) {
        console.error('PaymentIntent Error:', error);
        const message = error instanceof Error ? error.message : 'Failed to create payment intent';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
