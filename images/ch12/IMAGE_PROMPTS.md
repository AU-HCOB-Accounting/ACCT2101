# Chapter 12: Long-Term Liabilities — Image Generation Prompts

## 1. fig12-1.png (long-term-liabilities-overview)
**Used in:** Section 1 — What Are Long-Term Liabilities? (Figure 12-1)
**Purpose:** Visual overview of the three types of long-term liabilities

**Prompt:**
Create a clean, professional educational infographic for a university accounting textbook showing three types of long-term liabilities. Use a horizontal layout with three rounded-rectangle cards side by side, connected at the top by a banner labeled "Long-Term Liabilities."

**Card 1 — Bonds Payable:**
- Icon: a certificate/bond document icon
- Color: Dark navy (#1a3a5c) header
- Bullet points:
  - "Issued to many investors"
  - "Par (face) value + coupon rate"
  - "Periodic interest payments"
  - "Principal repaid at maturity"
  - "Used to raise large capital"

**Card 2 — Long-Term Notes Payable:**
- Icon: a promissory note/document with pen icon
- Color: Blue (#1976d2) header
- Bullet points:
  - "Direct borrowing from lender"
  - "Usually one creditor (e.g., bank)"
  - "Installment or lump-sum repayment"
  - "Generally unsecured"

**Card 3 — Mortgages Payable:**
- Icon: a house/building with key icon
- Color: Gold/amber (#d4a84b) header
- Bullet points:
  - "Secured by specific property"
  - "Fixed periodic payments"
  - "Long terms (15–30 years)"
  - "Lender can seize property if default"

Bottom label: "All reported in the Long-Term Liability section of the Balance Sheet"

Style: White background, clean sans-serif font (like Helvetica), subtle drop shadows on cards, no decorative elements. Professional textbook quality. 860px wide, ~380px tall.

---

## 2. fig12-2.png (notes-payable-amortization)
**Used in:** Section 3 — Long-Term Notes Payable (Figure 12-2)
**Purpose:** Visual showing how each notes payable payment is allocated between principal and interest

**Prompt:**
Create a professional educational stacked bar chart for a university accounting textbook showing how each notes payable payment is allocated between principal and interest.

Show 4 vertical stacked bars (one per year: 2027, 2028, 2029, 2030), each representing a total annual payment:
- **Blue portion** (#1a3a5c): Principal payment ($5,000 each year — constant)
- **Red/coral portion** (#e57373): Interest expense (decreasing: $1,200, $900, $600, $300)

Above each bar, show the total payment amount: $6,200, $5,900, $5,600, $5,300.

X-axis: Year labels (Dec. 31, 2027 through Dec. 31, 2030)
Y-axis: Dollar amount ($0 to $7,000)

Add a legend: Blue = Principal ($5,000 constant), Red = Interest (decreasing)
Add an annotation arrow pointing to the decreasing red portions with text: "Interest decreases as balance shrinks"

Below the chart, show the outstanding balance at each point: $20,000 → $15,000 → $10,000 → $5,000 → $0

Style: Clean chart on white background, sans-serif font, navy blue and coral red color scheme. 860px wide, ~450px tall.

---

## 3. fig12-3.png (mortgage-payment-breakdown)
**Used in:** Section 4 — Mortgages Payable (Figure 12-3)
**Purpose:** Area chart or stacked visualization showing how fixed mortgage payments shift from interest-heavy to principal-heavy
**Redrawn 2026-12-11 from code** (matplotlib, computed from the chapter's $100,075 loan at 6% with 360 payments of $600.00, the last $600.22) so the curve and the labels are exact. The numbers below were corrected to match.

**Prompt:**
Create a professional educational area chart for a university accounting textbook showing how fixed mortgage payments shift from interest-heavy to principal-heavy over 30 years.

Show a stacked area chart spanning payments 1–360 (x-axis) where the total height is the fixed monthly payment, $600.00 (only the last payment, number 360, is $600.22):
- **Bottom area (red/coral #e57373)**: Interest portion — starts very large (~$500) and gradually decreases to near $0
- **Top area (green #4caf50)**: Principal portion — starts very small (~$100) and gradually increases to ~$600

Key visual features:
- The crossover point (where interest ≈ principal, about $300 each) is at payment 222 (about 18.5 years): mark it with a dashed vertical line. Also mark payment 180 (interest ≈ $357, principal ≈ $243) and payment 1 (interest $500.38, principal $99.62)
- Left side label: "Early payments: mostly interest"
- Right side label: "Later payments: mostly principal"

X-axis: Payment number (1, 60, 120, 180, 240, 300, 360)
Y-axis: Dollar amount ($0 to $650)
Top edge at $600.00 (rising to $600.22 at payment 360)

Legend: Red = Interest, Green = Principal

Style: Clean chart on white background, sans-serif font. Professional textbook quality. 860px wide, ~400px tall.

---

## 4. fig12-4.png (debt-equity-ratio)
**Used in:** Section 6 — Debt to Equity Ratio (Figure 12-4)
**Purpose:** Infographic showing the debt to equity ratio formula and interpretation

**Prompt:**
Create a professional educational infographic for a university accounting textbook showing the debt to equity ratio formula, interpretation, and example.

**Top section — Formula:**
- Large formula display: "Total Liabilities ÷ Total Equity"
- Subtitle: "Measures Financial Leverage"

**Middle section — Interpretation Scale:**
- A horizontal scale/gauge from 0 to 5+
- Below 1.0 marked in green: "More equity than debt (lower risk)"
- At 1.0 marked with a bold line: "Equal debt and equity"
- Above 1.0 marked in orange→red gradient: "More debt than equity (higher leverage)"

**Bottom section — PepsiCo Example (two side-by-side boxes):**
- Box 1 (2021): Total Liabilities $76,226M ÷ Total Equity $16,151M = **4.72**
- Box 2 (2020): Total Liabilities $79,366M ÷ Total Equity $13,552M = **5.86**
- Arrow between them with text: "Improved — less reliance on debt"

**Side note callout:**
"A high ratio is common in capital-intensive industries. Always compare within the same industry."

Style: Navy blue (#1a3a5c) primary color, white background, clean sans-serif font, subtle shadows. 860px wide, ~500px tall.

---

## 5. fig12-5.png (bond-life-timeline)
**Used in:** Section 2 — Visualizing the Bond's Life (Figure 12-5)
**Purpose:** Timeline showing cash flows over a bond's life from issuance through periodic interest payments to maturity

**Prompt:**
Create a clean, professional educational timeline diagram for a university accounting textbook showing the cash flows over a bond's life.

Show a horizontal timeline with 5 labeled points connected by a thick navy line:

**Point 1 — "Issuance" (left end, large red dot):**
- Label above: "Issuance"
- Label below: "Receive $10M"
- Arrow pointing DOWN into the timeline (cash inflow)

**Point 2 — "Period 1" (small navy dot):**
- Label above: "Period 1"
- Label below: "Pay $600K"
- Arrow pointing UP from the timeline (cash outflow)

**Point 3 — "Period 2" (small navy dot):**
- Label above: "Period 2"
- Label below: "Pay $600K"
- Arrow pointing UP

**Point 4 — "…" (small navy dot):**
- Label above: "…"
- Label below: "Pay $600K"
- Arrow pointing UP

**Point 5 — "Maturity" (right end, large red dot):**
- Label above: "Maturity"
- Label below: "Pay $10.6M" with sub-label "(Principal $10M + Final Interest $600K)"
- Arrow pointing UP (largest arrow)

Color-code the cash flows:
- Green arrow for inflow (issuance)
- Red arrows for outflows (interest + maturity)

Style: White background, clean sans-serif font (Helvetica), navy blue (#1a3a5c) timeline, generous spacing between nodes so labels don't overlap. Professional textbook quality. 860px wide, ~300px tall.
