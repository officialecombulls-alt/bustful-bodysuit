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

/**
 * Body measurements in inches and weight in lbs, from the supplier chart
 * ("Choose The Right Size"). These are body measurements, not garment sizes.
 * `orderAs` is the product's Shopify size option that covers the row (it must
 * match the size option exactly); null when no variant exists for it yet.
 */
export type SizeRow = {
  size: string;
  us: string;
  bust: [number, number];
  waist: [number, number];
  hip: [number, number];
  weight: [number, number];
  orderAs: string | null;
};

export const SIZE_CHART: SizeRow[] = [
  { size: "XS", us: "0", bust: [32, 34], waist: [25, 27], hip: [35, 37], weight: [105, 121], orderAs: null },
  { size: "S", us: "2–4", bust: [35, 37], waist: [28, 30], hip: [38, 40], weight: [122, 143], orderAs: null },
  { size: "M", us: "6–8", bust: [38, 40], waist: [31, 33], hip: [41, 43], weight: [144, 170], orderAs: "M/L" },
  { size: "L", us: "10–12", bust: [41, 43], waist: [34, 36], hip: [44, 46], weight: [171, 199], orderAs: "M/L" },
  { size: "XL", us: "14–16", bust: [44, 46], waist: [37, 39], hip: [47, 49], weight: [194, 242], orderAs: "XL/XXL" },
  { size: "2XL", us: "18–20", bust: [47, 49], waist: [40, 42], hip: [50, 52], weight: [243, 286], orderAs: "XL/XXL" },
  { size: "3XL", us: "22–24", bust: [50, 52], waist: [43, 45], hip: [53, 55], weight: [287, 330], orderAs: "3XL/4XL" },
];

/** Fitting advice printed under the chart. */
export const SIZE_ADVICE = [
  "This size chart shows your body measurements, not the shapewear dimensions.",
  "If you prefer extra comfort for everyday wear, we recommend selecting one size up.",
];

/** The sizes you can order, each with the combined measurement ranges of its chart rows. */
export function orderSizes() {
  const groups = new Map<string, { size: string; waist: [number, number]; hip: [number, number]; chartSizes: string[] }>();
  for (const row of SIZE_CHART) {
    if (!row.orderAs) continue;
    const group = groups.get(row.orderAs);
    if (!group) {
      groups.set(row.orderAs, { size: row.orderAs, waist: [...row.waist], hip: [...row.hip], chartSizes: [row.size] });
    } else {
      group.waist = [Math.min(group.waist[0], row.waist[0]), Math.max(group.waist[1], row.waist[1])];
      group.hip = [Math.min(group.hip[0], row.hip[0]), Math.max(group.hip[1], row.hip[1])];
      group.chartSizes.push(row.size);
    }
  }
  return [...groups.values()];
}

/** Inches → whole centimetres; lbs → whole kilograms. */
export const toCm = (inches: number) => Math.round(inches * 2.54);
export const toKg = (lbs: number) => Math.round(lbs * 0.4536);
