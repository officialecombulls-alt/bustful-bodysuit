import { HOME_IS_LANDING_PAGE, redirectToLandingPage } from "~/lib/lp-config";

/** The storefront has one product: the homepage sends visitors to its landing page. */
export function loader({ request }: { request: Request }) {
  if (HOME_IS_LANDING_PAGE) throw redirectToLandingPage(request);
  throw new Response("Not Found", { status: 404 });
}

export default function Home() {
  return null;
}
