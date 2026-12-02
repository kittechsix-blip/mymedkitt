// myMedKitt — Search landing (pure, no DOM, no imports).
//
// When Home search lands the clinician on a consult card (app.ts hands renderConsultFlow a
// jumpToNodeId; ordinary step-by-step navigation never does), the card's collapsed "More Details"
// section opens by itself and the card is placed so its title sits just under the sticky header.
// The answer is then readable with zero taps. Nothing is stored: a section the clinician closes
// afterwards stays closed, and the next card reached any other way opens as it always did.
//
// Which sections open: ONLY the card's own "More Details" accordion (details.card-accordion, the
// full body + pearls under the one-line summary). Everything else stays as it was: the When to Use /
// Clinical Pearls / Evidence tabs, the drug-card expandables, References, safety banners.

/** The one kind of section a search landing opens. */
export const LANDING_OPEN_SELECTOR = 'details.card-accordion';

/** Gap between the sticky header's bottom edge and the landed card's top edge. */
export const LANDING_GAP_PX = 8;

/**
 * The scrollTop that puts the card's top edge `gap` px under the header's bottom edge.
 * `cardTop` and `headerBottom` are viewport coordinates measured at the CURRENT scroll position
 * (after the section has opened). Never negative.
 */
export function landingScrollTop(
  mainScrollTop: number,
  cardTop: number,
  headerBottom: number,
  gap: number = LANDING_GAP_PX,
): number {
  return Math.max(0, mainScrollTop + (cardTop - headerBottom - gap));
}
