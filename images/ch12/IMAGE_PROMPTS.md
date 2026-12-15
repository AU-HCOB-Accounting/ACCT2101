# Chapter 12: Stockholders' Equity — Image Generation Prompts

## 1. fig12-1.png (stockholders-equity-overview)
**Used in:** Opening Section — Two Components of Stockholders' Equity (Figure 12-1)
**Purpose:** Visual overview showing how stockholders' equity splits into contributed capital and earned capital

**Prompt:**
Create a clean, professional educational diagram for a university accounting textbook showing how stockholders' equity splits into contributed capital and earned capital. Show the Accounting Equation at the top: A = L + SE, with SE highlighted.

Below, show SE splitting into two main branches with connecting lines:

**Branch 1 — Contributed Capital (Paid-in Capital):**
- Box with blue header (#1a3a5c)
- Content: "Amounts received from stockholders for stock"
- Sub-items: "Common Stock", "Preferred Stock", "Paid-in Capital in Excess of Par"
- Label: "Externally Generated"

**Branch 2 — Earned Capital (Retained Earnings):**
- Box with gold header (#d4a84b)
- Content: "Equity earned by profitable operations, not distributed as dividends"
- Formula inside: "End R/E = Beg R/E + Net Income − Dividends"
- Label: "Internally Generated"

Style: White background, clean sans-serif font (Helvetica), subtle drop shadows on boxes, navy blue (#1a3a5c) primary color. Professional textbook quality. 900px wide, ~450px tall.

---

## 2. fig12-2.png (corporation-characteristics)
**Used in:** Section 1 — Characteristics of a Corporation (Figure 12-2)
**Purpose:** Visual summary of the seven key characteristics of corporations

**Prompt:**
Create a clean, professional educational infographic for a university accounting textbook showing the seven key characteristics of a corporation. Use a circular or hub-and-spoke layout with "CORPORATION" in a central circle (navy blue #1a3a5c background, white text).

Seven spokes radiate outward to rounded-rectangle cards:

1. **Separate Legal Entity** — icon: building with shield
2. **One or More Stockholders** — icon: group of people; "Ownership can be shared by many stockholders."
3. **Limited Liability** — icon: shield with checkmark; "Stockholders generally have limited liability for corporate debts."
4. **No Mutual Agency** — icon: handshake with X; "Stock ownership alone gives no authority to sign contracts for the corporation."
5. **Indefinite Life** — icon: infinity symbol
6. **Double Taxation** — icon: two dollar signs; "A C corporation's earnings distributed as dividends may be taxed twice."
7. **Capital Accumulation** — icon: stack of coins

Each card has a one-line description below the title. Cards 1-5 use blue (#1a3a5c) headers (advantages). Card 6 uses red (#c0392b) header (disadvantage). Card 7 uses blue.

Style: White background, clean sans-serif font, subtle shadows. Navy blue primary (#1a3a5c). 900px wide, ~500px tall.

---

## 3. fig12-3.png (stock-issuance-summary)
**Used in:** Section 3 — Summary of Stock Issuance Methods (Figure 12-3)
**Purpose:** Side-by-side comparison of how different types of stock issuance are recorded

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch12fig/draw_charts.py` (account names and amounts must be exact). It computes the amounts from the chapter's facts, checks them against the page, and shows:
- Common Stock at Par Value: Dr Cash / Cr Common Stock, both par × shares; "Credit the entire amount received to Common Stock."
- Common Stock at a Premium: Dr Cash (issue price × shares) / Cr Common Stock (par × shares) / Cr APIC—Common (premium × shares), the last line on gold; "For par value stock, credit Common Stock at par and credit the premium to APIC."
- No-Par Stock Without a Stated Value: Dr Cash / Cr Common Stock, both the entire amount; "Credit the entire amount received to Common Stock."
- Preferred Stock at a Premium: Dr Cash / Cr Preferred Stock (par × shares) / Cr APIC—Preferred (premium × shares); "Annual dividend preference per share = 8% × $25 par = $2"

---

## 4. fig12-4.png (dividend-process-flow)
**Used in:** Section 4 — The Dividend Process (Figure 12-4)
**Purpose:** Timeline showing the three dividend dates with their journal entries and effects

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch12fig/draw_charts.py` (account names and amounts must be exact). It computes the amounts from the chapter's facts, checks them against the page, and shows:
- Title: "Quillstone's Common Dividend Only: $1,340"
- Declaration Date (May 1): Dr Cash Dividends $1,340 / Cr Dividends Payable—Common $1,340; assets no change, liabilities increase, equity decrease
- Date of Record (May 15): "No journal entry"; "Identifies the stockholders entitled to the dividend"
- Payment Date (May 30): Dr Dividends Payable—Common $1,340 / Cr Cash $1,340; assets decrease, liabilities decrease, equity no change
- A band: "Net effect of the common dividend — Cash and Retained Earnings each decrease by $1,340."

---

## 5. fig12-5.png (eps-calculation)
**Used in:** Section 5 — EPS Calculation (Figure 12-5)
**Purpose:** Step-by-step visual showing EPS formula with the Tolliver's example

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch12fig/draw_charts.py` (account names and amounts must be exact). It computes the amounts from the chapter's facts, checks them against the page, and shows:
- Step 1, the formula: Basic EPS = (Net Income − Preferred Dividends for the period) ÷ Weighted-average common shares outstanding, with "Earnings available to common stockholders" pointing to the numerator and "Each share is weighted by the portion of the year it was outstanding" to the denominator
- Step 2, "Simplified Average for This Example": (198M + 182M) ÷ 2 = 190M shares
- Step 3: ($722M − $0) ÷ 190M = $3.80 per share; "Tolliver's estimated EPS for fiscal 2026 is $3.80 per common share."
- Interpretation tips: compare EPS with prior years and ask why it changed; compare EPS growth with industry peers; consider the stock price (the P/E ratio, in later courses)

---

