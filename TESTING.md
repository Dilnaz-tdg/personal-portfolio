# Prototype test record

The initial matrix and dated regression entries below preserve the local Codex testing history. See [deployed site verification](#deployed-site-verification--2026-12-02) for the later owner-reported results that address previously pending deployment checks.

Executed on 2026-12-01 using headless Chrome 158.0.8127.37 on macOS, served by Python’s static HTTP server over loopback. Browser checks used Chrome DevTools Protocol with reduced motion emulated for deterministic navigation. The responsive check sampled 320, 390, 768, 1024, 1089, 1440 and 1920 CSS pixels in each locale. The 1440 × 900 and 390 × 844 English hero screenshots were visually inspected.

| Test | Requirement | Criterion | Steps and expected result | Actual result and evidence |
| --- | --- | --- | --- | --- |
| T01 | FR-01 | AC-01 | Open the English home page and find the name and introduction. | Pass. Chrome found the name and KBTU role in the hero. |
| T02 | FR-02, NFR-02 | AC-02 | Activate all eight navigation links and check their section positions. | Pass. Each fragment selected its section in the viewport. |
| T03 | FR-03, FR-04 | AC-03 | Inspect Education for SITE, School No. 23 and five subjects. | Pass. Chrome found both institutions’ identifying text and five subject entries. Course descriptions still need owner review. |
| T04 | FR-05, FR-06 | AC-04 | Open Projects and Skills and check the approved project count and technology names. | Pass. Chrome found three project articles and C#, C++, Java, Python, Django and MySQL. Descriptions were taken from the assignment. |
| T05 | FR-10, FR-11 | AC-05 | Switch among EN, RU, KK and IT in every section from an anchor and an in-section scroll position. Compare active section, position, content and labels. | Pass on the 2026-12-02 DEF-05 / R01 retest below. The original Projects-only check missed the defect. Human review of localized copy is pending. |
| T06 | FR-12 | AC-06 | Choose Italian, reload, and inspect the document language. | Pass. Italian was restored after reload. |
| T07 | FR-13, NFR-01 | AC-07 | Compare viewport and document widths across seven sizes in each language. On mobile, check portrait order and activate Skills through the menu. | Pass. No horizontal overflow in 28 combinations. The portrait preceded the introduction and the menu closed on navigation, moving focus to Skills. |
| T08 | FR-14 | AC-08 | Compare the contact URLs with the assignment, then confirm the external destinations. | Partial. Both hrefs match the supplied URLs. External destination behavior was not tested. |
| T09 | FR-15 | AC-09 | Check the title and all three privacy paragraphs in every language locally and after deployment. | Partial. All four local versions matched the dictionaries. Public deployment is pending. |
| T10 | FR-07, FR-08, FR-09 | AC-10 | Inspect Activities and Future Plans for the supplied background and goal. | Pass. Chrome found B2, the in-progress course, marathon volunteering, reading and the .NET goal. |
| T11 | FR-13, NFR-03 | AC-11 | Exercise skip link, menu activation and Escape with keyboard, then resize across the breakpoint with each type of header control focused. | Pass on the 2026-12-02 DEF-06 / R02 retest below. Skip, Tab, Enter and Escape passed. |
| T12 | NFR-05 | AC-12 | Run Lighthouse mobile on the deployed site and record a score of at least 80. | **Pass on owner-reported deployment evidence.** Navigation mode, Mobile device, performance 94 and 91. Both runs displayed a hosting URL redirection warning. During initial local testing, T12 had not been run because the site was not yet deployed. |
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

## Approved agentic review corrections · 2026-12-01

Executed via Chrome DevTools Protocol in isolated headless Chrome 158.0.8127.37 on macOS, on the local Python server at port 8000. Reduced motion was emulated to make scroll positions deterministic. The owner accepted R01, R02 and R04–R08 with manual verification reserved for R05. The owner corrected R03 to use one WebP per large screenshot and rejected the additional AVIF and responsive-variant approach for this static portfolio.

| Regression | Reproduction and expected result | Actual retest |
| --- | --- | --- |
| DEF-05 / R01 · FR-10, FR-11 · AC-05 | Open each of the eight sections at 390 and 1440 CSS pixels. For every source language, switch to each of the other three languages. Repeat at the section anchor and after scrolling into the section. The active menu item and URL fragment should remain consistent with the pre-switch state. The section's offset from the header should stay within 2 CSS px, or the page should stay within 2 CSS px of the bottom if Contact was already clamped there. | Pass in all 384 transitions. Before the fix, switching English to Russian at the Education anchor shifted the heading from 15 px to 208 px below the header at 390 px width and changed the active item to About. The shared section detector and bottom-aware scroll adjustment resolved the reproduced case. |
| DEF-06 / R02 · FR-13, NFR-03 · AC-07, AC-11 | Focus a desktop link and narrow to mobile. Focus should move to the hamburger. Widen with focus on the hamburger. Focus should move to the visible, current desktop link. Repeat with a focused link in the expanded mobile menu and with the language picker. | Pass. The hamburger now hands focus to the current link after recalculating the section at the new viewport. A focused link in the expanded menu keeps focus when reparented. The picker retains focus in both directions. The first retest expected Projects after widening, but layout reflow made Skills current. The final test checked the actual active link. Before the correction, focus fell to the page body. |
| R03, R04, R06 · NFR-06, NFR-10, FR-10 · AC-05, AC-14, AC-18 | Decode all four runtime images at 390 and 1440 CSS pixels in every locale. Compare decoded and declared dimensions and image alternatives. Inspect image metadata and compare the two WebP exports against the same crop of their PNG sources. | Pass locally. All four images decoded with expected dimensions and localized alternatives. The release images have no EXIF, XMP, or descriptive text/comments in the metadata inspected. The portrait retained its ICC color profile. Decoded portrait and console pixels matched their originals. Browser chrome was removed from the two web screenshots, and the interface remained readable in side-by-side comparisons. |
| Core regression | Repeat navigation, mobile menu and Escape, back-to-top, project images, storage reload and failure, metadata, no-script fallback, and the seven-width overflow check. | Pass locally in Chrome. No horizontal overflow in the 28 sampled width/language combinations. The two supplied profile URLs and isolation attributes matched. External destinations were not opened in this run. Both JavaScript syntax checks and `git diff --check` passed. All 76 translation keys were used and non-empty in each locale. All seven original assignment document checksums matched. |

| Image | Original bytes | Release bytes | Comparison |
| --- | ---: | ---: | --- |
| Book platform PNG to WebP | 5,987,988 | 412,048 | 44.83 dB RGB PSNR against the cropped original |
| Food delivery PNG to WebP | 4,235,436 | 490,372 | 44.09 dB RGB PSNR against the cropped original |
| University system PNG | 100,298 | 76,929 | Pixel-identical |
| Portrait JPEG | 272,383 | 272,179 | Pixel-identical |

The WebP files preserve the 2940 px source width and contain 1664 px of application content after cropping. The two files together fell from 10,223,424 to 902,420 bytes, a 91.2% reduction. PSNR measures compression differences on the same crop and excludes browser chrome removal.

**Pending evidence.** Owner confirmation of the five course summaries, English B2 basis, EPAM status, and publication permissions remains open. Confirm the terminal's displayed names are fictional or approved. External profile availability, a second browser, an independent user session, the full six-exchange AI evidence record, hosted HTTPS, public privacy checks, deployed Lighthouse mobile performance, and release details remain pending.


### DEF-05 and DEF-06 focused retest · 2026-12-02

Reran the local regression suite in isolated headless Chrome 158.0.8127.107 on macOS, using reduced motion for deterministic scroll checks. The existing corrections in `js/main.js` were verified as-is.

- **T05 / DEF-05 — Pass.** All 384 transitions passed at 390 and 1440 CSS px. Every section was tested from both its anchor and an in-section scroll position across all ordered pairs of the four languages. The active link matched the visible section, the fragment stayed stable, and the section offset or clamped page-bottom position stayed within 2 CSS px. Language switching and navigation highlighting use a shared section detector, and switching compensates for translation-induced height changes.
- **T11 / DEF-06 — Pass.** Tested a focused desktop link when narrowing, the focused hamburger and a focused expanded-menu link when widening, and the language picker in both directions. Focus moved to the visible control expected in each case. The baseline skip-link, Tab, Enter, and Escape checks also passed.
- Navigation, back-to-top, image decoding, all four locales, persistence, blocked storage, and the seven-width overflow checks passed in the same run. Both JavaScript syntax checks and `git diff --check` passed.

### R03–R08 completion review · 2026-12-02

After updating the deployment checklist, the local Chrome 158.0.8127.107 regression run passed image decoding and localized image alternatives in all four languages at 390 and 1440 CSS px. The baseline navigation, keyboard, language switching, storage, and seven-width overflow checks also passed. The 384-transition R01 matrix is recorded in the preceding retest.

The eight entries in the README upload tree matched the case-sensitive runtime paths and all existed locally. All four images decoded in the metadata inspection. No EXIF, XMP, or descriptive comments were found in the inspected fields. Visual review confirmed that the web screenshots omit browser chrome and that the terminal capture still shows a handle, workspace path, and names for the owner to confirm before publication. Both JavaScript syntax checks and `git diff --check` passed. Owner content and permission confirmations, hosted HTTPS, and deployed Lighthouse remain pending.

## Deployed site verification · 2026-12-02

The owner reported deploying the portfolio to InfinityFree on December 2, 2026. The ZIP archive was uploaded through File Manager and extracted into `htdocs`. [Public website](https://dilnaz-tubekbayeva.free.nf/) · [GitHub repository](https://github.com/Dilnaz-tdg/personal-portfolio)

### Owner-reported manual checks

| Area | Reported outcome |
| --- | --- |
| HTTPS (T14) | Verified on the public URL. |
| Language switching and preference persistence (T05, T06) | All four languages and preference persistence verified. |
| Navigation (T02) | Verified on the deployed site. |
| Image loading and responsive layouts (T07) | Verified on the deployed site. Specific viewport dimensions were not supplied. |
| Professional links (T08) | Verified on the deployed site. |
| Privacy statement (T09) | Verified on the deployed site. |

The owner reported that Sofiya Safarova performed independent manual user testing on a laptop. The browser version, per-test steps, and individual results were not supplied. This report does not establish second-browser coverage for T16.

### Owner-reported Lighthouse audits (T12)

| Audit | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| First | 94 | 100 | 92 | 92 |
| Second | 91 | 100 | 92 | 92 |

The owner confirmed that both audits ran on the deployed site in Lighthouse **Navigation** mode with the **Mobile** device setting. Both performance scores exceeded the required 80. **NFR-05, AC-12, and T12 passed based on these owner-reported audits.** Both audits displayed a hosting URL redirection warning. Browser version and other test conditions were not supplied. Codex's directly executed local checks are recorded above.
