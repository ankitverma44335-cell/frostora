import { NextResponse } from "next/server";

type CheckoutItem = { productId: string; size: string; color: string; quantity: number };

const CART_CREATE = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart { checkoutUrl }
      userErrors { field message }
    }
  }
`;

export async function POST(request: Request) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const variantMapValue = process.env.SHOPIFY_VARIANT_MAP_JSON;

  if (!domain || !token || !variantMapValue) {
    return NextResponse.json(
      { error: "Shopify is not connected yet. Checkout is still in preview mode." },
      { status: 503 },
    );
  }

  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(domain)) {
    return NextResponse.json({ error: "The Shopify store domain is not valid." }, { status: 500 });
  }

  let items: CheckoutItem[];
  let variantMap: Record<string, string>;
  try {
    const body = await request.json();
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 40) {
      return NextResponse.json({ error: "The bag is empty or contains too many different items." }, { status: 400 });
    }
    items = body.items;
    variantMap = JSON.parse(variantMapValue) as Record<string, string>;
  } catch {
    return NextResponse.json({ error: "The checkout request could not be read." }, { status: 400 });
  }

  const lines = [];
  for (const item of items) {
    if (typeof item.productId !== "string" || typeof item.size !== "string" || typeof item.color !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) {
      return NextResponse.json({ error: "A product, size, or quantity in the bag is invalid." }, { status: 400 });
    }
    const variantId = variantMap[`${item.productId}:${item.size}:${item.color}`];
    if (typeof variantId !== "string" || !variantId.startsWith("gid://shopify/ProductVariant/")) {
      return NextResponse.json({ error: `The Shopify size variant for ${item.productId} is not set up yet.` }, { status: 400 });
    }
    lines.push({ merchandiseId: variantId, quantity: item.quantity });
  }

  try {
    const response = await fetch(`https://${domain}/api/2026-10/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query: CART_CREATE, variables: { lines } }),
      cache: "no-store",
    });
    if (!response.ok) {
      return NextResponse.json({ error: "Shopify could not start checkout. Check the store setup and try again." }, { status: 502 });
    }

    const payload = await response.json();
    const result = payload.data?.cartCreate;
    const checkoutUrl = result?.cart?.checkoutUrl;
    if (payload.errors?.length || result?.userErrors?.length || typeof checkoutUrl !== "string") {
      return NextResponse.json({ error: "Shopify could not start checkout. Check the product variants and try again." }, { status: 502 });
    }

    return NextResponse.json({ checkoutUrl });
  } catch {
    return NextResponse.json({ error: "Shopify could not be reached. Please try again later." }, { status: 502 });
  }
}
