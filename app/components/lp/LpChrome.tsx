import { type ReactNode, useEffect, useRef, useState } from "react";

import { BRAND, SALE_NAME } from "~/lib/lp-config";

import { SaleContext, useDeliveryDate, useSaleActive } from "./Countdown";

/** One-line offer bar. Sale wording disappears by itself at SALE_END. */
export function Announcement({ maxSavePercent }: { maxSavePercent: number | null }) {
  const saleActive = useSaleActive();
  return (
    <div className="announce" role="region" aria-label="Offer">
      {saleActive && maxSavePercent ? (
        <>
          <strong>{SALE_NAME}:</strong> up to {maxSavePercent}% off bundles
          <span className="hide-sm">. Free shipping worldwide</span>.
        </>
      ) : (
        <>Free shipping worldwide, with tracking by email.</>
      )}
    </div>
  );
}

/**
 * `home` prefixes in-page anchors when the header is rendered off the landing page
 * (policies, contact), e.g. "/lp/sculpt-bodysuit".
 */
export function Header({ home = "" }: { home?: string }) {
  return (
    <header className="header">
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <a href={BRAND.homeUrl}>Home</a>
          <a href={`${home}#buy`}>Shop now</a>
          <a href={BRAND.trackOrderUrl}>Track my order</a>
        </nav>
        <a className="logo" href={BRAND.homeUrl} aria-label={`${BRAND.name} home`}>
          <img src={BRAND.logo.src} alt={BRAND.name} width={114} height={30} />
        </a>
      </div>
    </header>
  );
}

export function Footer({ home = "" }: { home?: string }) {
  return (
    <footer className="footer">
      <div className="wrap grid">
        <div className="footer-brand">
          <img src={BRAND.logo.src} alt={BRAND.name} width={122} height={32} loading="lazy" />
          <p>
            Get in touch: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
          <p>{BRAND.hours}</p>
        </div>
        <nav aria-label="Footer">
          <a href={BRAND.homeUrl}>Home</a>
          <a href={`${home}#buy`}>Shop now</a>
          <a href={BRAND.trackOrderUrl}>Track my order</a>
          <a href="/contact">Contact us</a>
          <a href="/policies/shipping-policy">Shipping</a>
          <a href="/policies/refund-policy">Refunds &amp; returns</a>
          <a href="/policies/privacy-policy">Privacy policy</a>
          <a href="/policies/terms-of-service">Terms of service</a>
        </nav>
        <p className="legal">
          © {new Date().getFullYear()} {BRAND.name}
        </p>
      </div>
    </footer>
  );
}

/**
 * Mobile sticky bar: shows once the element with `watchId` (the buy button) has
 * scrolled off the top of the screen. Hidden from assistive tech while off screen.
 */
export function StickyBar({ label, watchId }: { label: string; watchId: string }) {
  const [shown, setShown] = useState(false);
  const deliveryDate = useDeliveryDate();
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    <div className={`sticky${shown ? " is-shown" : ""}`} aria-hidden={!shown}>
      <div className="sticky-text">
        <strong>{label}</strong>
        <span className="small muted">Arrives by {deliveryDate ?? "…"}</span>
      </div>
      <a ref={linkRef} className="btn" href="#buy" tabIndex={shown ? 0 : -1}>
        Choose your bundle
      </a>
    </div>
  );
}

/** Shell for text pages (policies, contact) with the landing page's header and footer. */
export function LpPage({
  title,
  home,
  saleActive,
  children,
}: {
  title: string;
  home: string;
  saleActive: boolean;
  children: ReactNode;
}) {
  return (
    <SaleContext.Provider value={saleActive}>
      <div className="lp">
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <Header home={home} />
        <main id="main-content" tabIndex={-1}>
          <article className="page">
            <div className="wrap">
              <a className="page-back" href={home}>
                ← Back to shop
              </a>
              <h1 className="display">{title}</h1>
              {children}
            </div>
          </article>
        </main>
        <Footer home={home} />
      </div>
    </SaleContext.Provider>
  );
}
