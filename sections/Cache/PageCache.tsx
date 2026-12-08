import { PAGE_CACHE_ALLOWED_KEY } from "@deco/deco/blocks";
import type { AppContext } from "../../apps/site.ts";

// deco only sends `Cache-Control: public` for a page when something opts it
// in. Commerce platform apps (e.g. VTEX) do it from their middleware; this
// site has no platform app, so its pages got no Cache-Control at all and
// neither the CDN nor the Worker page cache kept them. No page here varies by
// visitor (no login, no cart), so every page opts in. A loader that can't be
// cached (no `cache` export) still vetoes the page with `no-store`.
export function loader(_props: unknown, _req: Request, ctx: AppContext) {
  ctx.bag.set(PAGE_CACHE_ALLOWED_KEY, true);
  return {};
}

/**
 * @title Page Cache
 * @description Lets the CDN cache pages for 90 seconds. Keep it in the global sections, outside Lazy: it must render with the page to take effect.
 */
export default function PageCache() {
  return null;
}
