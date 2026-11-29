# Validation Report: Manasi's Midnight Universe

**Tested:** 29 Nov 2026 · **Browser:** Google Chrome (headless, automated with Playwright) · **Server:** local static HTTP server (same setup as Vercel static hosting)

## Viewports tested
| Viewport | Size | Result |
|---|---|---|
| Desktop | 1440 × 900 | ✅ Full journey passed |
| Mobile (touch) | 390 × 844 | ✅ Full journey passed |
| Tablet | 820 × 1180 | ✅ Passed |
| Small phone (touch) | 360 × 640 | ✅ Passed |
| Desktop + `prefers-reduced-motion` | 1280 × 800 | ✅ Passed (animations toned down) |

Horizontal overflow was measured at **0 px** on every viewport.

## End-to-end journey (automated, desktop + mobile)
| Step | Check | Result |
|---|---|---|
| Opening | Text animates in; *Enter Your Universe* opens the envelope, warps the stars and reveals the site | ✅ |
| Keyboard | Tab reaches *Enter Your Universe*; Enter starts the experience | ✅ |
| Landing | Name animates; nickname rotator cycles; tapping her name gives a sparkle burst and a toast | ✅ |
| Gallery | Polaroid opens the lightbox; → moves to the next memory; Esc closes and focus returns | ✅ |
| Personalities | All 4 cards flip, stat bars animate, "mode activated" toasts appear | ✅ (4/4) |
| Cat Kingdom | Tapping a cat gives a meow bubble and sound; announcements rotate; *Summon the Cats* runs the parade, falling cats, paw trail and proclamation; the counter updates | ✅ |
| Chaos | Generator shows quotes; meter climbs; max level triggers confetti and resets | ✅ |
| Always There | Headline reveals word by word; timeline line fills and stars light on scroll | ✅ |
| Letter | Envelope opens; letter appears paragraph by paragraph; *Fold the letter* restores it | ✅ |
| Finale | Music plays and pauses (both buttons stay in sync); all 5 candles blow out and trigger fireworks, confetti, balloons and the final message; *Light again* resets | ✅ |
| Secret | Typing `billi` summons the cats | ✅ |

## Technical checks
- **JavaScript errors:** 0 console errors and 0 uncaught exceptions on every run.
- **Network:** 0 failed requests and 0 HTTP 4xx/5xx responses. All asset paths are relative and verified.
- **External dependencies:** none. Fonts are bundled in `assets/fonts/`, and there are no CDNs, APIs or keys.
- **Music:** never autoplays. It starts only from a user click.
- **JS syntax:** `node --check` passes for all three scripts.
- **HTML:** checked with `html-validate`. The only remaining notes are stylistic (`<meta />` self-closing style), with no structural or accessibility errors.
- **Broken images:** there are none, and a wrong photo path in `config.js` shows a friendly "Photo not found" card instead of a broken icon.

## Issues found during testing (all fixed)
1. Wax seals were positioned in the corner instead of the centre (a CSS `inset` override).
2. The letter paper peeked through the closed envelope.
3. The "Light the candles again" button showed before the candles were blown (a `[hidden]` override).
4. The personality stat bars rendered too thick (inline element sizing).
5. The hidden toast's edge was visible at the top of the screen.
6. The scroll cue overlapped the hero button on shorter screens.
7. Arrow-key navigation in the lightbox could miss on touch devices. It now listens globally while the dialog is open.
8. A focus ring appeared around the headline after keyboard entry.

## Notes
- The photos are clearly labelled **placeholders** ("Memory 01: Your photo goes here"). Replace them via `js/config.js` (see README).
- Automated tests can't judge how the sound effects feel, so test them once on a real phone with the volume up.
