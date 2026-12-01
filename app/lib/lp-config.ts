/**
 * Landing-page settings that are not Shopify data.
 * Prices, compare-at prices, variants and images always come from Shopify.
 */

/** Brand details used across the page, footer, policies and contact page. Rebrand here. */
export const BRAND = {
  name: "Bustful",
  email: "support@bustful.co",
  hours: "Monday to Friday, 9 AM to 5 PM EST",
  /** Short line under the logo in the home page footer. */
  tagline: "Seamless shapewear with the bra built in.",
  /** The home page of this storefront (bustful.co). "Home" links and logos go here. */
  homeUrl: "/",
  /** "Track my order" link. Points to the contact page until there is a real tracking page. */
  trackOrderUrl: "/contact",
  logo: { src: "/brand/bustful-logo.png", width: 228, height: 64 },
} as const;

/** Product whose landing page replaces the homepage and its product page. */
export const LP_PRODUCT_HANDLE = "sculpt-bodysuit";

/**
 * While true, the homepage (/) redirects to the landing page. False now that the
 * store has its own home page (app/routes/home.tsx).
 */
export const HOME_IS_LANDING_PAGE: boolean = false;

/** The landing page path, e.g. "/lp/sculpt-bodysuit". */
export const LP_PATH = `/lp/${LP_PRODUCT_HANDLE}`;

/** Temporary (302) redirect to the landing page, keeping ad parameters (utm_*, fbclid, gclid). */
export function redirectToLandingPage(request: Request) {
  const { search } = new URL(request.url);
  return new Response(null, {
    status: 302,
    headers: { Location: `/lp/${LP_PRODUCT_HANDLE}${search}` },
  });
}

/**
 * Cyber Week sale end: Wed Dec 2, 2026, 11:59:59 pm EST. After it the page drops
 * every sale word and timer by itself. Prices still come from Shopify, so end or
 * change the automatic discounts and compare-at prices in admin at the same time.
 */
export const SALE_END = Date.parse("2026-12-02T23:59:59-05:00");
export const SALE_NAME = "Cyber Week";

/**
 * Metaobject type of the customer reviews (Settings → Metafields and metaobjects →
 * Reviews, "Type: reviews"). Fields read: name, rating, review, photo, verified,
 * and optional title and date. Entries must be Active, with Storefronts access on.
 */
export const REVIEW_METAOBJECT_TYPE = "reviews";

/** "Order now and it arrives by …" = today + this many days (confirmed by the merchant). */
export const DELIVERY_DAYS = 4;

export type BundleTier = {
  quantity: number;
  /** "2 bodysuits" */
  name: string;
  /** Plum tag next to the name, e.g. "Most popular". */
  tag?: string;
  /**
   * Money off each bodysuit, in the store currency. DISPLAY ONLY: Shopify charges it
   * through automatic discounts that must match exactly:
   *   Discounts → Create discount → Amount off products → Automatic discount,
   *   applies to the Sculpt Bodysuit, "Amount off each item":
   *     • minimum quantity of items 2 → $5.00 off each
   *     • minimum quantity of items 3 → $10.00 off each
   * Change one, change the other.
   */
  discountPerUnit: number;
};

export const BUNDLE_TIERS: BundleTier[] = [
  { quantity: 1, name: "1 bodysuit", discountPerUnit: 0 },
  { quantity: 2, name: "2 bodysuits", tag: "Most popular", discountPerUnit: 5 },
  { quantity: 3, name: "3 bodysuits", tag: "Best value", discountPerUnit: 10 },
];

/** Tier selected when the page loads. */
export const DEFAULT_BUNDLE_QUANTITY = 2;

/**
 * Shade look, matched to the product's colour option values by name. Swatch colours
 * set on the option in Shopify win over `hex`. `stage` tints the gallery background.
 */
export type ShadeStyle = { hex: string; stage: string; description: string };

export const SHADE_STYLES: Record<string, ShadeStyle> = {
  cocoa: {
    hex: "#5B3B31",
    stage: "#F1E0DC",
    description: "For deeper skin tones, and under brown, black or dark prints.",
  },
  black: {
    hex: "#1B1B1B",
    stage: "#EDE5E6",
    description: "Under black and dark clothes, whatever your skin tone.",
  },
  nude: {
    hex: "#E3C29E",
    stage: "#F8EBE3",
    description: "For lighter skin tones, and the one to wear under white.",
  },
};

export const DEFAULT_SHADE_STYLE: ShadeStyle = { hex: "#D9C7C2", stage: "#F1E2DF", description: "" };

/** Body measurements in centimetres, from the supplier chart. Sizes must match the product's size option. */
export const SIZE_CHART: Array<{ size: string; bust: [number, number]; waist: [number, number]; hip: [number, number] }> = [
  { size: "M/L", bust: [89, 100], waist: [71, 80], hip: [89, 102] },
  { size: "XL/XXL", bust: [101, 112], waist: [81, 90], hip: [103, 114] },
  { size: "3XL/4XL", bust: [113, 122], waist: [91, 102], hip: [115, 127] },
];
