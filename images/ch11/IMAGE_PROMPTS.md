# Chapter 11: Long-Term Liabilities — Image Generation Prompts

## 1. fig11-1.png (long-term-liabilities-overview)
**Used in:** Section 1 — What Are Long-Term Liabilities? (Figure 11-1)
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
  - "Used to raise a large total amount"

**Card 2 — Long-Term Notes Payable:**
- Icon: a promissory note/document with pen icon
- Color: Blue (#1976d2) header
- Bullet points:
  - "Direct borrowing from lender"
  - "Usually one creditor (e.g., bank)"
  - "Installment or lump-sum repayment"
  - "May be secured or unsecured"

**Card 3 — Mortgages Payable:**
- Icon: a house/building with key icon
- Color: Gold/amber (#d4a84b) header
- Bullet points:
  - "Secured by real property"
  - "Often repaid in fixed monthly installments"
  - "Often 15–30 years"
  - "The lender may foreclose if the borrower defaults"

Bottom label: "Report the current portion under current liabilities and the remainder under long-term liabilities."

Style: White background, clean sans-serif font (like Helvetica), subtle drop shadows on cards, no decorative elements. Professional textbook quality. 860px wide, ~380px tall.

---

## 2. fig11-2.png (notes-payable-amortization)
**Used in:** Section 3 — Long-Term Notes Payable (Figure 11-2)
**Purpose:** Visual showing how each notes payable payment is allocated between principal and interest

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch11fig/draw_charts.py` (a chart's numbers must be exact). It computes every number from the chapter's facts, checks it against the page, and shows:
- Four stacked bars, December 31 of 2028 to 2031: principal $6,000 each (blue), interest $1,920, $1,440, $960, $480 (orange), totals $7,920, $7,440, $6,960, $6,480
- The balance after each payment: $18,000, $12,000, $6,000, $0
- A band: "Interest is 8% of the beginning balance, so it falls as the balance falls."

---

## 3. fig11-3.png (mortgage-payment-breakdown)
**Used in:** Section 4 — Mortgages Payable (Figure 11-3)
**Purpose:** Area chart or stacked visualization showing how fixed mortgage payments shift from interest-heavy to principal-heavy

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch11fig/draw_charts.py` (a chart's numbers must be exact). It computes every number from the chapter's facts, checks it against the page, and shows:
- The 360 payments of Quillstone Learning's mortgage, interest (orange) below principal (blue); regular monthly payment $839.06
- A mark at payment 250, where principal first exceeds interest ($418.87 and $420.19)
- A band: the first payment ($750.00 and $89.06) and the final payment ($835.48: $5.19 and $830.29)

---

## 4. fig11-4.png (debt-equity-ratio)
**Used in:** Section 6 — Debt to Equity Ratio (Figure 11-4)
**Purpose:** The debt to equity ratio: formula, how to read it, and Larkmont Beverage's two years

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch11fig/draw_charts.py` (a chart's numbers must be exact). It computes every number from the chapter's facts, checks it against the page, and shows:
- The formula, Total Liabilities ÷ Total Equity: "How many dollars of liabilities a company has for each dollar of equity"
- Three readings for companies with positive equity: below 1, equal to 1, above 1
- Larkmont Beverage (dollars in millions): December 31, 2025, $72,600 ÷ $12,100 = 6.00; December 31, 2026, $70,200 ÷ $15,600 = 4.50; "The ratio fell from 6.00 to 4.50"
- A band: "Debt levels differ across industries, so compare a company with similar businesses."

---

## 5. fig11-5.png (bond-life-timeline)
**Used in:** Section 2 — Visualizing the Bond's Life (Figure 11-5)
**Purpose:** Timeline showing cash flows over a bond's life from issuance through periodic interest payments to maturity

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch11fig/draw_charts.py` (a chart's numbers must be exact). It computes every number from the chapter's facts, checks it against the page, and shows:
- The issuer's cash flows on $8,000,000 of five-year, 5% bonds issued at par: + $8,000,000 at issuance, − $400,000 at the end of years 1 to 4, − $8,400,000 at maturity
- A band: "Paid at maturity: $8,000,000 principal + $400,000 final interest = $8,400,000"
