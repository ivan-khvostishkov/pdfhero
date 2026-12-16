# ICC profiles

The output intent PDFhero embeds in PDFs it builds from images. It is the
only profile PDFhero adds: images keep the profile they came with, or stay
without one. The file is used exactly as published; PDFhero does not
generate or modify profiles.

| File | Profile | Used for |
|---|---|---|
| `CoatedFOGRA39.icc` | a FOGRA39 (ISO 12647-2:2004, coated) profile | PDF/X-4 output intent |

Its licence must allow redistribution, since every built PDF carries it.
Record the file's source and licence here when adding it.

Without it, PDFs built from images get no output intent and are not
prepared for PDF/X.
