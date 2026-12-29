# ImgClean Local

Bilingual Korean/English image utility that runs entirely in the browser. Convert, compress, resize, strip EXIF/GPS, crop or pad, watermark, build PDFs, and export Base64 or a favicon pack. Images never leave the device.

## Tools

1. **Convert & Compress** (`?tab=convert`) — WebP, PNG, JPEG with a 10–100 quality slider, before/after size, batch drop, and ZIP download
2. **Resize & Social Presets** (`?tab=resize`) — exact pixels, aspect lock, YouTube, Shorts/Reels, Blog OG, Instagram, Gumroad, Adobe Stock
3. **EXIF & Metadata Stripper** (`?tab=exif`) — inspect dimensions, MIME, size, EXIF/GPS, then re-encode on Canvas
4. **Aspect Ratio & Pad/Crop** (`?tab=crop`) — 16:9, 9:16, 1:1, 4:3, 4:5, 1200:630 with dark or light pad fill
5. **Base64 / Data URI & Favicon Pack** (`?tab=export`) — Data URI strings with size warnings and 16/32/180/512 PNG icons
6. **Batch Watermark Studio** (`?tab=watermark`) — custom text, opacity, font size, rotation, color, tiled or corner placement, live preview, PNG/WebP/JPEG, and ZIP
7. **Images to PDF / Print Sheet** (`?tab=to-pdf`) — A4, US Letter, or fit-to-image pages, margins, drag reorder, one local PDF

## Guides

Twenty-four static SEO pages live under `guides/<slug>/index.html` (12 English + 12 Korean). Deep links use `?tab=...&lang=en|ko`. `sitemap.xml` lists the homepage plus all 24 guides.

## Sister tools

- SheetFix Local: https://jinkimshcn.github.io/sheetfix-local/
- DevClean Local: https://jinkimshcn.github.io/devclean-local/
- PDF Local: https://jinkimshcn.github.io/pdf-local/
- QRLocal: https://jinkimshcn.github.io/qr-local/
- K-Beauty Local: https://jinkimshcn.github.io/kbeauty-local/
- $0+ free starter (KR): https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=kr
- $0+ free starter (EN): https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en

## Privacy

Processing uses HTML5 Canvas and browser APIs only. There is no backend, no upload, and no external API. Drop a file, paste an image, or use **Try an example** to see a local result immediately.

## Local development

```bash
npm install
npm test
npm run dev
```

Open `http://127.0.0.1:4173/imgclean-local/`.

The production site is hosted at `https://jinkimshcn.github.io/imgclean-local/`.

```bash
npm run build
npm run preview
npm run test:browser
```
