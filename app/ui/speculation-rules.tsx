// FIX AUD-057 (P3): Speculation Rules API for likely-next navigations.
// Renders an inline speculationrules script tag that the browser uses
// to prerender/prefetch the most likely next navigation targets.
//
// - "prerender" with eagerness="moderate": prerenders /qom and /online
//   when the user hovers over their links (Chrome 121+).
// - "prefetch" with eagerness="conservative": prefetches /contactus
//   when the user shows clear intent (mousedown, pointerdown).
//
// Browser support: Chrome 121+ (Prerender), Edge 121+, other browsers
// ignore the script tag silently. No JS payload cost.

export default function SpeculationRules() {
  const rules = {
    prerender: [
      {
        where: {
          href_matches: ['/qom', '/qom/teaching', '/online'],
        },
        eagerness: 'moderate',
      },
    ],
    prefetch: [
      {
        where: {
          href_matches: ['/contactus', '/blog'],
        },
        eagerness: 'conservative',
      },
    ],
  };

  return (
    <script
      type="speculationrules"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(rules) }}
    />
  );
}
