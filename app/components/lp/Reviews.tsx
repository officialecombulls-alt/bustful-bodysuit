import { shopifyImageUrl } from "~/lib/image";

import type { LpImage } from "./product";

export type Review = {
  id: string;
  name: string;
  rating: number;
  title: string | null;
  body: string;
  location: string | null;
  date: string | null;
  photo: LpImage | null;
  verified: boolean;
};

export function reviewSummary(reviews: Review[]) {
  if (!reviews.length) return null;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return { average: Math.round(average * 10) / 10, count: reviews.length };
}

function formatDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/**
 * "What Our Customers Say": real reviews only, from "Review" metaobject entries in
 * Shopify admin. The whole section stays hidden until there is at least one.
 */
export function Reviews({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <section className="section reviews" aria-labelledby="h-reviews" style={{ paddingTop: 0 }}>
      <h2 id="h-reviews">What Our Customers Say</h2>
      <div className="review-rail" tabIndex={0} role="region" aria-label="Customer reviews, scroll sideways">
        {reviews.map((review) => {
          const stars = Math.round(review.rating);
          const date = formatDate(review.date);
          return (
            <article className="review" key={review.id} aria-label={`Review by ${review.name}`}>
              {review.photo ? (
                <div className="r-photo">
                  <img
                    src={shopifyImageUrl(review.photo.url, { width: 600, height: 600, crop: "center" })}
                    alt={review.photo.altText || `Photo from ${review.name}`}
                    width={300}
                    height={300}
                    loading="lazy"
                  />
                </div>
              ) : null}
              <div className="r-top">
                <span className="r-name">
                  {review.name}
                  {review.location ? <span className="r-loc"> · {review.location}</span> : null}
                </span>
                {date ? <span className="r-date">{date}</span> : null}
              </div>
              {review.verified ? (
                <span className="r-verified">
                  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#2F6FD6" />
                    <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Verified customer
                </span>
              ) : null}
              <span className="r-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={n <= stars ? "on" : undefined}>
                    ★
                  </span>
                ))}
              </span>
              {review.title ? <span className="r-title">{review.title}</span> : null}
              <p className="r-body">{review.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
