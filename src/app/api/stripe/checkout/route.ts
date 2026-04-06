// POST /api/stripe/checkout
// Creates a Stripe Checkout Session server-side.
// Prices are NEVER taken from the client — they are looked up from the DB.

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { stripe }                    from '@/lib/stripe';
import { db }                        from '@/lib/db';
import { z }                         from 'zod';
import { getServerSession }          from 'next-auth';
import { authOptions }               from '@/lib/auth';

const bodySchema = z.object({
  productId: z.string().cuid(),
  quantity:  z.number().int().min(1).max(99),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    const json   = await req.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const { productId, quantity } = parsed.data;

    // Look up the product & price in the DB — never trust client-sent prices
    const product = await db.product.findUnique({
      where: { id: productId, active: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode:                 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency:     'gbp',
            unit_amount:  product.priceInPence, // in pence, from DB
            product_data: {
              name:        product.name,
              description: product.description ?? undefined,
            },
          },
          quantity,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/shop?success=1`,
      cancel_url:  `${process.env.NEXTAUTH_URL}/shop?cancelled=1`,
      // Attach customer email if logged in
      customer_email: session?.user?.email ?? undefined,
      metadata: {
        productId,
        userId: (session?.user as { id?: string })?.id ?? 'guest',
      },
      // PSD2 / SCA compliance — Stripe handles 3D Secure automatically
      payment_intent_data: {
        description: `CyberConnect — ${product.name}`,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (err) {
    console.error('[stripe/checkout]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
