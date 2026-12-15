# Chapter 10: Current Liabilities — Image Generation Prompts

## 1. fig10-1.png (liability-categories)
**Used in:** Section 1 — Big Picture: Categories of Liabilities (Figure 10-1)
**Purpose:** Visual overview showing how liabilities are categorized into current vs. long-term, with contingent liabilities shown apart as potential obligations

**Prompt:**
Create a clean, professional educational infographic for a university accounting textbook showing how liabilities are categorized. Use a hierarchical layout.

**Top Level — "Liabilities" banner:**
- Splits into two main branches

**Left Branch — "Current Liabilities":**
- Color: Navy blue (#1a3a5c) header
- Covers two cards (Known Amount, Estimated Amount), shown as rounded rectangles:

  **Card 1 — "Known Amount" (blue border #1976d2):**
  - Accounts Payable (from purchases)
  - Sales Tax Payable (from sales)
  - Unearned Revenue (from customer advances)
  - Short-Term Notes Payable (from issuing notes)
  - Income Tax Payable
  - Current Portion of Long-Term Debt

  **Card 2 — "Estimated Amount" (orange border #e65100):**
  - Bonus Plans
  - Vacation Pay
  - Health & Pension Benefits
  - Warranties

  **Card 3 — "Contingent" (dashed purple border #7b1fa2), apart from the tree under its own purple banner "Potential Obligations", no arrow from "Liabilities":**
  - Lawsuits
  - Depends on a future event
  - Recorded only if the loss is probable and can be reasonably estimated

**Right Branch — "Long-Term (Non-Current) Liabilities":**
- Color: Gray (#607d8b) header
- Items: Notes Payable, Mortgage Payable, Bonds Payable
- Label: "Covered in Chapter 11"

Below the cards, show three key questions:
1. How will the business settle it?
2. How do we calculate interest?
3. How and when do we record?

Style: White background, clean sans-serif font (Helvetica), subtle drop shadows on cards. Professional textbook quality. 900×550px landscape.

---

## 2. fig10-2.png (notes-payable-timeline)
**Used in:** Section 2.5 — Short-Term Notes Payable, Example 2 (Figure 10-2)
**Purpose:** Timeline showing a note payable that spans two accounting periods with interest accrual at year-end

**Prompt:**
Create a professional educational timeline diagram for a university accounting textbook showing a note payable that spans two accounting periods with interest accrual at year-end.

Show a horizontal timeline from November 2027 to April 2028:

**Point 1 — "Nov. 1, 2027" (left):**
- Label: "Borrow $12,000 at 9% for 5 months"
- Entry box: "Dr. Cash 12,000 / Cr. Notes Payable 12,000"

**Point 2 — "Dec. 31, 2027" (middle, highlighted with dashed vertical line):**
- Label: "YEAR-END: Accrue 2 months interest"
- Calculation: "$12,000 × 9% × 2/12 = $180"
- Entry box: "Dr. Interest Expense 180 / Cr. Interest Payable 180"
- Visual emphasis on the period boundary

**Point 3 — "Apr. 1, 2028" (right):**
- Label: "MATURITY: Pay note + total interest $450"
- Show split: "$180 (2027) + $270 (2028) = $450 total interest"
- Entry box showing four lines: "Dr. Notes Payable 12,000 / Dr. Interest Payable 180 / Dr. Interest Expense 270 / Cr. Cash 12,450"

Color-code the two accounting periods:
- 2027 portion (Nov-Dec): Light blue shading
- 2028 portion (Jan-Mar): Light green shading

Style: Navy blue (#1a3a5c) primary color, white background, clean sans-serif font. Timeline line should be prominent. 900×400px landscape.

---

## 3. fig10-3.png (warranty-process)
**Used in:** Section 3.3 — Warranties (Figure 10-3)
**Purpose:** Flowchart showing the two stages of warranty accounting: the estimate in the period of the sale and the claim honored later

**Prompt:**
Create a professional educational flowchart for a university accounting textbook showing the two stages of warranty accounting. Show two stages connected by a timeline arrow.

**Stage 1 — "In the Period of the Sale" (left side, blue #1976d2):**
- Icon: Sales/receipt icon
- Label: "Estimate & Record"
- Journal entry box: "Dr. Warranty Expense 1,600 / Cr. Warranty Liability 1,600"
- Annotation: "Based on past data (4% × $40,000 sales)"
- Callout: "MATCHING PRINCIPLE — expense matches the period of revenue"

**Arrow connecting stages:**
- Label: "Time passes... customer discovers defect"

**Stage 2 — "When Claims Are Honored" (right side, orange #e65100):**
- Icon: Return/exchange icon
- Label: "Reduce Liability"
- Journal entry box: "Dr. Warranty Liability 850 / Cr. Merchandise Inventory 850"
- Annotation: "Replacement goods that cost $850"
- Callout: "NO NEW EXPENSE — the estimate already covers it"

Below both stages, show a comparison:
- Stage 1: "Income Statement affected (expense recorded)"
- Stage 2: "Income Statement NOT affected / Warranty Liability left: $1,600 − $850 = $750"

Style: Navy blue (#1a3a5c) primary, white background, clean sans-serif font, rounded boxes with subtle shadows. 900×450px landscape.

---

## 4. fig10-4.png (contingency-decision)
**Used in:** Section 4 — Contingent Liabilities (Figure 10-4)
**Purpose:** Decision flowchart for determining how to report a contingent liability

**Prompt:**
Create a professional educational decision flowchart for a university accounting textbook showing how to determine the reporting treatment for a contingent liability.

**Start box (top center):**
- "Contingent Liability Exists"

**Decision 1 — "How likely is the loss?"**
- Three branches:

**Branch 1 — "Remote" (green #4caf50):**
- Result: "Generally, No Action"
- Generally, no entry or disclosure is needed

**Branch 2 — "Reasonably Possible" (orange #ff9800):**
- Result: "Disclose in Notes Only"
- Describe the contingency, and give an estimate of the possible loss or say why it cannot be estimated
- No journal entry

**Branch 3 — "Probable" (red #e53935):**
- Leads to Decision 2: "Can the amount be reasonably estimated?"
  - **No:** "Disclose in Notes Only" (describe the contingency, and say why the amount cannot be estimated; no journal entry)
  - **Yes:** "RECORD the Loss and the Liability"
    - Show entry: "Dr. Loss / Cr. Liability"
    - Disclose the accrual when needed to explain the financial statements
    - Highlight this outcome with a bold border

Style: Navy blue (#1a3a5c) primary, white background. Use traffic-light colors (green/orange/red) for the three likelihood levels. Clean diamond shapes for decisions, rounded rectangles for outcomes. Sans-serif font. 900×500px landscape.

---

## 5. fig10-5.png (times-interest-earned)
**Used in:** Section 5 — Times-Interest-Earned Ratio (Figure 10-5)
**Purpose:** Bar chart comparing Larkmont Beverage's times-interest-earned ratio across two years

**Drawn by code, not by an image tool:** `video/acct2101/textbook_v2/ch10fig/draw_chart.py` (a chart's numbers must be exact). It reads net income, income tax expense and interest expense from this chapter's table and shows:
- Two bars: 9.00 times (2025) and 6.40 times (2026); a dashed line at 1.00: "Below this line, EBIT is less than interest expense"
- A small table: EBIT $9,900 → $11,200 (+13%); interest expense $1,100 → $1,750 (+59%); "Interest expense grew faster than EBIT"
- A band: "EBIT = net income + income tax expense + interest expense"
