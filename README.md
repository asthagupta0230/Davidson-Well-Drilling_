# Davidson Well Drilling — website redesign

A client-ready marketing site for Davidson Well Drilling, Inc. of Turnerville, Georgia: a family-owned well drilling
company serving Northeast Georgia and Western South Carolina since 1973.

The design is built around plain-language guidance rather than a services catalogue: a customer enters through their
situation, lands on a service page that explains the scope and what to expect, and can call or request an estimate from
any page.

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production bundle in dist/
npm run preview  # preview the build
```

Requires Node 20.19+ or 22.12+.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, trust markers, service finder, service overview, hydro-fracturing and geothermal features, process, story, gallery, service area, FAQs, closing CTA |
| `/services` | Services organised by customer situation, with links to detail pages |
| `/services/water-wells` | Residential wells and systems, what to prepare, well diagram |
| `/services/commercial` | Commercial wells and systems for businesses, farms and larger properties |
| `/services/pumps` | Pump sales and service, symptoms, what to have ready |
| `/services/hydro-fracturing` | Low-yield wells: suitability, three-step approach, what a website cannot decide |
| `/services/geothermal` | Vertical ground-loop scope, coordination with the HVAC contractor, ground-loop diagram |
| `/services/site-work` | Trenching and excavation, site-specific questions |
| `/services/well-abandonment` | Closing a well that is no longer in use, requirements and process |
| `/products` | Submersible pumps and equipment currently sold/serviced (confirmed by phone) |
| `/about` | Verified company story, values, timeline, local contact details |
| `/faqs` | Questions grouped by wells, pumps, hydro-fracturing, geothermal, estimates |
| `/contact` | Estimate form plus phone, email, office address and directions |
| `/privacy` | What the form does, what the site does not do, how to ask questions |

## Design system

- **Type:** Fraunces (editorial serif) for display, Inter for body, labels and navigation.
- **Palette:** primary blue `#0095D9` (`brand`) for accents, icons and diagrams; accent blue `#00A8EC`
  (`brand-bright`) for CTAs, always paired with dark gray text; white `#FFFFFF` (`paper`) for page and card
  backgrounds; dark gray `#333333` (`ink`) for headings, body copy and dark panels; slate gray `#808080` (`slate`)
  for secondary detail and controls; light gray `#A6A6A6` (`line`) for borders and dividers. All six values live in
  the `@theme` block of `src/styles.css`; no other brand colour is used anywhere in the UI.
- **Contrast:** small text is dark gray (never light or slate gray); the accent-blue CTA uses dark gray text
  (4.7:1) and a primary-blue edge, and form controls use slate borders for a 3:1+ boundary.
- **Texture:** custom contour and strata SVG artwork, and two hand-built diagrams (well cross-section, vertical ground
  loop) rather than generic construction stock.
- **Motion:** a single short reveal on scroll, disabled under `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks and heading order, skip link, keyboard-operable services menu and mobile dialog
  with focus trap and Escape, native `<details>` FAQs, visible focus rings, large touch targets, and descriptive alt text.

## Content accuracy

This build deliberately contains no prices, guarantees, response times, success rates, testimonials, customer names,
project results, tax-credit amounts, or licensing/certification claims. Water testing, treatment and maintenance are not
presented as services. Hydro-fracturing is framed as an option to evaluate, and geothermal is limited to the published
vertical ground loop scope with the HVAC contractor's responsibilities stated separately.

## Confirm with Davidson before publishing

1. **Contact details:** phone `(706) 754-6033`, toll-free `(800) 204-1483`, email `info@davidsonwelldrillinginc.com`,
   street `3454 Old Historic 441, Turnerville, GA 30580`, mailing `PO Box 28`, and whether these are current.
2. **Service area:** the region statement, and whether any towns, counties or coverage boundaries should be added.
3. **Since 1973** and the family-owned description.
4. **Services and scope:** residential/commercial wells, pump sales and service, hydro-fracturing, geothermal vertical
   loops, trenching, excavating, well abandonment — including what is and is not included.
5. **Franklin Electric:** confirm current product line and written permission to reference the brand. No Franklin logo
   is used; the reference is plain text.
6. **Hydro-fracturing:** approve every technical statement, water-use/additive wording, and the no-success-rate policy.
7. **Geothermal:** confirm the division of responsibility with the HVAC contractor, loop design ownership, and that no
   savings or incentive figures should be added.
8. **Credentials:** licensing, insurance, certifications, permits, and business hours are intentionally absent — supply
   approved wording if they should appear.
9. **Testimonials and team:** add only approved, attributable quotes and approved team names/photos. None are invented
   here.
10. **Photography:** the four images in `public/images/` are illustrative and labelled as such. Replace them with
    Davidson's own team, equipment and project photography, with accurate captions and alt text.
11. **Privacy notice:** review `/privacy` against how Davidson actually handles inquiries.
12. **Form handling:** the estimate form opens the visitor's email app (`mailto:`). It does not submit to a server. If
    requests should arrive directly, connect an approved form service and update the privacy note.

## Notes for production

- Routes use the History API. A static host must rewrite unknown paths to `index.html` (SPA fallback). Vite dev and
  preview already do this.
- Page titles and meta descriptions update per route in the browser. For maximum search visibility, serve per-route
  HTML through a prerender step or an SSR host; a plain static SPA will initially serve the homepage metadata.
- Replace the illustrative `og:`/social metadata if link previews are needed; none is configured.
- `npm run build` output is git-ignored.
