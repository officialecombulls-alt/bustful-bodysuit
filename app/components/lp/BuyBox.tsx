import { SALE_NAME } from "~/lib/lp-config";

import { CountdownText, useDeliveryDate, useSaleActive } from "./Countdown";
import { type BundleOffer, type ProductModel, findVariant, formatMoney } from "./product";

export type Pick = { shade: string | null; size: string };

export type RatingSummary = { average: number; count: number } | null;

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

type BuyBoxProps = {
  title: string;
  rating: RatingSummary;
  model: ProductModel;
  shade: string | null;
  onShade: (shade: string) => void;
  offers: BundleOffer[];
  selected: BundleOffer | undefined;
  onSelect: (quantity: number) => void;
  picks: Pick[];
  onPickShade: (index: number, shade: string) => void;
  onPickSize: (index: number, size: string) => void;
  invalidPick: number | null;
  error: string | null;
  onBuy: () => void;
  pending: boolean;
};

export function BuyBox(props: BuyBoxProps) {
  const { title, rating, model, shade, offers, selected, picks, invalidPick, error, pending } = props;
  const saleActive = useSaleActive();
  const deliveryDate = useDeliveryDate();
  const hasShades = model.shades.length > 0;
  const hasSizes = model.sizes.length > 0;

  return (
    <div className="buy">
      <div style={{ display: "grid", gap: 14 }}>
        {rating ? (
          <a
            className="rating"
            href="#h-reviews"
            aria-label={`Rated ${rating.average.toFixed(1)} out of 5 from ${rating.count} review${rating.count === 1 ? "" : "s"}`}
          >
            <span className="rating-stars" aria-hidden="true">
              ★★★★★<span style={{ width: `${(rating.average / 5) * 100}%` }}>★★★★★</span>
            </span>
            <span className="rating-text">
              <strong>{rating.average.toFixed(1)}</strong> out of 5 ({rating.count.toLocaleString("en-US")}{" "}
              review{rating.count === 1 ? "" : "s"})
            </span>
          </a>
        ) : null}
        <h1 className="display h-xl" id="pname">
          {title}
        </h1>
        <p className="lede">
          Smooths your waist, tummy and thighs under fitted clothes. Built-in cups mean no bra, and the light
          compression is comfortable enough to wear all day.
        </p>
      </div>

      {selected ? (
        <div className="price" aria-live="polite">
          <span className="price-now">
            {formatMoney(selected.each, selected.currencyCode)}
            {selected.quantity > 1 ? " each" : ""}
          </span>
          {selected.savePercent ? (
            <>
              <span className="price-was">
                <span className="sr-only">Regular price </span>
                {formatMoney(selected.regular, selected.currencyCode)}
              </span>
              <span className="price-save">
                You save {formatMoney(selected.regularTotal - selected.total, selected.currencyCode)}
              </span>
            </>
          ) : null}
        </div>
      ) : null}

      {saleActive ? (
        <div className="timer">
          <span>{SALE_NAME} price ends in</span>
          <span className="timer-digits">
            <CountdownText />
          </span>
        </div>
      ) : null}

      <ul className="checks">
        <li>
          <Check />
          <span>Seamless, so no lines under bodycon, knits or jeans</span>
        </li>
        <li>
          <Check />
          <span>Built-in cups and wide straps, no bra needed</span>
        </li>
        <li>
          <Check />
          <span>Mid-thigh legs that stop your thighs rubbing</span>
        </li>
      </ul>

      {hasShades ? (
        <fieldset>
          <legend>
            Shade: <span>{shade}</span>
          </legend>
          <div className="shades">
            {model.shades.map((option) => (
              <label className="shade" key={option.name}>
                <input
                  type="radio"
                  name="shade"
                  value={option.name}
                  checked={option.name === shade}
                  onChange={() => props.onShade(option.name)}
                />
                <span className="dot" style={{ background: option.hex }} />
                <span>{option.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend>
          Bundle <span>(mix shades and sizes)</span>
        </legend>
        <div className="tiers">
          {offers.map((offer) => {
            const on = offer.quantity === selected?.quantity;
            return (
              <div className={`tier-wrap${on ? " is-on" : ""}`} key={offer.quantity}>
                <label className="tier">
                  <input
                    type="radio"
                    name="tier"
                    value={offer.quantity}
                    checked={on}
                    onChange={() => props.onSelect(offer.quantity)}
                  />
                  <span className="radio" aria-hidden="true" />
                  <span style={{ display: "grid", gap: 2 }}>
                    <span className="tier-name">
                      {offer.name}
                      {offer.tag ? <span className="tier-tag">{offer.tag}</span> : null}
                    </span>
                    <span className="tier-sub">
                      {formatMoney(offer.each, offer.currencyCode)}
                      {offer.quantity > 1 ? " each" : ""}
                    </span>
                  </span>
                  <span className="tier-price">
                    <span className="tier-total">{formatMoney(offer.total, offer.currencyCode)}</span>
                    {offer.savePercent ? (
                      <span className="tier-was">
                        <span className="sr-only">Regular price </span>
                        {formatMoney(offer.regularTotal, offer.currencyCode)}
                      </span>
                    ) : null}
                  </span>
                </label>
                {on && (hasShades || hasSizes) ? (
                  <div className="picks">
                    {picks.slice(0, offer.quantity).map((pick, index) => (
                      <div className="pick" key={index}>
                        <span className="pick-label">Bodysuit {index + 1}</span>
                        {hasShades ? (
                          <fieldset className="mini-shades">
                            <legend className="sr-only">Shade for bodysuit {index + 1}</legend>
                            {model.shades.map((option) => (
                              <label className="mini" title={option.name} key={option.name}>
                                <input
                                  type="radio"
                                  name={`pick${index}`}
                                  value={option.name}
                                  aria-label={option.name}
                                  checked={pick.shade === option.name}
                                  onChange={() => props.onPickShade(index, option.name)}
                                />
                                <span style={{ background: option.hex }} />
                              </label>
                            ))}
                          </fieldset>
                        ) : (
                          <span />
                        )}
                        {hasSizes ? (
                          <>
                            <label className="sr-only" htmlFor={`size${index}`}>
                              Size for bodysuit {index + 1}
                            </label>
                            <select
                              className="size-select"
                              id={`size${index}`}
                              value={pick.size}
                              aria-invalid={invalidPick === index ? true : undefined}
                              onChange={(event) => props.onPickSize(index, event.target.value)}
                            >
                              <option value="">Select size</option>
                              {model.sizes.map((size) => {
                                const variant = findVariant(model, pick.shade, size);
                                const soldOut = !variant?.availableForSale;
                                return (
                                  <option key={size} value={size} disabled={soldOut}>
                                    {size}
                                    {soldOut ? " (sold out)" : ""}
                                  </option>
                                );
                              })}
                            </select>
                          </>
                        ) : null}
                      </div>
                    ))}
                    {hasSizes ? (
                      <a className="size-help" href="#size">
                        Not sure of your size? See the size guide
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </fieldset>

      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}

      <button className="btn btn--block" type="button" id="atc" onClick={props.onBuy} disabled={pending || !selected}>
        <span>{pending ? "Going to checkout…" : selected && selected.quantity > 1 ? `Buy ${selected.quantity} now` : "Buy now"}</span>
        <span>{selected ? formatMoney(selected.total, selected.currencyCode) : ""}</span>
      </button>

      <div className="delivery">
        <p>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 7h11v9H3z" />
            <path d="M14 10h4l3 3v3h-7" />
            <circle cx="7" cy="17.5" r="1.8" />
            <circle cx="17" cy="17.5" r="1.8" />
          </svg>
          <span>
            Order now and it arrives by <strong>{deliveryDate ?? "…"}</strong>
          </span>
        </p>
        <p>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
          </svg>
          <span>Free shipping worldwide, with tracking by email</span>
        </p>
        <p>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 3-6.2" />
            <path d="M4 4v4h4" />
          </svg>
          <span>Bundle discount applied at checkout, no code needed</span>
        </p>
      </div>
    </div>
  );
}
