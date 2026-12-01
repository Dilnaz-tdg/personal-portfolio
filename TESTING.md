# Prototype test record

Executed on 2026-12-01 using headless Chrome 158.0.8127.37 on macOS, served by Python’s static HTTP server over loopback. Browser checks used Chrome DevTools Protocol with reduced motion emulated for deterministic navigation. The responsive check sampled 320, 390, 768, 1024, 1089, 1440 and 1920 CSS pixels in each locale. The 1440 × 900 and 390 × 844 English hero screenshots were visually inspected.

| Test | Requirement | Criterion | Steps and expected result | Actual result and evidence |
| --- | --- | --- | --- | --- |
| T01 | FR-01 | AC-01 | Open the English home page and find the name and introduction. | Pass. Chrome found the name and KBTU role in the hero. |
| T02 | FR-02, NFR-02 | AC-02 | Activate all eight navigation links and check their section positions. | Pass. Each fragment selected its section in the viewport. |
| T03 | FR-03, FR-04 | AC-03 | Inspect Education for SITE, School No. 23 and five subjects. | Pass. Chrome found both institutions’ identifying text and five subject entries. Course descriptions still need owner review. |
| T04 | FR-05, FR-06 | AC-04 | Open Projects and Skills and check the approved project count and technology names. | Pass. Chrome found three project articles and C#, C++, Java, Python, Django and MySQL. Descriptions were taken from the assignment. |
| T05 | FR-10, FR-11 | AC-05 | Cycle through four languages from Projects and compare keyed copy and labels. | Pass. The dictionary keys matched, all keyed interface copy and labels updated, and Projects remained in view with its fragment intact. Native-speaker review is pending. |
| T06 | FR-12 | AC-06 | Choose Italian, reload, and inspect the document language. | Pass. Italian was restored after reload. |
| T07 | FR-13, NFR-01 | AC-07 | Compare viewport and document widths across seven sizes in each language. On mobile, check portrait order and activate Skills through the menu. | Pass. No horizontal overflow in 28 combinations. The portrait preceded the introduction and the menu closed on navigation, moving focus to Skills. |
| T08 | FR-14 | AC-08 | Compare the contact URLs with the assignment, then confirm the external destinations. | Partial. Both hrefs match the supplied URLs. External destination behavior was not tested. |
| T09 | FR-15 | AC-09 | Check the title and all three privacy paragraphs in every language locally and after deployment. | Partial. All four local versions matched the dictionaries. Public deployment is pending. |
| T10 | FR-07, FR-08, FR-09 | AC-10 | Inspect Activities and Future Plans for the supplied background and goal. | Pass. Chrome found B2, the in-progress course, marathon volunteering, reading and the .NET goal. |
| T11 | NFR-03 | AC-11 | Tab to the skip link, activate it, and verify visible focus. Open the mobile menu with Enter, Tab into it, and close it with Escape. | Pass on retest. Chrome verified skip focus and activation, first-link focus, and focus restoration to the menu button. |
| T12 | NFR-05 | AC-12 | Run Lighthouse mobile on the deployed site and record a score of at least 80. | Not run. No deployed site or Lighthouse score. |
| T13 | FR-16 | AC-13 | Compare document title, description and HTML language with the active locale. | Pass. Chrome verified all three values in all four languages. |
| T14 | NFR-06, NFR-07 | AC-14 | Inspect the public files and network behavior, then verify deployed HTTPS. | Partial. Local Chrome observed only same-origin resource loads, no forms and a Content Security Policy. Source review found only assignment-approved personal content and the language preference. Deployed HTTPS is pending. |
| T15 | NFR-10 | AC-15 | Start with an invalid preference, then simulate an exception when accessing LocalStorage and switch languages. | Pass. Invalid and blocked storage both started in English. Switching to Kazakh worked with storage blocked. |
| T16 | NFR-09 | AC-16 | Repeat the core flows and asset checks in a second modern browser. | Not run. Only Chrome was used. |
| T17 | NFR-04 | AC-17 | Calculate contrast with the WCAG relative-luminance formula for the authored text colors on ivory and blush. | Pass for the six sampled pairs. Deep plum ranged from 11.03:1 to 12.87:1, muted mauve from 5.49:1 to 6.41:1, and muted plum from 4.75:1 to 5.54:1. |
| T18 | NFR-08, NFR-10 | AC-18 | Inspect separate HTML, CSS, logic and copy files, run JavaScript syntax checks, and open the page without scripts. | Pass. Both files passed `node --check`. Chrome displayed eight English sections and navigation with scripts disabled. All seven assignment document checksums matched the pre-edit values. |

## Defects and retesting

The compact navigation originally appeared visually after the menu button but preceded it in document order. The script now keeps the document order aligned with the compact layout. The Chrome rerun confirmed that Tab from the open menu button reached Home and Escape restored focus to the button. The initial keyboard assertion also required correcting how the test harness sent Enter. The final Chrome run passed all local assertions.

## Review and remaining release evidence

The prototype source was reviewed for section and translation coverage, public data, dependency-free static delivery, navigation semantics, focus and reduced motion, and separation of content and behavior. Independent manual user testing, owner review of the copy, the assignment’s six-exchange AI transcript and human decision evaluations, a second browser, external profile destination checks, deployment, and public Lighthouse and HTTPS evidence are pending.

### About Me copy update · 2026-12-01

Pass on local Chrome 158.0.8127.37. Switched among EN, RU, KK and IT and verified four biography paragraphs per locale and the existing localized hometown and study-location entries. The rerun also checked section navigation, keyboard focus, language persistence, blocked storage, layout at seven sampled widths from 320 to 1920 px, and the supplied profile link attributes. Both JavaScript files passed syntax checks.

### About Me layout update · 2026-12-01

Pass on local Chrome 158.0.8127.37. Verified centered headings, biography paragraphs, and location blocks at 320, 390, and 1440 px in all four languages. The full local rerun also found no horizontal overflow at the seven sampled widths from 320 to 1920 px in any locale. Both JavaScript files passed syntax checks.

### Education layout update · 2026-12-01

Pass on local Chrome 158.0.8127.37. The rerun found both education entries and five coursework descriptions, verified localization, and found no horizontal overflow at seven sampled widths from 320 to 1920 px in all four locales. Navigation, keyboard focus, language persistence and blocked storage passed. Profile links matched the supplied URLs and retained their new-tab attributes. Both JavaScript files passed syntax checks.

### Technical skills update · 2026-12-01

Pass on local Chrome 158.0.8127.37. T04 confirmed PostgreSQL, Docker, Entity Framework Core and LINQ in Skills. The rerun verified all four locale dictionaries and localized interface text, responsive layout at seven sampled widths, keyboard navigation, language persistence and blocked storage. Both JavaScript files passed syntax checks.

### Project screenshots · 2026-12-01

Pass on local Chrome 158.0.8127.37. All three project screenshots decoded at 390 and 1440 CSS pixels, used contain sizing, and displayed the matching alternative text in all four languages. The local regression checks for responsive width, navigation, keyboard focus, storage, and profile link attributes also passed. Both JavaScript files passed syntax checks.

### Project thumbnail zoom · 2026-12-01

Pass on local Chrome 158.0.8127.37. At 390 and 1440 CSS pixels, the book and food thumbnails used 1.08× scaling and clipped to their frames. The university thumbnail retained its existing scale. All screenshots loaded with localized alternative text. Responsive width, keyboard navigation, storage, and profile link attribute checks also passed. Both JavaScript files passed syntax checks.

### Academic project card borders · 2026-12-01

Pass on local Chrome 158.0.8127.37. The responsive rerun found no horizontal overflow at seven sampled widths in all four languages. All screenshots loaded, and the book and food screenshot zoom remained active at 390 and 1440 CSS pixels. Both JavaScript files passed syntax checks.

### Experience and activities layout · 2026-12-01

Pass on local Chrome 158.0.8127.37. Verified that course status, B2 proficiency, volunteering, and hobbies remained visible. The responsive rerun found no horizontal overflow at seven sampled widths in any locale. Navigation, keyboard focus, language persistence and blocked storage also passed. Both JavaScript files passed syntax checks.

### Future plans copy and layout · 2026-12-01

Pass on local Chrome 158.0.8127.37. The rerun verified the updated internship goal, matching localization keys and rendered copy in all four languages, and no horizontal overflow at seven sampled widths from 320 to 1920 px. Both JavaScript files passed syntax checks.

### Future plans centered layout · 2026-12-01

Chrome 158.0.8127.37 regression rerun passed. The updated plans copy rendered in all four languages and no horizontal overflow was detected at the seven sampled viewport widths. Both JavaScript syntax checks passed.

### Fixed back-to-top link · 2026-12-01

The initial Chrome check did not reach the exact top when targeting the hero. After adding a top-of-page anchor, the retest passed at 390 and 1440 CSS pixels. The circular link stayed in the viewport at Contact, retained its localized accessible name, and returned to scroll position zero when activated with Enter. The local regression checks and both JavaScript syntax checks passed.

### Back-to-top visibility · 2026-12-01

Retest passed in local Chrome 158.0.8127.37 at 390 and 1440 CSS pixels. The link was hidden at the top, visible and focusable at Contact, and hidden again after Enter returned the scroll position to zero. The initial test assertion was replaced with separate checks for position, focus, and visibility. Both JavaScript syntax checks passed.

### Privacy statement copy and layout · 2026-12-01

Pass locally on Chrome 158.0.8127.37. T09 verified the shortened statement in all four languages. The responsive check found no horizontal overflow at seven sampled widths. Both JavaScript syntax checks passed. Deployed coverage remains pending.

### Active navigation section · 2026-12-01

Pass in local Chrome 158.0.8127.37. At 390 and 1440 CSS pixels, scrolling between Home, Education, Projects and Contact updated exactly one navigation link's `aria-current` without changing the URL fragment. The four-language, responsive width, keyboard, storage and back-to-top checks also passed. Both JavaScript files passed syntax checks.

### Active navigation text style · 2026-12-01

Pass in local Chrome 158.0.8127.37. The current-section navigation check and seven-width, four-language layout checks passed after changing the active link to plum text with a heavier font weight. Both JavaScript syntax checks passed.
