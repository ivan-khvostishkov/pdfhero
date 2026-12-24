# PDFhero

**Present PDFs the way they were meant to be seen — and ink on them with your finger.**

PDFhero is a single-page web app that shows a PDF fullscreen, lets you draw over
it with a finger, a stylus or a mouse, captures what you drew as screenshots or
back into the PDF itself, and tells you exactly what the document is made of —
page geometry, PDF/X level, output intent, embedded ICC profiles.

It is one `index.html` file (plus its icons). No build step, no accounts, no
server: the document never leaves your machine. Install it once and it works
on a plane.

👉 [pdfhero@nosocial.net](mailto:pdfhero@nosocial.net)

---

## Why this exists

The presentation tool everyone reaches for is PowerPoint, and on stage with a
touch screen it keeps getting in the way.

**Touch screens are an afterthought.** PowerPoint does not work well with them,
and the inking it does offer is too rudimentary to rely on: there is no real
undo and redo of what you just drew, so one bad stroke in front of an audience
is a stroke you have to live with.

**PDF is the industry standard for publishing, and PowerPoint cannot really get
you there.** Not just PDF, but PDF with built-in colour profiles and output
intents — PDF/X-4 and friends. Those are exactly what PowerPoint cannot easily
produce, and without them the same deck renders slightly differently on
different machines, with slightly different colours. If you care what your
slides look like on someone else's projector, that is not a detail.

**A PowerPoint presentation is also too easy to mess up.** Run past the last
slide on stage and the show simply closes. Work out why your slides look
pixelated and you are digging through OS display settings and document
properties chasing sizes and DPIs that nobody surfaces in one place.

Insisting on the highest standards — one of the Amazon leadership principles —
PDFhero emerged: present the published artefact itself, the PDF, with the
colour fidelity it already carries, on a touch screen that behaves, with
nothing on the critical path that can drop the deck mid-sentence.

---

## What it does

### Presenting

- **Fullscreen, distraction-free.** The slide is centred on black, scaled to
  fit the viewport; the cursor hides itself after two seconds of stillness.
- **Never drops out from under you.** Paging past the last page (or before the
  first) does nothing at all — leaving presenter view takes a deliberate `Q` or
  a deliberate double tap. Nothing else ends the show.
- **Start where you like, resume where you left off.** Set a start page before
  going in; exiting writes the page you were on back into that field, so
  re-entering picks up exactly there.
- **Works where fullscreen does not.** iOS Safari has no fullscreen API, so the
  presenter view sizes itself to the dynamic viewport instead of guessing —
  no slide bottom hidden behind the browser toolbar.

### Inking

- **Draw with a finger, a stylus or a mouse** — one pointer-event path for all
  three, with pointer capture so a stroke that strays off the slide keeps
  drawing, and coalesced events so fast strokes stay smooth.
- **Real undo and redo.** `U` takes the last stroke back, `Z` or `Y` puts it again;
  `C` clears the page, `Shift+C` every page. Annotations are kept per page, so paging away and back
  brings your ink with you.

### Getting your work out

- **Save hero copy** is available as soon as a document is open, ink or no
  ink: a fresh rewrite of the PDF, signed as made by PDFhero in its Creator and
  Producer fields. Every hero copy is also stripped of what the original said
  about its past: author, title, subject,
  keywords and dates; the XMP packets at document, page and image level;
  private application data (`/PieceInfo`, where Illustrator and InDesign keep
  their own copies); EXIF, GPS and IPTC inside embedded JPEGs; and old object
  revisions left behind by incremental saves. A fresh XMP packet replaces the
  old one, and it still declares PDF/X or PDF/A when the original did, so a
  print-ready file stays print-ready.
- **Encrypted PDFs** that open without a password but restrict printing,
  copying or editing are decrypted (by pdfcpu) before saving, so the hero
  copy is written unencrypted.
- **Save with annotations** — the same button once there is ink — writes the strokes into the PDF as *vector* paths —
  not a flattened screenshot — respecting the page's CropBox and `/Rotate`, so
  the ink lands where you drew it and stays sharp at any zoom.
- **Screenshots.** `S` (or a long press) captures the slide with its ink as a
  PNG onto a stack; **Save screenshots** writes the whole stack, each file named
  with its capture order, page number and resolution so they sort the way you
  presented.
- **One resolution for everything.** The picker after the page field sets how many pixels each page is rendered at:
  **Screen** (the screen's own pixels, 1:1), **Original** (the resolution of the
  page's images; 72 dpi for pages without any), or 72 to 1200 dpi. Presenting
  shows that image, scaled to the screen by the browser on the GPU — crisp at a
  high dpi, visibly pixelated at a low one — and a screenshot saves that same
  image, ink drawn on at full resolution, with the dpi written into the PNG.
  There is no other rendering resolution behind the scenes.
- Nothing is uploaded. Saving is a normal browser download.

### Knowing what you are presenting

The metadata panel answers the questions you would otherwise chase through OS
and document properties — before you find out on stage:

| | |
|---|---|
| **Page count** | |
| **File size** | |
| **PDF version** | from the header, or the catalog's `/Version` when newer |
| **Document size** | page geometry, in PDF points, and its pixel size @ 300 dpi for reference |
| **Orientation** | portrait vs landscape page counts (with `/Rotate` applied) and the page proportions, e.g. 16:9 |
| **Creator** | the application the document was made in |
| **Producer** | the software that wrote the PDF |
| **Created / Modified** | the document's dates, and its author |
| **Images** | image objects stored in the file (soft masks not counted twice) |
| **OCR** | whether scanned pages carry searchable text |
| **Redactions** | blacked-out content, and what kind — see below |
| **PDF/X level** | e.g. PDF/X-4 — the standard the file claims |
| **Output intent** | the rendering condition the colours are defined against |
| **ICC profiles** | the *names* of the profiles actually embedded |
| **Metadata source** | which reader each field came from — and a link to the full metadata report |

Orientation, OCR and redactions come from looking at the pages themselves, so
they fill in a moment after the rest, in the background (up to the first 300
pages; paused while you present). The redaction check renders each page and
looks for solid black boxes, then compares them with the text layer:

- **Black boxes over live text — still recoverable!** The box was drawn on top
  of text that is still there and can be selected, copied or extracted: a
  redaction that is not one.
- **Redact annotations not applied** — marked for redaction, never carried out.
- **Burned into scanned image** — the box is part of the scan; the text is gone.
- **Opaque boxes, no text underneath** — a born-digital redaction done properly.
- **FOIA exemption codes** — labels like `(b)(6)` printed beside redactions in
  US government releases.

It is a heuristic: it finds black (not white) masking, and checking your own
redactions still deserves a proper tool.

Click the metadata source for the **full metadata report**, a text file with
everything the document says about itself and what a hero copy erases: the
whole Info dictionary, every XMP packet (document, page and image level),
private application data, the EXIF of embedded photos down to camera serial
numbers and GPS position, values left behind by earlier incremental saves,
pdfcpu's raw output and the page analysis.

Two readers run over every file: pdfcpu compiled to WebAssembly, and a direct
parser for the fields pdfcpu does not report. Whichever answered is recorded
per field — open the console for a table of exactly where each value came from.

### Making a PDF out of images

**Images** turns any number of images into a PDFhero PDF, one page per
image, laid out at **300 dpi** so a 300 dpi source comes out at its physical
size. JPEG and PNG are embedded as-is; anything else your browser can decode
(WebP, GIF, BMP, AVIF, 16-bit PNG) is re-encoded losslessly first. Then
present it, ink on it, and **Save** — which is also how you get the PDF onto
disk.

The result is **prepared for PDF/X-4**, for offset printing on coated paper.
PDFhero does what it can to the file's structure; whether it conforms is for
Acrobat's preflight to say and for you to decide:

- **Output intent FOGRA51** (ISO 12647-2:2013, premium coated), with ECI's
  *PSO Coated v3* profile embedded as PDF/X-4 requires. It is the only profile
  PDFhero adds, used exactly as published — see [`icc/`](icc/README.md).
- **Colour is untouched.** An image's own ICC profile (JPEG, PNG, WebP, AVIF)
  goes into the PDF as its colour space, byte for byte, with its pixels
  unconverted. An image without a profile goes in exactly as it is — if
  preflight objects, re-export it tagged.
- **The rest of PDF/X-4:** PDF 1.6 header, PDF/X-4 identification in Info and
  XMP, TrimBox on every page, a document ID, Trapped, and Info and XMP dates
  that agree.

Acrobat or the RIP converts the colours to the printing condition; PDFhero
converts nothing.

Saving any document that declares PDF/X keeps its output intent and
identification, and adds whatever of the structure above it lacks. A document
that does not declare PDF/X is not made to.

### Whiteboard

With nothing open, **Present as a hero** (or `P`) starts on a blank A4 page —
landscape on a landscape screen, portrait on a portrait one — to draw on.
**Save** turns the drawing into a one-page PDF; a screenshot at 300 dpi is A4
at print resolution (3508 × 2480 px, or 2480 × 3508).

The whiteboard is prepared for PDF/X-4 like a PDF built from images: PSO
Coated v3 output intent, and the ink saved in **CMYK** — the colours of the
ink keys as they print on that press (computed once from the published
profile), grey and black in black ink only, white as no ink — so the file
holds no RGB at all. Ink on any document with a CMYK output intent is saved
the same way; on other documents it stays RGB.

### Offline and installable

PDFhero is a progressive web app. Install it from the address bar (Chrome,
Edge) or add it to your home screen (Safari: Share → Add to Home Screen), and
it runs in its own window with its own icon — **PH**, the NoSocial.Net family
look it shares with Clark Nova's **CN**.

- **Offline.** The service worker pre-caches the app, its icons and its
  libraries, in a cache named after the version, so PDFhero opens with no
  network at all. Useful, because conference Wi-Fi is not.
- **Updates.** Each release has a new version, so the browser installs it in
  the background; the open page then offers *Reload* (never in the middle of
  a presentation) and the old cache is deleted.
- **Open with PDFhero.** Installed in Chrome or Edge on the desktop, PDFhero
  registers for PDFs and for the images it can turn into one (JPEG, PNG, WebP,
  GIF, BMP, AVIF). Make it the default and a double-click opens the file on
  the main screen, metadata and all; several images opened together become
  one PDF, a page each, as with **Images**. Press **P** to present.

---

## Controls

**Keyboard** (presenter view, except `P`)

| Key | Action |
|---|---|
| `P` | Enter presenter view |
| `→` / `Page Down` | Next page |
| `←` / `Page Up` | Previous page |
| `Q` | Exit presenter view |
| `C` / `Shift+C` | Clear the ink on this page / on every page |
| `U` / `Z` or `Y` | Undo / redo the last stroke (Z and Y swap places on German keyboards; both redo) |
| `S` | Capture a screenshot onto the download stack |
| `I` | Show the file name, the current page and the page count for a moment |
| `M` | Magnifier on / off: press on the slide for a 3× lens, sharp and with your ink; drag to move it, release to hide it. Nothing is drawn meanwhile |
| `R` / `Shift+R` | Turn the page clockwise / counterclockwise |
| `Ctrl+C` | Copy the page (with its ink) |
| `Ctrl+X` | Cut the page; the next one takes its place |
| `Ctrl+V` / `Ctrl+Shift+V` | Paste the copied page after / before this one; it becomes the current page |
| `1`–`9`, `0` | Ink colour: the rainbow 1 red, 2 orange, 3 yellow, 4 green, 5 light blue, 6 blue, 7 violet; then 8 grey, 9 black, 0 white (remembered) |

**Touch** — the black margin around the slide carries the same actions, so a
tablet needs no keyboard:

| Gesture | Action |
|---|---|
| Drag on the page | Draw |
| Tap the left fifth of the black area | Previous page |
| Tap the right fifth of the black area | Next page |
| Long press anywhere on the black area | Capture a screenshot |
| Double tap anywhere on the black area | Exit presenter view |

Double tap outranks paging: a double tap on the edges exits rather than turning
two pages.

---

## Running it

Open `index.html` over HTTP — any static server will do:

```sh
python -m http.server 8000   # then visit http://localhost:8000/index.html
```

A server (rather than `file://`) is needed because the service worker, the
PDF.js worker and `pdfcpu.wasm` all require a real origin. The deployable set
is `index.html`, `manifest.json`, `sw.js`, `pdfcpu.wasm`, `icons/` and
`deploy/customHttp.yml`; the `dist` GitHub Actions workflow assembles exactly
that into a zip you can hand straight to a static host.

Every push to `main` deploys that zip to AWS Amplify; so does a manual run of
the `dist` workflow (Actions → dist → Run workflow) with **Deploy to AWS
Amplify** ticked. It
does what "Deploy without Git" does in the Amplify console, using the
`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` and `AWS_SESSION_TOKEN` secrets and
the `AWS_REGION`, `AMPLIFY_APP_ID` and `AMPLIFY_BRANCH_NAME` variables.

Built on [PDF.js](https://mozilla.github.io/pdf.js/) for rendering,
[pdf-lib](https://pdf-lib.js.org/) for writing, and
[pdfcpu](https://pdfcpu.io/) (WebAssembly) for metadata.

### Versioning

`APP_VERSION` in `sw.js` is the single source of truth: it names the cache, it
is what the About dialog reports, and it names the release bundle. Bump it on
**every commit** — the app is served cache-first, so an unbumped change never
reaches anyone who already has it installed. The `dist` workflow fails a push
to `main` that contains a commit without a bump.

---

## Support

Questions, bugs and ideas: [pdfhero@nosocial.net](mailto:pdfhero@nosocial.net).

If PDFhero saved your presentation, you can
[sponsor it](https://github.com/sponsors/ivan-khvostishkov).

## Licence

MIT — see [LICENSE](LICENSE).

PDFhero by NoSocial.Net and Ivan Khvostishkov, copyright 2026+. Created
together with Kiro and Claude, inspired by Adobe and PowerPoint.
