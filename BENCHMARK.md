# ImgClean Local benchmark

Research date: 2026-12-29. Live tool: https://jinkimshcn.github.io/imgclean-local/

This note compares ImgClean Local with popular free tools that compress images and/or strip EXIF. It records structure and interaction patterns only. Product UI copy, code, images, icons, logos, and brand names from those tools are not reused.

## Competitors

| Tool | URL | Why it is in the set |
| --- | --- | --- |
| TinyPNG | https://tinypng.com/ | Highest-recognition free web compressor; drop-first first screen |
| Squoosh | https://squoosh.app/ | Best-known browser-local compressor; paste + sample images |
| iLoveIMG Compress | https://www.iloveimg.com/compress-image | High-traffic multi-tool image suite with a single primary button |
| Compressor.io | https://compressor.io/ | Long-running free compressor with a large drop target |
| Verexif | https://www.verexif.com/en/ | Well-known free online EXIF viewer/remover |

## First-screen comparison

| Criterion | TinyPNG | Squoosh | iLoveIMG | Compressor.io | Verexif | ImgClean Local (before) |
| --- | --- | --- | --- | --- | --- | --- |
| 3-second promise | Drop target is the headline; compression is implied by the pane | Open / drop / paste is the whole first screen; privacy line sits below | Verb headline + one-line benefit, then one large select button | Benefit headline + format line, then a large dashed drop card | EXIF privacy explanation, then a file picker | Product name as `h1`; feature list subhead; drop zone sits under seven wrapping tabs |
| First action | Drop or click the pane immediately | Drop, paste, or tap a sample thumbnail | One primary “select” button above the fold | Drop or browse inside a large card | Choose file or paste a URL | File picker and sample exist, but on 390×844 they start below the fold |
| Example / try path | No built-in sample on the first screen | Sample thumbnails start a real session | No sample | No sample | No sample | Sample button exists and convert already processes, but the label reads like “create a sample”, and the result is off-screen until scroll |
| Trust signals | Free limits under the drop pane; privacy is deeper in FAQ | Local-only line under the samples | Account buttons in the header; tool itself needs no account to start | Free limits near the drop card | “We don’t store a copy” near the picker | Strong local-only badge, repeated in header and hero; no-signup is implied, not labeled |
| Result presentation | After upload, per-file before/after sizes | Side-by-side compare after open | Download list after compress | Table of name / before / after | EXIF table after inspect | Before/after sizes, savings, and previews exist, but desktop 1280×800 first paint after sample still shows the drop zone, not the result |
| Mobile 390×844 | Drop pane stays above the fold | Drop target and samples stay on the first screen | Primary button stays above the fold | Drop card stays above the fold | Ads and cookie chrome crowd the picker | Header + repeated badge + seven stacked full-width tabs push the drop zone off the first screen |
| Visual polish | Large centered drop pane, high contrast, little chrome | Sparse, one job, generous empty space | Lots of empty space around one action | Clear card, but ads compete | Dated form layout, ads | Consistent dark theme and 44px targets, but sparse hierarchy, wrapping tabs, and empty dashed previews feel unfinished |

## What competitors do well (patterns only)

- Put the first action on the first screen: a large drop/select target, not a stack of secondary navigation.
- Keep the headline about the visitor’s job in a few words, with the product name as a smaller brand mark.
- Offer a one-tap path that does not require the visitor to already have a file ready.
- Show the result in the same viewport as the action, with before/after size as the payoff.
- Keep mobile chrome short so the action is reachable without scrolling.
- State privacy or “no account” next to the action, not only in a footer FAQ.

## What ImgClean Local lacked

- The `h1` repeated the product name, so the first three seconds did not state the job.
- Seven tool tabs wrapped onto two rows on desktop and seven full-width rows on mobile, which hid the drop zone on 390×844.
- The sample control said it would create a sample, not that it would run the tool.
- Convert already auto-processed a sample, but other tabs only loaded the file.
- After a successful example run, the payoff (sizes, savings, previews) sat below the fold on desktop.
- Privacy was strong but repeated; “no signup” was not a first-screen chip.
- Empty previews and error lines were plain text with little containment.
- Paste was unsupported, so clipboard screenshots needed a save-then-upload detour.

## What we changed

Mapped to the findings above:

1. **Benefit headline + shorter subhead.** `h1` now states the job (compress, convert, strip metadata on this device). The product name stays in the header brand mark.
2. **First action above the fold.** Tabs stay on one horizontally scrolling row. Mobile no longer stacks seven full-width tabs. The drop zone is larger, clickable, and keyboard-activatable.
3. **Try an example.** Sample buttons now say to try an example. Convert still auto-runs. Resize, crop, export, watermark, and PDF sample clicks also produce a finished result. EXIF sample loads a local JPEG that actually contains EXIF/GPS so inspect shows a real finding.
4. **Result in view.** After convert finishes, the savings/preview block scrolls into the nearest viewport without changing layout on load.
5. **Trust chips.** Header keeps the required local-only badge. Hero adds a compact no-signup chip beside that same privacy promise.
6. **Paste.** Pasting an image from the clipboard feeds the active tab, still fully local.
7. **Empty / error / result polish.** Empty previews sit in a quieter framed state. Errors and success lines have clearer containment. Savings highlight when a result exists.
8. **Mobile spacing.** Header stays compact, tap targets stay at least 44px, and drop-zone actions stack cleanly at 390px.

Guardrails kept: browser-local processing, CSP `connect-src 'none'`, no external fonts/CDNs/trackers/cookies, existing Gumroad CTA URLs and count, language/`?lang=en` behavior, sister-tool links, canonical/robots/sitemap/GSC meta.

## Screenshot index

Before captures are from the live site. After captures are from this branch.

- `docs/benchmark-captures/before_desktop_kr_first.png`
- `docs/benchmark-captures/before_desktop_kr_result.png`
- `docs/benchmark-captures/before_desktop_en_first.png`
- `docs/benchmark-captures/before_desktop_en_result.png`
- `docs/benchmark-captures/before_mobile_kr_first.png`
- `docs/benchmark-captures/before_mobile_kr_result.png`
- `docs/benchmark-captures/before_mobile_en_first.png`
- `docs/benchmark-captures/before_mobile_en_result.png`
- `docs/benchmark-captures/after_desktop_kr_first.png`
- `docs/benchmark-captures/after_desktop_kr_result.png`
- `docs/benchmark-captures/after_desktop_en_first.png`
- `docs/benchmark-captures/after_desktop_en_result.png`
- `docs/benchmark-captures/after_mobile_kr_first.png`
- `docs/benchmark-captures/after_mobile_kr_result.png`
- `docs/benchmark-captures/after_mobile_en_first.png`
- `docs/benchmark-captures/after_mobile_en_result.png`
- `docs/benchmark-captures/after_mobile360_kr_result.png`
- `docs/benchmark-captures/after_mobile360_en_result.png`
