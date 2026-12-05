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

/**
 * Total review count shown in the rating lines ("Rated 4.8 from 1,293 Reviews"),
 * set by the merchant while their existing reviews are still being uploaded.
 * The page shows whichever is larger: this number or the uploaded entries.
 * Set to null to count only the uploaded entries.
 */
export const REVIEW_COUNT_TOTAL: number | null = 1293;

/**
 * Delivery window in days after the order (confirmed by the merchant: 5–8 days).
 * Shipping is not free: the rate is charged at checkout from Shopify's shipping settings.
 */
export const DELIVERY_DAYS_MIN = 5;
export const DELIVERY_DAYS_MAX = 8;
/** "5–8" */
export const DELIVERY_RANGE = `${DELIVERY_DAYS_MIN}–${DELIVERY_DAYS_MAX}`;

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
  { size: "XS", us: "0", bust: [32, 34], waist: [25, 27], hip: [35, 37], weight: [105, 121], orderAs: "XS" },
  { size: "S", us: "2–4", bust: [35, 37], waist: [28, 30], hip: [38, 40], weight: [122, 143], orderAs: "S" },
  { size: "M", us: "6–8", bust: [38, 40], waist: [31, 33], hip: [41, 43], weight: [144, 170], orderAs: "M" },
  { size: "L", us: "10–12", bust: [41, 43], waist: [34, 36], hip: [44, 46], weight: [171, 199], orderAs: "L" },
  { size: "XL", us: "14–16", bust: [44, 46], waist: [37, 39], hip: [47, 49], weight: [194, 242], orderAs: "XL" },
  { size: "2XL", us: "18–20", bust: [47, 49], waist: [40, 42], hip: [50, 52], weight: [243, 286], orderAs: "2XL" },
  { size: "3XL", us: "22–24", bust: [50, 52], waist: [43, 45], hip: [53, 55], weight: [287, 330], orderAs: "3XL" },
];

/** Checkout line note showing the chart size picked when the variant covers two ("Size: XL" on "XL/XXL"). */
export const SIZE_ATTRIBUTE = "Size";

/** Fitting advice printed under the chart. */
export const SIZE_ADVICE = [
  "This size chart shows your body measurements, not the shapewear dimensions.",
  "If you prefer extra comfort for everyday wear, we recommend selecting one size up.",
];

/** Chart sizes that can be ordered (have a matching variant), and those that can't yet. */
export const ORDERABLE_SIZES = SIZE_CHART.filter((row) => row.orderAs);
export const UNAVAILABLE_SIZES = SIZE_CHART.filter((row) => !row.orderAs);

/** "M–3XL" style range of the orderable chart sizes. */
export function orderableSizeRange() {
  const first = ORDERABLE_SIZES[0]?.size;
  const last = ORDERABLE_SIZES[ORDERABLE_SIZES.length - 1]?.size;
  return first && last && first !== last ? `${first} to ${last}` : first ?? "";
}

/** Inches → whole centimetres; lbs → whole kilograms. */
export const toCm = (inches: number) => Math.round(inches * 2.54);
export const toKg = (lbs: number) => Math.round(lbs * 0.4536);

/**
 * Home page photos already on the Shopify CDN, in page order. Each slot uses the
 * matching custom.home_* product metafield when it is set, otherwise these.
 */
const CDN = "https://cdn.shopify.com/s/files/1/0967/0993/5399/files";
export const HOME_DEFAULT_IMAGES = {
  hero: {
    url: `${CDN}/1._Three_Women_in_Seamless_Shapewear.webp?v=1796131419`,
    altText: "Three women in the Sculpt Bodysuit in Cocoa, Nude and Black",
    width: 1200,
    height: 1311,
  },
  benefits: [
    {
      url: `${CDN}/2._Chocolate_Ribbed_Activewear_Close-Up.webp?v=1796131419`,
      altText: "Close-up of the built-in cups and wide straps in Cocoa",
      width: 1254,
      height: 1254,
    },
    {
      url: `${CDN}/3._Curvy_Chocolate_Brown_Shapewear_Portrait.webp?v=1796131418`,
      altText: "Side view of the Cocoa bodysuit smoothing waist and hips",
      width: 1254,
      height: 1254,
    },
    {
      url: `${CDN}/4._Elegant_Black_Midi_Dress_Portrait.webp?v=1796131418`,
      altText: "Woman in a fitted black midi dress",
      width: 1086,
      height: 1448,
    },
  ],
  looks: [
    {
      url: `${CDN}/5._Neutral_Linen_Layers_and_Brown_Shorts.webp?v=1796131419`,
      altText: "Linen dress lifted to show the Cocoa bodysuit legs",
      width: 1254,
      height: 1254,
    },
    {
      url: `${CDN}/Curly-Haired_Woman_in_White_Tee_and_Jeans.webp?v=1796131924`,
      altText: "Woman in jeans and a tucked white tee over the bodysuit",
      width: 1086,
      height: 1448,
    },
    {
      url: `${CDN}/Champagne_Satin_Back_View.webp?v=1796131925`,
      altText: "Back view of a champagne satin slip dress worn over the bodysuit",
      width: 1086,
      height: 1448,
    },
    {
      url: `${CDN}/Confident_Office_Chic_Stride.webp?v=1796131924`,
      altText: "Woman in fitted office wear walking, with a smooth silhouette",
      width: 1086,
      height: 1448,
    },
  ],
} as const;
