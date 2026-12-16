# ICC profiles

PDFhero adds exactly one ICC profile to the PDFs it builds from images: the
output intent. Images keep the profile they came with, or stay without one.
PDFhero does not generate, modify or host profiles.

## PSO Coated v3 (PSOcoated_v3.icc) — output intent

| | |
|---|---|
| Used for | PDF/X-4 output intent (`OutputConditionIdentifier` FOGRA51) |
| Printing condition | ISO 12647-2:2013, Printing Substrate 1 "Premium Coated"; sheet-fed and heat-set web offset |
| Characterization data | FOGRA51 |
| Separation | TAC 300%, medium GCR, max black 96%, black start 10%, TVI CMYK 16% |
| Profile | ICC v2.4, output (prtr) class, CMYK, 2,195,228 bytes (about 1.8 MB compressed in a PDF) |
| Provider | ECI European Color Initiative |
| Copyright | Heidelberger Druckmaschinen AG |
| Registry page | https://registry.color.org/profile-registry/PSOcoated_v3 |
| File | https://registry.color.org/profile-registry/profiles/PSOcoated_v3.icc |
| SHA-256 | `c30ad2c01e8f93135ec7682c535e0a81bc2d177c301e196376c5f5838b5c8e86` |

Licence, verbatim from the registry page:

> This profile is made available by ECI European Color Initiative, with
> permission of Heidelberger Druckmaschinen AG, and may be used, embedded and
> exchanged without restriction. It may not be distributed, sold or altered
> without written permission of ECI European Color Initiative.

Embedding it in PDFs is allowed; distributing the file is not. So it is
**not in this repository and not in the deployed app**. The browser downloads
it from the ICC Profile Registry (which serves it to any site) the first time
a PDF is built from images, checks the SHA-256 above, and keeps that copy in
its cache for offline use. If it cannot be downloaded, the PDF is built
without an output intent and PDFhero says so.
