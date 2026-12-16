# ICC profiles

The output intent PDFhero embeds in PDFs it builds from images. It is the
only profile PDFhero adds: images keep the profile they came with, or stay
without one. The file is used exactly as published; PDFhero does not
generate or modify profiles.

## Coated_Fogra39L_VIGC_260.icc

| | |
|---|---|
| Used for | PDF/X-4 output intent (`OutputConditionIdentifier` FOGRA39) |
| Printing condition | ISO 12647-2:2004/Amd 1, paper type 1 or 2 (coated art, 115 g/m²) |
| Characterization data | FOGRA39 |
| Separation | TAC 260%, max GCR, max black 100%, TVI 13% CMY / 16% K |
| Profile | ICC v2.1, output (prtr) class, CMYK → Lab, 8,652,444 bytes |
| Provider | VIGC |
| Copyright | X-Rite, Inc. |
| Source | ICC Profile Registry, https://registry.color.org/profile-registry/Coated_Fogra39L_VIGC_260 |
| Downloaded | 2026-12-16, from https://registry.color.org/profile-registry/profiles/Coated_Fogra39L_VIGC_260.icc |
| SHA-256 | `8decbce6c2efafdce11eca36571f5e22b5cb85418343a87d84c9289369e3519e` |

Terms of use, verbatim from the registry page:

> This profile is made available by VIGC, with permission of X-rite, and may
> be used, embedded, exchanged, and shared without restriction. It may not be
> altered or sold without written permission of VIGC

So: never edit, re-save or rename-and-modify this file, and do not sell it.
Without it, PDFs built from images get no output intent and are not prepared
for PDF/X.
