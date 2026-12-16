# ICC profiles

Standard profiles PDFhero embeds in PDFs it builds from images. They are
used exactly as published; PDFhero does not generate profiles.

| File | Profile | Used for |
|---|---|---|
| `CoatedFOGRA39.icc` | Coated FOGRA39 (ISO 12647-2:2004) | PDF/X-4 output intent |
| `sRGB.icc` | sRGB IEC61966-2.1 | RGB images without a profile of their own |

Without both files, PDFs built from images are not declared PDF/X-4.
Each file's licence must allow redistribution, since every built PDF
carries it; record the source and licence of each file here.
