import { monetizationConfig } from "@/config/monetization.config";

/** Direct Garden Tower Defense Units & Cheap Robux Partner Callout (U7BUY). */
export function AdBanner({ placement = "gtd_inline_banner" }: { placement?: string }) {
  const unitsUrl = (monetizationConfig.u7buyUnitsUrl || "").trim();
  const robuxUrl = (monetizationConfig.u7buyRobuxUrl || "").trim();
  if (!unitsUrl && !robuxUrl) return null;

  return (
    <aside
      aria-label="Garden Tower Defense Units & Discounted Robux Marketplace"
      className="my-8 rounded-2xl border border-[hsl(var(--theme))]/35 bg-[hsl(var(--card))] p-4 sm:p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <span className="inline-block rounded-full bg-[hsl(var(--theme))]/15 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[hsl(var(--theme))]">
            GTD Units Marketplace &amp; Cheap Robux · 4.9★ Trustpilot
          </span>
          <h3 className="text-base font-extrabold">
            Buy Exclusive &amp; Godly Garden Tower Defense Units or Discounted Robux Instantly
          </h3>
          <p className="text-xs text-[hsl(var(--muted))]">{monetizationConfig.disclosure}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {unitsUrl && (
            <a
              href={unitsUrl}
              target="_blank"
              rel="sponsored noopener"
              data-aff-partner="u7buy"
              data-aff-placement={placement}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[hsl(var(--theme))] px-4 py-2 text-xs font-extrabold text-white transition hover:brightness-105"
            >
              <span>Buy GTD Units &amp; Items (U7BUY)</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {robuxUrl && (
            <a
              href={robuxUrl}
              target="_blank"
              rel="sponsored noopener"
              data-aff-partner="u7buy"
              data-aff-placement={`${placement}_robux`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--bg))] px-3.5 py-2 text-xs font-bold transition hover:border-[hsl(var(--theme))]"
            >
              <span>Cheap Robux</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
