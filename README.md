# FileSure — CIN & LLPIN Checker

A responsive, browser-only tool to parse and format-check Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs) in bulk.

## Features
- Paste up to 1,000 identifiers, one per line.
- Automatically distinguishes CIN, LLPIN and unrecognised input.
- Decodes CIN listing marker, NIC industry-code segment, state/jurisdiction code, incorporation year, company type and ROC serial structure.
- Explains individual format errors rather than returning a generic invalid result.
- Results summary, copy-to-clipboard and CSV export.
- Responsive desktop and mobile layouts; no server, account or API key required.
- All parsing happens locally in the browser.

## Run locally
Open `index.html` in a modern browser, or serve this directory with any static HTTP server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy free — GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then Save.
4. Wait for the deployment to finish. GitHub will show the public site URL in the Pages section.

No build step is required.

## Validation scope and limitations
This is a **format and structural decoder**, not an MCA registry lookup. A well-formed identifier is not proof that it has been allotted, that the entity exists, or that it is active, compliant or currently listed. The CIN's six-digit ROC segment is checked for numeric shape, not cross-checked against the MCA register. The NIC segment is decoded as a five-digit code field but is not validated against a complete NIC catalogue. LLPINs do not encode state, incorporation year, listing status or entity type; those fields cannot be inferred from the LLPIN alone.

For legal or due-diligence decisions, confirm the identifier and current master data through the [Ministry of Corporate Affairs](https://www.mca.gov.in/).

## CIN structure
| Position | Length | Meaning |
|---|---:|---|
| 1 | 1 | Listing marker: `L` listed, `U` unlisted |
| 2–6 | 5 | Industry / NIC code |
| 7–8 | 2 | State / registration-jurisdiction code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company type / ownership code |
| 16–21 | 6 | ROC registration serial |

## Common CIN company-type codes
| Code | Meaning |
|---|---|
| `PTC` | Private limited Indian non-government company |
| `PLC` | Public limited Indian non-government company |
| `OPC` | One Person Company |
| `GOI` / `SGC` | Union / State Government company |
| `FLC` / `FTC` | Public / private limited foreign company incorporated in India |
| `ULL` / `ULT` | Unlimited liability public / private company |
| `GAP` / `GAT` | Guarantee and association public / private company |
| `NPL` | Legacy Section 25 company code, commonly associated with Section 8 companies |

## LLPIN structure
`AAA-1234`: three letters, hyphen, four digits. It is an identifier, not an encoded description.

## Research references
- [MCA Corporate Data Management — CIN metadata](https://www.mcacdm.nic.in/docs/metadata.pdf)
- [MoSPI — Annual Survey of Industries manual (CIN structure)](https://des2.mahaonline.gov.in/files/survey/ASI_Manual_2023-24.pdf)
- [MCA — LLP filing FAQ](https://www.mca.gov.in/content/dam/mca/pdf/Updated_FAQ_FORM11_Fillip_Login.pdf)
- [India Code — LLP (Amendment) Rules, 2023](https://indiacode.ecourtsindia.com/rules/g-s-r-411-e-llp-amendment-rules-2023-dated-02-06-2023-cf0ff0b1/)
- [MoSPI — CIN ownership-code reference](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf)

## AI assistance disclosure
AI assistance was used during development. Add genuine, unedited Markdown exports of the actual AI conversations used for this project to `ai-chats/`. Do not fabricate or reconstruct chat transcripts.

### Registration-jurisdiction aliases
The two-letter segment is more precisely a registration-jurisdiction / ROC code than a timeless state abbreviation. The decoder recognises jurisdiction codes including `PN` (RoC Pune), `TZ` (RoC Coimbatore), `MR` (RoC Mumbai-II), `ME` (RoC Nagpur), `UW` (RoC Uttar Pradesh-II), `DC` (RoC Delhi-II) and `WR` (RoC Kolkata-II), and maps each to its associated state. New and legacy codes can coexist in records. See [current code context](https://www.indiafilings.com/learn/cin-number-meaning) and the [MCA company master-data portal](https://mcacdm.nic.in/company-master-details).
