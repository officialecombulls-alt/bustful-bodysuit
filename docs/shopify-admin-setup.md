# Shopify admin setup for the Sculpt Bodysuit page

Every key, amount and name below is copied from the code. Change one here and it has to change in the code too.

Things that update by themselves once you save them in Shopify: product photos, prices, compare-at prices, shades, sizes, section photos, reviews and policies. Things that need a code change: page copy, layout, the size chart, the sale end time and the bundle discount amounts.

## 1. The product

**Products → Sculpt Bodysuit**

- **Handle** (Search engine listing → URL handle): `sculpt-bodysuit`. If yours is different, tell me and I'll change `LP_PRODUCT_HANDLE`.
- **Options**
  - First option named **Shade** (or **Color**), with values **Cocoa**, **Black**, **Nude**. These names pick the swatch colour, the gallery tint and the shade descriptions.
  - Second option named **Size**, with values **M/L**, **XL/XXL**, **3XL/4XL**. They must match the size chart.
- **Variant images:** give every variant the photo of its shade. Picking a shade on the page jumps to that photo, and the shade finder shows it.
- **Media order:** the first image is the first thing people see. The page shows up to 20 images.
- **Price:** **$34.95** on every variant. **Compare-at price:** optional. Without one, the page measures savings against $34.95 (bundles only, "up to 29% off"). With one, it shows the struck-through "was" price and measures savings against it.
- **Shipping:** tick **This is a physical product** and enter the packed weight. Without it, checkout asks only for a billing address and charges no shipping.
- **Sales channels:** the product must be available on the **Hydrogen** storefront.

## 2. Bundle discounts

**Discounts → Create discount → Amount off products → Method: Automatic discount.** Create two:

| Title | Value | Applies to | Minimum purchase requirements |
|---|---|---|---|
| Buy 2 bodysuits | **$5.00** off, **Amount off each item** (not "once per order") | Specific products: Sculpt Bodysuit | Minimum quantity of items: **2** |
| Buy 3 bodysuits | **$10.00** off, **Amount off each item** | Specific products: Sculpt Bodysuit | Minimum quantity of items: **3** |

- **Combinations:** leave both unticked, so the two discounts can't stack. Shopify then applies the better one.
- **Check the totals at checkout:** 1 bodysuit = $34.95, 2 = $59.90, 3 = $74.85 (checked with test carts on 2026-11-30). Mixed shades and sizes count together, because the discount applies to the product.

## 3. Section photos (metafields)

**Settings → Metafields and metaobjects → Products → Add definition.** Create one definition per row:

| Name | Namespace and key (edit it to exactly this) | Type | Storefront access |
|---|---|---|---|
| LP Bento images | `custom.lp_bento_images` | File → **List of files** | **On** |
| LP Before image | `custom.lp_before_image` | File → **One file** | **On** |
| LP After image | `custom.lp_after_image` | File → **One file** | **On** |
| LP Compression image | `custom.lp_compression_image` | File → **One file** | **On** |
| Home hero image | `custom.home_hero_image` | File → **One file** | **On** |
| Home benefit images | `custom.home_benefit_images` | File → **List of files** | **On** |
| Home look images | `custom.home_look_images` | File → **List of files** | **On** |
| Home closing image | `custom.home_closing_image` | File → **One file** | **On** |

Shopify fills in the key from the name, so edit it to match the table exactly.

Then open the product, scroll down to **Metafields**, and upload the photos.

**LP Bento images**: four photos, in this order:

1. "Smooths without squeezing": waist-up side profile, one smooth line from bust to hip. Portrait, at least 1200 × 1500.
2. "Your bra is built in": close crop of the cups and wide straps. Wide, at least 1600 × 700.
3. "No thigh chafe": mid-stride in a short dress, legs ending at mid-thigh. Square, at least 1000 × 1000.
4. "Invisible under tight fits": back view in a tight dress, with no seams or lines showing. Square, at least 1000 × 1000.

**LP Before image / LP After image:** the same person, dress, pose, camera position and light, without and then with the bodysuit. At least 1600 × 1200, with the subject centred, because phones crop the sides to a square. The "Same dress. Same light." section stays hidden until both photos are uploaded.

**LP Compression image:** a cut-out product shot of the bodysuit (no model, no text) on a plain light background, portrait, at least 900 × 1100, subject centred with room on both sides for the four callout labels. Until it's uploaded, the "Compression, crafted for you" section shows the image prompt in a dashed box.

**Home page photos** (all on the Sculpt Bodysuit product, like the ones above):

- **Home hero image:** the big portrait at the top of bustful.co. 4:5 portrait, at least 1200 × 1500. Keep the bottom-left corner calm, because the product card sits there.
- **Home benefit images:** three square photos (at least 900 × 900), in this order: 1. the built-in cups and straps, 2. side profile of waist and hip, 3. the legs ending flat at mid-thigh.
- **Home look images:** four 3:4 portraits (at least 900 × 1200), in this order: 1. bodycon dress, 2. jeans and a tucked tee, 3. slip dress, 4. workwear.
- **Home closing image:** three folded bodysuits (Cocoa, Black, Nude) side by side, landscape, at least 1200 × 900.

The "Shop by shade" cards use each shade's **variant image**, and the three customer photos in "What customers say" are the photos attached to your Reviews entries, so neither needs a metafield.

Keep subjects centred. Big PNGs are fine; the Shopify CDN serves small versions.

## 4. Reviews (only real ones)

**Settings → Metafields and metaobjects → Metaobjects → Add definition.** Name it "Reviews", with type `reviews` (already created):

| Field | Key | Type | Required |
|---|---|---|---|
| Name | `name` | Single line text | Yes |
| Rating | `rating` | Rating (1–5) | Yes |
| Review | `review` | Multi-line text | Yes |
| Title | `title` | Single line text | No |
| Photo | `photo` | File, One, Images | No |
| Verified | `verified` | True or false | No |
| Location | `location` | Single line text | No |
| Date | `date` | Date | No |

- **Options:** turn on **Storefronts access** and **Active-draft status**.
- **Adding reviews:** add each one under **Content → Metaobjects → Review** and set it to **Active**.
- **When the section appears:** the reviews section and the star rating under the title stay hidden until at least one active review exists.

## 5. Shipping and Markets

- **Settings → Shipping and delivery:** for every zone you ship to, add the shipping rate you charge. The page does not promise free shipping: it says the cost is shown at checkout, and promises arrival **5–8 days** after the order (`DELIVERY_DAYS_MIN` / `DELIVERY_DAYS_MAX` in `app/lib/lp-config.ts`). Name the rate so it matches, for example "Tracked shipping (5–8 days)", and put the same in the Shipping policy.
- **Settings → Markets:** every country you ship to must be in an active market, or it can't check out.

## 6. Store basics

- **Online Store → Preferences → Password protection:** off.
- **Settings → Payments:** an active payment provider.
- **Settings → Policies:** save text for **Refund**, **Shipping**, **Privacy** and **Terms of service**. Footer links to an unsaved policy show "Page not found".

## 7. Domains (bustful.co)

The Hydrogen storefront serves the whole site: the home page at `bustful.co/` and the bodysuit page at `bustful.co/lp/sculpt-bodysuit`. Checkout stays on Shopify, so it needs its own subdomain.

1. **Add a checkout subdomain.** At your domain provider, add a **CNAME** record: name `checkout`, value `shops.myshopify.com`. Then in **Settings → Domains → Connect existing domain**, enter `checkout.bustful.co`.
2. **Make it the Online Store's primary domain.** In **Settings → Domains**, open `checkout.bustful.co` and choose **Set as primary**. Checkout then runs on `checkout.bustful.co`.
3. **Give bustful.co to Hydrogen.** Go to **Sales channels → Hydrogen → (your storefront) → Storefront settings → Domains**. Add `bustful.co` and `www.bustful.co` and assign both to **Production**. Shopify shows any DNS records it needs; add those at your domain provider too.
4. **Wait, then check.** DNS can take up to an hour. `https://bustful.co` should then show the new home page, and **Shop the bodysuit** should open the product page.

**Before you switch,** remember that the theme stops being served on bustful.co after step 3. The old `bustful.co/products/sculpt-bodysuit` address redirects to the new product page. Other theme pages (collections, other products, blog, `/pages/...`) will show "Page not found", so tell me if any of those still need to work.

## 8. When the sale ends (Wed Dec 2, 11:59 pm EST)

- **On the page:** the "Cyber Week" wording and timers disappear by themselves.
- **In Shopify, at the same time:** end or change the two automatic discounts and the compare-at price, or the page and checkout will disagree.
