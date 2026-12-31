# SoundWave Rentals

Sound and lighting rental service for Dhaka, Bangladesh — an original fictional brand built as a complete static website (HTML/CSS/JS, GitHub Pages compatible).

## What is inside

- **Equipment catalogue** — 18 hire rigs (line array, PA speakers, subwoofers, analogue/digital mixers, wireless and vocal mic kits, DJ decks and controller, lighting console, LED pars, moving heads, laser rig, LED wall, truss, haze/low-fog, drum and keyboard backline) with search, category filters, sorting, grid/list views and favourites. Each rig has a detail page with specs, coverage, power, what is included, a date-availability check and multi-day pricing.
- **Packages** — 6 complete show bundles (holud, wedding, corporate, DJ night, concert, rooftop party).
- **Quote estimator** — guest count, venue, hours and extras produce a recommended rig with an itemised ৳ estimate that can be saved to the account or taken into booking.
- **Booking wizard** — four steps (rig → date/venue with availability logic → coordinator details with validation → review/confirm) issuing a booking ID, with 30% deposit via bKash, Nagad, card or cash.
- **Accessories shop** — 6 products, cart with quantities, promo codes (`WAVE10`, `SOUND500`), checkout with bKash/Nagad/card/cash-on-delivery validation.
- **Crew** — 8 engineer/designer profiles with search and specialty filters.
- **Gallery** — 12 show photos with category filters and a lightbox.
- **Coverage** — 20 Dhaka areas with an area checker and a waitlist form.
- **Blog** — 5 production guides with full article pages.
- **Account** — signup/login/forgot-password with salted-hash passwords kept only in the browser (localStorage, never sent anywhere), and a dashboard for bookings (reschedule/cancel/rate), orders, saved estimates, favourites and CSV export.
- Dark/light theme toggle, toast notifications, form validation throughout, phone-responsive layout. Deep-navy stage theme with electric cyan to magenta gradients and animated equalizer-bar motifs.

## Files

- 21 HTML pages (shells rendered by `app.js`), `style.css`, `app.js`
- `images/` — 34 photographs downloaded from Pexels under the Pexels License; see `images/SOURCES.md` for file-by-file sources.

All account, booking, order and estimate data stays in the visitor's browser via localStorage.
