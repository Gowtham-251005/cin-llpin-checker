# PROJECT CIN LLPIN

**User:** Anonymous  
**Created:** 12/28/2026 16:16:00  
**Updated:** 12/28/2026 16:52:21  
**Exported:** 12/28/2026 16:52:34  
**Link:** [https://chatgpt.com/c/6b323de7-86cc-83ec-aa67-4e33171c6641](https://chatgpt.com/c/6b323de7-86cc-83ec-aa67-4e33171c6641)  

## Prompt:
12/28/2026, 4:16:12 PM

HERE IS OUR TODAY'S TASK
Build a web page where CAs, lawyers and business owners paste CINs and LLPINs, one per line, and see for each: valid or not (with the exact error), company or LLP, listed or unlisted, state, incorporation year and company type.

First, don't write code. Research the CIN and LLPIN formats, cite official sources, and tell me what you couldn't confirm. Explain which fields can't be known from the number alone. Then propose a simple architecture and list edge cases, and wait for my approval.

Constraints: free hosting, no sign-in, works on phone and laptop. Keep validation logic separate from the UI, with tests. Handle empty, wrong and very long input. Don't claim a company exists just because its format is valid.

## Response:
12/28/2026, 4:16:17 PM · gpt-6-mini

> **Designing the validator**
>
> I’m framing this as a format-first prototype: CIN parsing can identify encoded fields, while LLPIN requires registry verification. I’ll clearly separate confirmed structure, inferred fields, and unavailable live data.
>
> **Designed the validator**
>
> 
>
> **Searched 12 websites**
>
> 
>
> Worked for 13s

# CIN &amp; LLPIN Checker - Research and Project Plan

Before writing any code, we need to establish one important distinction\:

**A valid CIN/LLPIN format does not prove that a company or LLP actually exists.**

Our application should perform two separate checks\:

1. **Format validation\:** Does the entered number follow the expected CIN or LLPIN structure?
2. **Registry verification\:** Does that number correspond to an actual registered entity in the Ministry of Corporate Affairs (MCA) database?

This distinction is essential because the application is intended for CAs, lawyers and business owners.

## 1\. Official sources researched

The primary authority is the Ministry of Corporate Affairs (MCA)\.

Useful official resources\:

- MCA Corporate Data Management Portal - company and LLP master-data services.
- MCA Find CIN service - searches company and LLP registration identifiers.
- MCA21 Master Data Services user guide - explains how to retrieve company and LLP master data.
- MCA Master Data Metadata PDF - describes the fields and their sources.

The MCA documentation confirms that company and LLP details can be retrieved using their respective registration identifiers. \[[MCA21 Application](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=24); [CDM MCA \| Corporate Data Management Portal](https://mcacdm.nic.in/company-master-details?utm_source=chatgpt.com)\]

## 2\. CIN format research

(Official format documented)

A CIN (Corporate Identification Number) is a **21-character alphanumeric identifier** assigned to companies registered in India.

The MCA Corporate Data Management metadata documents the following structure. \[[\<table id="e1"\>](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1)\]

Example\:

`U74140DL2020PTC123456`

**CIN structure**

# U

Position 1

Listing

# 74140

Positions 2-6

Industry code

# DL

Positions 7-8

State

# 2020

Positions 9-12

Year

# PTC

Positions 13-15

Company type

# 123456

Positions 16-21 · ROC registration number

Illustration of the official CIN component positions.

### What can we extract directly?

| Requested field | Available from CIN? |
|--------|--------|
| Company or LLP | Yes, by identifier pattern |
| Listed / unlisted | Yes, first character |
| State | Yes, positions 7-8 |
| Incorporation year | Yes, positions 9-12 |
| Company type code | Yes, positions 13-15 |
| Actual registered company | No |
| Exact incorporation date | No |
| Current company status | No |
| Company name | No |

**Important\:** `L` indicates listed and `U` indicates unlisted in the CIN structure. However, the current listing status should ideally be checked against registry data rather than assumed from an old identifier. The MCA master data separately provides a listing-status field. \[[\<table id="e1"\>](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1); [\<table id="e1"\>](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=2)\]

## 3\. LLPIN format research

(Official format specification not confirmed)

An LLPIN identifies a Limited Liability Partnership.

An example format commonly documented by non-government technical references is\:

`AAB-1234`

The commonly described structure is\:

| Component | Meaning |
|--------|--------|
| First 3 letters | Alphabetic series |
| Hyphen | Separator |
| Last 4 digits | Numeric sequence |

However, I could not locate an official MCA document specifying this exact LLPIN character-by-character structure.

Therefore, we should not present this pattern as an officially confirmed specification.

The MCA officially confirms that LLPIN is an accepted identifier for retrieving LLP master data.

### What can we extract from an LLPIN?

| Requested field | Available from LLPIN alone? |
|--------|--------|
| Company or LLP | Can identify the intended identifier type from its pattern |
| Listed / unlisted | Not applicable |
| State | No |
| Incorporation year | No |
| LLP type | LLP, from identifier classification |
| Actual LLP existence | No |
| LLP name | No |
| Current LLP status | No |

For an LLP, we need registry information to obtain its state, incorporation year and actual registration status.

---

## 4\. What we cannot confirm

These are the limitations we should document before implementation.

| Question | Research finding |
|--------|--------|
| Does every format-valid CIN exist? | No guarantee |
| Does every format-valid LLPIN exist? | No guarantee |
| Is there a CIN checksum? | No checksum specification confirmed in the reviewed MCA documentation |
| Is there an official public validation API? | Not confirmed |
| Is there an official public bulk CIN/LLPIN API? | Not confirmed |
| Is the LLPIN pattern officially specified? | Not confirmed |
| Can all company-type codes be decoded using the metadata alone? | No exhaustive code mapping confirmed |
| Can an LLP's state be extracted from its LLPIN? | No |

The MCA provides master-data services, but the documentation we reviewed does not establish an unrestricted, CAPTCHA-free API suitable for automated bulk lookups. \[[MCA21 Application](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=24); [CDM MCA \| Corporate Data Management Portal](https://mcacdm.nic.in/company-master-details?utm_source=chatgpt.com)\]

**My recommendation\:** Do not scrape MCA pages or invent a registry API. Keep registry verification as a separate, clearly labelled capability until an approved data source is established.

## 5\. Proposed application architecture

I recommend a simple frontend-first architecture.

**User Interface**

Paste multiple CINs / LLPINs, one per line

**Input Processing**

Empty lines · whitespace · duplicates · input limits

**Validation Engine (separate module)**

CIN validator · LLPIN validator · field extraction

**Registry Verification Layer**

Only when an approved reliable data source is available

**Results Table**

Validation · Error · Entity type · Listing · State · Year

### Suggested technology

| Component | Technology |
|--------|--------|
| Frontend | HTML, CSS, JavaScript |
| Validation | Separate JavaScript module |
| Testing | Node.js built-in test runner |
| Hosting | GitHub Pages |
| Storage | None required |
| Authentication | None |

This keeps hosting free and avoids unnecessary backend infrastructure.

### Suggested project structure

```text
cin-llpin-checker/
│
├── index.html
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── validator.js
│   ├── cin-parser.js
│   ├── llpin-parser.js
│   └── state-codes.js
│
├── tests/
│   └── validator.test.js
│
└── README.md
```

The UI must never contain the actual validation rules. All validation and extraction logic belongs in separate modules.

## 6\. Proposed validation results

I suggest displaying three distinct validation outcomes.

- (Valid format) Identifier follows the recognized structure.
- (Invalid format) Identifier does not follow the structure, with an exact error.
- (Not verified) Format is correct, but registry existence has not been established.

Example\:

| Input | Result | Explanation |
|--------|--------|--------|
| U74140DL2020PTC123456 | Valid format | CIN structure matches |
| U74140DL20PTC123456 | Invalid | Incorrect length |
| AAB-1234 | Valid format\* | LLPIN pattern matches |
| ABC123 | Invalid | Incorrect structure |

\*LLPIN pattern is provisional pending official specification confirmation. These examples do not establish registry existence.

### Proposed result columns

1. Original input
2. Validation status
3. Exact error message
4. Entity type
5. Listed / Unlisted / N/A
6. State
7. Incorporation year
8. Company type
9. Registry verification status

## 7\. Edge cases we must handle

| Scenario | Expected behaviour |
|--------|--------|
| Empty input | Show Enter at least one identifier |
| Empty lines | Ignore without crashing |
| Leading/trailing spaces | Trim automatically |
| Lowercase CIN | Normalize to uppercase |
| Wrong CIN length | Show exact length error |
| Wrong LLPIN structure | Show structure error |
| Numbers containing special characters | Reject appropriately |
| Very long input | Enforce a maximum input size |
| Duplicate identifiers | Process once or clearly mark duplicates |
| Mixed CIN and LLPIN | Detect each independently |
| Unsupported FCRN/FLLPIN | Show unsupported identifier type |
| Invalid state code | Show invalid state code |
| Invalid year | Show invalid incorporation year |
| Missing registry data | Show not verified, never assume non-existent |
| Network failure | Show verification unavailable |
| Old or inactive company | Do not automatically classify as non-existent |

## 8\. Testing strategy

Before deployment, we should test\:

- Valid CIN patterns.
- Invalid CIN lengths.
- Valid and invalid listing characters.
- Invalid state codes.
- Invalid incorporation years.
- Different company-type codes.
- LLPIN pattern cases.
- Empty and whitespace-only input.
- Large batches of identifiers.
- Duplicate identifiers.
- Mixed CIN/LLPIN batches.
- Registry verification failures.

The validator should return structured results, including an error code and human-readable error message, so the UI can display consistent explanations.

---

## 9\. Final proposed scope

**Version 1 - Free CIN/LLPIN Checker**

(Recommended first release)

- Responsive interface for phone and laptop.
- Paste multiple identifiers, one per line.
- Detect CIN versus LLPIN.
- Validate formats independently.
- Extract available CIN fields.
- Display exact validation errors.
- Show unavailable fields as N/A.
- CSV export.
- Unit tests.
- Free GitHub Pages hosting.
- No login or database.

---

**Version 2 - Registry Verification**

- Verify actual registration against an approved MCA data source.
- Retrieve company/LLP name.
- Retrieve actual state and incorporation date.
- Retrieve listing status and company classification.
- Distinguish active, struck-off and other statuses.
- Support batch verification.

## 10\. Approval before coding

I recommend building Version 1 first. We should not advertise it as an actual company-existence checker until registry verification is implemented.

**Do you approve this architecture and scope so that we can proceed with the UI and validation implementation?**

I will wait for your approval before writing any code.

## Prompt:
12/28/2026, 4:17:14 PM

Now build only the validation logic, with no UI yet. For every invalid line, say which characters are wrong and why. Handle lowercase, extra spaces and blank lines. If the number alone can't determine a field, show "Unknown" instead of guessing. Write tests for valid, invalid and edge cases, tell me how to run them, and explain how one CIN is decoded from input to result.

## Response:
12/28/2026, 4:17:23 PM · gpt-6-mini

> **Structuring CIN validation**
>
> I’m designing a robust CIN validator with structural checks, state-code mapping, company-type interpretation, diagnostic positions, and tests. I’ll package the implementation and test files together, while avoiding claims beyond what the identifier itself can establish.
>
> **Structured CIN validation**
>
> 
>
> ****
>
> 
>
> **Implementing validation logic and tests**
>
>
> **Implemented validation fixes and updated CIN error reporting**
>
> 
>
> Worked for 1m 8s

(Completed) **Validation logic and automated tests are ready.**

I created a separate JavaScript validation module without any UI.

**cin-llpin-validation.zip**

(Ready)

Contains\:

- `validator.js` - main validation engine
- `tests/validator.test.js` - automated tests
- `README.md` - instructions and limitations

[Download validation project](sandbox:/mnt/data/cin-llpin-validation.zip)

## 1\. What the validation logic handles

| Feature | Implemented |
|--------|--------|
| CIN validation | (Yes) |
| LLPIN validation | (Provisional) |
| Lowercase conversion | Yes |
| Extra spaces | Yes |
| Blank lines | Yes |
| Character-specific errors | Yes |
| Character positions | Yes |
| Invalid state codes | Yes |
| Unknown fields | Yes |
| Very long input protection | Yes |
| MCA existence verification | Not included |

For invalid characters, the result contains\:

- Character that caused the error.
- Its position.
- Why it is invalid.
- Expected character type.

## 2\. Automated test results

**Test execution** (All passed)

# 14

Passed

# 0

Failed

# 14

Total tests

---

Test suite successful

Tests cover valid CINs, invalid characters, wrong lengths, LLPIN patterns, lowercase, whitespace, blank lines, unknown identifiers and oversized input.

## 3\. How to run the tests

**Step 1\:** Download and extract the ZIP.

**Step 2\:** Open the extracted folder in VS Code.

**Step 3\:** Open the VS Code terminal.

**Step 4\:** Run\:

```bash
node --version
```

Node.js 18 or later is recommended.

**Step 5\:** Run the tests\:

```bash
node --test
```

You should see\:

```text
tests 14
pass 14
fail 0
```

No npm packages are required.

## 4\. How one CIN is decoded

Example\:

`U74140DL2020PTC123456`

The validator processes it like this\:

| Position | Input | Interpretation |
|--------|--------|--------|
| 1 | U | Unlisted (encoded) |
| 2-6 | 74140 | Industry code |
| 7-8 | DL | Delhi |
| 9-12 | 2020 | Incorporation year |
| 13-15 | PTC | Private limited company |
| 16-21 | 123456 | ROC registration number |

**Expected validation result**

(Valid format)

- Entity type: Company
- Listing: Unlisted (as encoded)
- State: Delhi
- Incorporation year: 2020
- Company type: Private limited company
- Registered name: Unknown
- Existence: Unknown
- Current status: Unknown

Remember: this only validates the identifier's structure. It does not confirm registration with MCA.

**LLPIN limitation\:** Its implemented pattern remains provisional until we confirm an authoritative MCA specification.

---

## 5\. Next development step

The validation engine is now independent of the interface. We can connect it to the webpage later without rewriting the validation rules.

My suggested next step is to test this module with more real-world CIN and LLPIN examples before building the UI.

- `cin-llpin-validation.zip`

## Prompt:
12/28/2026, 4:19:04 PM

Now build the UI on top of the tested logic, without changing its rules. It must be clear to a first-time user with no instructions.

- A large paste box, a "Try an example" button, Check and Clear.
- A summary of valid and invalid counts.
- Results as a table on laptops and cards on phones.
- Errors that say what is wrong and highlight the bad characters.
- Sensible behaviour for empty, wrong, 1,000-line and very long single-line input.
- Clean typography, spacing and colour, readable contrast and keyboard support.

Then tell me how to run it, and list what you haven't tested.

## Response:
12/28/2026, 4:19:07 PM · gpt-6-mini

> **Inspecting validation files and archive**
>
>
> ****
>
> 
>
> **Planning the interface**
>
> I’m building a frontend around the existing validator without changing its rules. I’ll include clear input limits, per-character error highlighting, output summaries, blank-line handling, and support for up to 1,000 nonblank identifiers.
>
> **Planned the interface**
>
> 
>
> **Inspected validation files, archive, validator logic, and tests**
>
> 
>
> Worked for 11s

(UI built successfully)

Your CIN &amp; LLPIN Checker now has a complete responsive frontend connected to the existing validation engine. **The validation rules have not been changed.**

## 1\. Download the project

**cin-llpin-checker-with-ui.zip**

Complete project · HTML, CSS, JavaScript and tests

(Ready)

[Download complete project](sandbox:/mnt/data/cin-llpin-checker-with-ui.zip)

## 2\. What's included

**Large paste box**

Multiple identifiers, one per line.

**Try an example**

Preloaded sample identifiers.

**Summary**

Valid and invalid counts.

**Responsive results**

Table on desktop, cards on mobile.

**Error highlighting**

Highlights incorrect characters.

**Keyboard support**

Tab navigation and Ctrl+Enter.

## 3\. How to run it

**Step 1.** Extract the downloaded ZIP.

**Step 2.** Open the extracted folder in VS Code.

**Step 3.** Open the terminal and run\:

```bash
python -m http.server 8000
```

**Step 4.** Open your browser\:

[Open local CIN &amp; LLPIN Checker](http://localhost:8000/?utm_source=chatgpt.com)

You should see the application.

## 4\. Input handling

| Situation | Behaviour |
|--------|--------|
| Empty input | Requests an identifier |
| Blank lines | Ignored |
| Extra spaces | Trimmed |
| Lowercase | Converted to uppercase |
| 1,000 identifiers | Supported |
| More than 1,000 | Clear limit message |
| More than 200 characters per line | Rejected by existing validator |
| More than 100,000 total characters | Rejected |

## 5\. Test results

**Automated validation tests** (Passed)

# 15 / 15

Zero test failures

---

JavaScript syntax checks (Passed)

1,000-identifier batch test (Passed)

## 6\. What I haven't tested

Being transparent, these still need manual verification\:

1. Actual rendering in Chrome, Firefox and Safari.
2. Real mobile-device rendering.
3. Screen-reader accessibility.
4. Visual behaviour with 1,000 results in a browser.
5. UI rejection of 1,001 identifiers.
6. UI behaviour with extremely long pasted text.
7. GitHub Pages deployment.

The validation engine's automated tests pass, but that does not mean every browser interaction has been tested.

**Important\:** MCA registry verification is still not implemented, and LLPIN validation remains provisional.

## 7\. Your next step

Extract the ZIP, run the local server and test these three things\:

1. Click **Try an example**\.
2. Click **Check identifiers**\.
3. Check whether the results display correctly.

Tell me what appears on your screen. Then we can fix any UI issues before deploying it to GitHub Pages.

- `cin-llpin-checker-with-ui.zip`

## Prompt:
12/28/2026, 4:21:36 PM

Now build the UI on top of the tested logic, without changing its rules. It must be clear to a first-time user with no instructions.

- A large paste box, a "Try an example" button, Check and Clear.
- A summary of valid and invalid counts.
- Results as a table on laptops and cards on phones.
- Errors that say what is wrong and highlight the bad characters.
- Sensible behaviour for empty, wrong, 1,000-line and very long single-line input.
- Clean typography, spacing and colour, readable contrast and keyboard support.

Then tell me how to run it, and list what you haven't tested.

## Prompt:
12/28/2026, 4:23:00 PM

Then tell me how to run it, and list what you haven't tested.

## Response:
12/28/2026, 4:23:02 PM · gpt-6-mini

> **Inspecting uploaded files and paths**
>
>
> ****
>
> 
>
> **Inspected project files, compared schemas, and tested browser page loading**
>
> 
>
> Worked for 54s

## How to run your CIN &amp; LLPIN Checker

(Project package available)

### Step 1 - Download

[Download CIN & LLPIN Checker with UI](sandbox:/mnt/data/cin-llpin-checker-with-ui.zip)

### Step 2 - Extract

Extract the ZIP file and open the `cin-llpin-validation` folder in VS Code.

Your folder should contain\:

```text
cin-llpin-validation/
│
├── index.html
├── validator.js
├── css/
│   └── style.css
├── js/
│   └── app.js
├── tests/
│   └── validator.test.js
└── README.md
```

### Step 3 - Start the application

Open the VS Code terminal and execute\:

```bash
python -m http.server 8000
```

### Step 4 - Open in browser

Visit\:

[http://localhost:8000](http://localhost:8000/?utm_source=chatgpt.com)

You should see the checker interface.

### Step 5 - Run automated tests

Open another terminal in the project directory\:

```bash
node --test
```

**Latest verified validation test results**

# 15

Passed

# 0

Failed

# 15

Total

## What hasn't been tested?

| Test | Status |
|--------|--------|
| Validation unit tests | (Passed) |
| JavaScript syntax | (Passed) |
| 1,000 identifiers in validator | (Passed) |
| Actual browser interactions | Not verified |
| Mobile responsiveness on physical devices | Not verified |
| Firefox and Safari | Not verified |
| Screen-reader accessibility | Not verified |
| 1,000-result UI rendering | Not verified |
| 1,001-line UI rejection | Not verified |
| GitHub Pages deployment | Not tested |

**Important limitations\:**

- No MCA database connection yet.
- No confirmation of actual company existence.
- LLPIN validation remains provisional.
- No backend or login is required.

**My recommendation\:** First run it locally and test the example button, invalid-character highlighting, Clear button and mobile layout. Once these work, we can deploy it using free GitHub Pages hosting.

- `cin-llpin-checker-with-ui.zip`

## Prompt:
12/28/2026, 4:24:28 PM

Write a short README covering what it does, how to run and test it, how the parts connect, the decisions made, sources and known limitations. Only include things that are true of the code.

## Response:
12/28/2026, 4:24:35 PM · gpt-6-mini

> **Inspected code files and searched for task requirements**
>
> 
>
> **Listing and verifying container data paths**
>
>
> **Inspected container paths, project files, and validation tests**
>
> 
>
> **Searched 4 websites**
>
> 
>
> **Validating README Behavior and Edge Cases**
>
>
> **Generating README documentation for CIN/LLPIN Checker**
>
> 
>
> Worked for 33s

(README completed)

I updated the project's `README.md` based on the actual source code, without changing the validation rules.

### What's documented

1. What the application does.
2. How to run it locally.
3. How to execute automated tests.
4. How HTML, CSS, JavaScript and the validator connect.
5. Design and validation decisions.
6. Official MCA reference links.
7. Known limitations and untested areas.

The README also clearly explains that LLPIN validation is provisional and that format validation does not confirm MCA registration. MCA's official documentation describes its separate master-data lookup services. \[[MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf?utm_source=chatgpt.com#page=24); [मास्टर डेटा सेवाएँ](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html?utm_source=chatgpt.com); [CDM MCA \| Corporate Data Management Portal](https://www.mcacdm.nic.in/faq.php?utm_source=chatgpt.com)\]

### Download updated files

- [README.md](sandbox:/mnt/data/cin-llpin-validation/README.md)
- [Updated complete project ZIP](sandbox:/mnt/data/cin-llpin-checker-with-ui.zip)

**Verification**

Existing automated tests (15/15 passed)

JavaScript syntax checks (Passed)

Validation rules changed (No)

Your project now has documentation alongside its source code and tests.

- `README.md`
- `cin-llpin-checker-with-ui.zip`

## Prompt:
12/28/2026, 4:50:50 PM

Also give me a few sample inputs to paste into the live page, with the expected result for each: valid CIN, valid LLPIN, wrong length, unknown state code, lowercase with spaces, and empty input. Base the expected results on my actual code, and don't change any code.

## Response:
12/28/2026, 4:50:56 PM · gpt-6-mini

> **Inspected files to understand code dependencies**
>
> 
>
> **Inspecting validator, app, and tests**
>
>
> **Inspected validator, app, and tests**
>
> 
>
> **Listed library folders and unzipped archive files**
>
> 
>
> **Materializing and extracting ZIP contents**
>
>
> **Testing CIN Length Validation**
>
> 
>
> Worked for 24s

Here are six sample inputs based on your actual `validator.js` and live-page display logic. **No code changes are needed.**

## Sample inputs and expected results

### 1\. Valid CIN

(Valid format)

```text
L74140TN2020PLC123456
```

Expected result\:

- Format: **Valid format**
- Type: Company
- Listing: Listed (as encoded in CIN)
- State: Tamil Nadu
- Year: 2020
- Company type: Public limited company
- Errors: None

### 2\. Valid LLPIN

(Valid format (provisional rule))

```text
AAB-1234
```

Expected result\:

- Format: **Valid format (provisional rule)**
- Type: LLP
- Listing: Not applicable
- State: Unknown
- Year: Unknown
- Company type: LLP
- Errors: None

Note: Your code explicitly treats this LLPIN pattern as provisional.

### 3\. Wrong CIN length

(Invalid format)

```text
U74140DL2020PTC12345
```

Expected result\:

- Format: **Invalid format**
- Error: CIN must contain exactly 21 characters; received 20.
- Missing character position: 21.

### 4\. Unknown state code

(Invalid format)

```text
U74140ZZ2020PTC123456
```

Expected result\:

- Format: **Invalid format**
- Error: Characters 'ZZ' at positions 7-8 are not in the validator's recognized state/ROC code list.
- Highlighted positions: 7 and 8.

### 5\. Lowercase CIN with spaces

(Valid format)

Paste this exactly, including the spaces\:

```text
  u74140dl2020ptc123456
```

Expected result\:

- Format: **Valid format**
- Normalized CIN: `U74140DL2020PTC123456`
- Listing: Unlisted (as encoded in CIN)
- State: Delhi
- Year: 2020
- Company type: Private limited company
- Errors: None

Your code removes surrounding whitespace and converts lowercase letters to uppercase.

### 6\. Empty input

(Input required)

Leave the input box completely empty and click **Check identifiers**\.

Expected result\:

- Message: **Paste at least one CIN or LLPIN before checking.**
- Results section: Hidden
- No validation results displayed.

---

## Quick testing checklist

**Live page testing** /6 completed

[Reset checklist]

**Important\:** A valid format only means the identifier matches your code's format rules. It does not confirm that the company or LLP exists in the MCA registry.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)
