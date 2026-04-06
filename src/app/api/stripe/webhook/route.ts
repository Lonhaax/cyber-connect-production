// POST /api/stripe/webhook
// Handles Stripe events. Signature is ALWAYS verified before any processing.

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { stripe }                    from '@/lib/stripe';
import { db }                        from '@/lib/db';
import type Stripe                   from 'stripe';

// Must disable body parsing — Stripe needs the raw body to verify the signature
export const config = { api: { bodyParser: false } };

export async function POST(req: NextRequest) {
  const rawBody = await req.text(); // raw string needed for signature check
  const sig     = req.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.error('STRIPE_WEBHOOK_SECRET is not set');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  let event: Stripe.Event;

  try {
    // This throws if the signature is invalid — tamper protection
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.warn('[webhook] Invalid signature:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle events idempotently
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        await db.order.create({
          data: {
            stripeSessionId: session.id,
            productId:       session.metadata?.productId ?? '',
            userId:          session.metadata?.userId ?? null,
            amountPence:     session.amount_total ?? 0,
            currency:        session.currency ?? 'gbp',
            status:          'paid',
            customerEmail:   session.customer_email ?? '',
          },
        });
        break;
      }

      case 'payment_intent.payment_failed': {
        const pi = event.data.object as Stripe.PaymentIntent;
        console.warn('[webhook] Payment failed:', pi.id);
        // Optionally notify customer
        break;
      }

      default:
        // Unhandled event types — just acknowledge
        break;
    }
  } catch (err) {
    console.error('[webhook] Handler error:', err);
    // Return 200 anyway so Stripe doesn't retry indefinitely
    return NextResponse.json({ received: true });
  }

  return NextResponse.json({ received: true });
}
