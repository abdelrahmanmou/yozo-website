# Motion extraction — Omnisend, 1:1

Live page: /animations/ · Source values: `_ref/ANIMATIONS.md` · Implementation: `js/kit.js` (`data-anim-*`).

| # | Mechanic | Reference value |
|---|---|---|
| 01 | Testimonial marquee | 0.5px/frame auto; 20px gap; clone once; drag velocity ×15, ×0.95/frame; snap 7% of distance/frame; hover/video pause; IO start |
| 02 | Logo conveyor | 0.75px/frame; wrap at count × width |
| 03 | Header retract | scrollY ≥ 110 & scrolling down → margin-top −44px; all 0.3s ease |
| 04 | Mega menu | opacity/visibility, translateX(−16px) → 0; all 0.3s ease |
| 05 | Feature tabs | row background 0.2s ease; content max-height/opacity 0.3s; panel display swap instant |
| 06 | Accordion | inline maxHeight = scrollHeight; clear to null; max-height 0.3s ease-out |
| 07 | Video controls | all 0.3s ease; hover white; poster display none when playing |
| 08 | Billing toggle | aria-pressed swap; price text replaced; background 0.15s |
| 09 | Stacked sticky cards | sticky top 160/200/230/230; rotate −2.55/0/4.5/0; margins 50/0/0/80; shadow 0 −7px 28.9px rgb(0 0 0 / .15) |
| 10 | Card hover flip + cover | surface #1a1c1b → #f7f6f4, copy #fff → #131313, tag #bbbdbc → #626464, all 0.3s ease; cover opacity 0.3s rgba(255,255,255,.8) |

Reduced motion: the marquee and conveyor freeze (drag still works), video stays manual.

Not replicated: Swiper's internal physics for the other sliders, the chat widget, and Cookiebot's own transitions — those are third-party runtimes.
