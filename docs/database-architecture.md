# Database Architecture

## Scope and status

This is the reviewed conceptual architecture for a future schema. It does not define SQL, create tables, migrations, RLS policies, or application financial operations. Schema and policy implementation must wait until the decisions at the end of this document are confirmed.

## 1. Design principles

- **Single-owner access:** Supabase Auth owns credentials. An application profile is tied to the authenticated user. Every business record has a trustworthy owner relationship, and related records must belong to that same owner. The client never chooses its authoritative owner ID.
- **Double-entry source of truth:** Every recognized financial event is posted to a central, double-entry journal. Operational modules explain the event; they are not independent sources for financial totals.
- **Integer paise:** Store every monetary amount as a non-negative integer number of paise in PostgreSQL `BIGINT`. Do not store rupee amounts, use floating-point types, or mix decimal-rupee and paise representations.
- **Exact input conversion:** Accept rupee amounts as validated decimal text with at most two fractional digits. Convert the whole-rupee portion to paise using integer arithmetic, pad the fractional portion to two digits, and combine them. For example, `"1234.56"` becomes `123456` paise. Reject excess precision, invalid signs/separators, and malformed input rather than rounding user input.
- **Overflow protection:** The signed PostgreSQL `BIGINT` maximum is `9223372036854775807` paise. Server-side validation must use `BigInt` (or equivalent exact arithmetic), enforce the allowed range before every write, and check aggregate/narrowing operations too. Keep values as `bigint` or base-10 strings across JavaScript/PostgreSQL boundaries; never convert paise to JavaScript `number`. Database functions must repeat range and balance checks because client validation is not trusted.
- **Rupee formatting:** To display paise, divide by `100` using integer arithmetic, format the whole rupee amount with Indian grouping, and append the two-digit paise remainder. For example, `123456` paise displays as `₹1,234.56`. Format signed account balances with a separate sign and absolute paise amount. Do not convert to floating point and do not round during display.
- **Actual calendar dates:** Preserve financial dates as calendar `DATE` values. Do not timezone-shift a transaction date. Timestamps such as `created_at` and `posted_at` are separate audit metadata.
- **Preserved history:** Posted financial entries cannot be silently edited or deleted. Correct them with linked reversals and replacement entries; retain their original dates and audit history.
- **No client-side authority:** The browser uses only the public anon key with RLS. Session validation, ownership checks, and all financial posting run through authorized server-side operations or secure database functions.

## 2. Complete module map

The modules below retain all 23 proposed areas. Names in code font are conceptual entity names, not implemented database tables.

| # | Module | Purpose and principal relationships |
| --- | --- | --- |
| 1 | Owner and user profiles | A profile is associated with a Supabase Auth user. Profiles own business records and identify actors in audit logs. Owner-only access does not require public registration. |
| 2 | Financial accounts | Separate records for each bank account and each cash-in-hand account. Each maps to its own asset account in the chart of accounts and is referenced by journal postings. |
| 3 | Central financial ledger | Double-entry model comprising `chart_of_accounts`, `journal_entries`, and `journal_lines`. Source records reference their posted journal entry; journal lines may reference projects and financial accounts. |
| 4 | Financial years | Indian financial-year boundaries derived from the accounting date of a posted journal entry. Reports select a year; the selected year never rewrites transaction dates. |
| 5 | Projects | Owner-scoped railway construction projects. Related to project expenses, receipts, staff assignments, material issues, labour, and railway bills. |
| 6 | Project expenses | Dated project cost details and supporting documents, linked to their recognizing journal entry and, where relevant, a purchase invoice or labour record. |
| 7 | Project receipts | Project-related receipts linked to their journal entry and optionally allocated to one or more railway bills. Partial receipts are supported. |
| 8 | Staff | Owner-scoped staff records related to dated attendance, historical project assignments, accrued salary records, and salary payments. |
| 9 | Staff attendance | Dated attendance records related to staff and optionally a project assignment. Attendance is evidence of work, not a payment or cash movement. |
| 10 | Staff project assignments | Dated staff-to-project relationships. Preserve prior assignments when a person moves between projects. |
| 11 | Labour records | Dated work and wage details for labourers, linked to the relevant project and attendance/work records where applicable. Wages earned/accrued are distinct from wages paid. |
| 12 | Labour payments | Dated payments against labour obligations, linked to their journal entry and allocated to one or more labour records. Partial payments and outstanding wages are supported. |
| 13 | Materials | Owner-scoped material catalogue with units of measure and identifiers used by invoice items and inventory movements. |
| 14 | Inventory transactions | Dated receipts, issues, returns, wastage, transfers, and adjustments. Link to source invoices and destination projects where applicable; inventory costing follows the policy in section 6. |
| 15 | Vendors | Owner-scoped supplier records related to purchase invoices, credit notes, and vendor payments. |
| 16 | Purchase invoices | Supplier documents linked to a vendor and optionally a project. A posted invoice records its liability and the correct inventory/direct-cost treatment exactly once. |
| 17 | Purchase invoice items | Invoice lines linked to a purchase invoice and, for stock, to materials. Store quantities and units separately from exact paise amounts; classify stock versus direct-to-project purchases. |
| 18 | Vendor payments | Dated payments linked to a vendor, financial account, and journal entry. Allocation relationships support partial payments, one payment across invoices, and unapplied amounts. |
| 19 | Railway bills | Project-linked customer bills with distinct submitted, certified, and paid/partially paid states. Bill recognition and receipts are separate events. |
| 20 | Railway bill deductions | Individual itemized deductions linked to a railway bill, each retaining type, date/reference, exact amount, and an explicit accounting classification. |
| 21 | Household expenses | Owner-scoped household records kept outside project expenses and project profitability. Business-funded personal withdrawals are owner drawings, not project costs. |
| 22 | Office expenses | Business-overhead records linked to their recognizing journal entry and optionally to a vendor/document. Distinct from project and household expenses. |
| 23 | Audit logs | Append-oriented actor, action, target, and time records for sensitive changes. Must not contain credentials, tokens, or unnecessary sensitive payloads. |

## 3. Proposed entities and relationships

### Owner and operational records

- Supabase Auth user ID anchors the owner profile. Owner-scoped financial accounts, projects, staff, materials, vendors, bills, expenses, and related records resolve to that profile.
- Related IDs must not be accepted merely because a client submitted them. The server/database must verify that the source, project, vendor, account, invoice, payment, material, and owner relationships are consistent.
- Project expenses, project receipts, project assignments, material issues, labour, and railway bills may refer to a project. Household expenses must not have a project relationship. Office expenses remain business overhead.
- A purchase invoice belongs to one vendor and has multiple invoice items. Items may identify a material and a project/direct-cost classification. Supplier payments relate to vendors and are allocated to invoices.
- A railway bill belongs to a project and has multiple possible deduction records and receipts. Staff may have multiple dated assignments and attendance records. Material movements refer to a material and, when applicable, a source document and destination project.

### Chart of accounts and financial accounts

`chart_of_accounts` defines owner-specific posting accounts and their classifications. The chart must be capable of representing:

- Assets: each individual bank account, each cash-in-hand account, accounts receivable, inventory, supplier advances, recoverable income-tax TDS/GST TDS, other tax credits, and any other confirmed tax receivables.
- Liabilities: accounts payable, customer advances where applicable, GST/TDS payable, accrued salaries, accrued labour wages, and other confirmed tax liabilities.
- Equity: opening balance/equity, owner capital, and owner drawings (a contra-equity account).
- Income: project income and other CA-approved income classifications.
- Expenses: project expenses, staff salary expenses, labour expenses, office expenses, inventory wastage/adjustment losses, and other approved costs.

`financial_accounts` represents the actual bank/cash accounts the owner uses; it is not interchangeable with the chart of accounts. Support multiple bank accounts and distinct cash accounts. Each maps to its own appropriate asset leaf in the chart. A journal line references its chart account and, for bank/cash activity, the specific financial account/subledger record.

## 4. Double-entry accounting model

### Conceptual journal entities

- **`journal_entries`:** Each entry contains an owner, actual accounting date, description, source module and source record, posting status, creation timestamp, posting timestamp, and optional reversal reference. A source-module/source-record pair is only conceptual until the final schema chooses a referentially safe design (for example, source-specific references or a validated source registry); do not rely on unchecked polymorphic IDs.
- **`journal_lines`:** Each line contains its journal-entry reference, chart-of-accounts reference, debit amount in paise, credit amount in paise, optional project reference, appropriate description, and the specific financial account reference when it affects bank/cash.
- **`chart_of_accounts`:** Defines the account each journal line debits or credits, including the classifications above. Control accounts such as receivables/payables must reconcile to their source-document subledgers.

### Posting invariants

1. A posted entry has at least two lines and total debit paise exactly equals total credit paise.
2. Debit and credit values are non-negative. A line has one positive side and one zero side; it never has both a debit and credit amount simultaneously.
3. Balancing is an entry-level invariant, so it cannot be enforced by a row-only `CHECK`. An authorized database function/trigger or equivalent atomic server-side posting boundary must validate the complete entry before changing its status to posted.
4. All journal lines, the posting status, and associated source-record changes are written atomically. A partial journal entry must never become visible as posted.
5. A posted entry and its lines are immutable to ordinary application operations. Corrections are new, linked reversal and replacement entries; retain the original posting and source history.
6. Account balances are derived from posted journal lines only. Draft, voided, and unposted entries do not affect balances. Do not persist a separately mutable “current balance” as an independent source of truth.
7. Financial amounts in every journal line and source module use integer paise consistently. Rates and quantities are not monetary amounts, but still require exact, documented precision.

### Account balance direction and required categories

Use the agreed debit/credit account nature for reporting balances; a bank-to-cash transfer debits cash and credits the originating bank account. Project receipts, vendor invoices, payments, salary accruals, taxes, and other events use balanced entries whose account classification is approved before implementation. Do not infer that every debit/credit is income or expense.

### Opening balances

The owner can enter opening bank balance(s), opening cash-in-hand balance(s), and a single opening date. On that date, create a balanced opening journal entry: debit each applicable bank/cash asset account for its entered opening balance and credit the opening balance/equity account for the exact total. Zero balances need no zero-value journal line. If an account is overdrawn or has a credit balance, its opening side and equity treatment require explicit review rather than accepting a misleading positive asset. Opening entries are posted atomically and remain auditable.

### Transfers and drawings

- A bank withdrawal into cash debits the destination cash account and credits the source bank account in one balanced transfer entry. It changes neither income nor expenses.
- A personal/household withdrawal from business bank or cash debits owner drawings (equity/contra-equity) and credits that business financial account. It reduces business funds but is not a project expense and is excluded from project profitability. A later household classification must not reclassify that withdrawal as a business project cost.

## 5. Payment allocation model

Use dated payment records and allocation relationships rather than a single payment field on an invoice.

- One invoice can have multiple partial payments; one payment can be allocated across multiple invoices. Each allocation is exact paise, belongs to the same owner/vendor as its payment and invoice, and cannot exceed the payment’s available amount or the invoice’s allocatable open amount.
- Sum of allocations cannot exceed the payment amount. An amount left unallocated remains explicitly unapplied rather than being silently lost or forced onto an invoice. A supplier prepayment/unapplied amount is classified as a vendor advance (or another CA-approved balance-sheet account), not an expense. It can be allocated later without another cash posting.
- An invoice’s outstanding payable is derived from its posted payable amount, valid adjustments/credit notes, and allocations. A vendor payment debits the payable for the allocated amount and credits the paid-from account; it does not recognize the invoice expense again.
- Invoice expense/inventory recognition occurs once, when its approved recognition event is posted. Paying the invoice settles the liability, not the expense.
- Apply equivalent allocation rules to railway bills and receipts: a bill can receive multiple partial receipts; one receipt can settle multiple bills; any unapplied receipt is retained as an explicit customer advance/unapplied balance until allocated. Receipt allocation does not recognize revenue a second time.
- Apply the same payment-versus-obligation distinction to salary and labour: calculate/accrue the gross obligation separately from payments. Outstanding salary or wages are derived from accrued obligations less valid payment allocations.

## 6. Inventory accounting model

Use **moving weighted-average cost** as the recommended valuation method, calculated per owner/material/stock location (the stock-pool boundary must be confirmed). Keep quantities in exact documented units. Calculate weighted costs using exact arithmetic, round an issued transaction to whole paise under one agreed rule, and retain/reconcile residual paise so repeated issues cannot create unexplained inventory value. Never use floating point.

### A. Stock-based purchase

1. Record the supplier purchase invoice and its items, linked to the vendor and any relevant project.
2. Record the physical inventory receipt, linked to the invoice/item and the material/location. Match invoiced and received quantities; define treatment for goods received before an invoice and invoice/receipt differences.
3. Increase stock once and value it under the weighted-average policy. The payable and inventory asset must be recognized once even when invoice and receipt processing are separate; any goods-received-not-invoiced clearing treatment requires CA review.
4. On issue to a project, reduce stock and recognize project cost once: debit that project’s expense and credit inventory using the issue’s weighted-average cost.

### B. Direct-to-project purchase

1. Record the purchase invoice item as direct-to-project and link it to the project.
2. Recognize the project expense once on the approved purchase/invoice event, with the corresponding payable/payment accounting.
3. Do not also increase inventory or post an expense when the material’s usage is recorded. If an operational usage record is needed, mark it as non-posting evidence so it cannot create a second expense or reduce nonexistent stock.

### Returns, wastage, transfers, and adjustments

- Supplier returns/credit notes reverse the appropriate inventory/payable effects and link back to their original purchase/receipt.
- Returns from a project reverse or restore the original issue/cost consistently; do not create unexplained income.
- Wastage reduces inventory and posts an explicitly classified loss/expense, with project attribution where applicable.
- A transfer between locations changes stock location and carries its value; it is not a purchase or expense.
- Stock adjustments require a reason, date, authorization, and an appropriate gain/loss posting. Preserve the original movement and audit trail.
- Each movement must have a clear source, destination, quantity, and valuation effect. A stock purchase and the later issue of that same stock must not both be counted as project expense.

## 7. Railway bill accounting model

Keep bill submission, certification, and payment as distinct dated events and states. A bill belongs to a project; a certified amount may differ from the submitted amount. Revenue-recognition timing, tax treatment, and the accounting date for each event require CA review.

Each deduction is an individual record with a type, exact paise amount, reference/date, and explicit accounting classification. Preserve, at minimum:

- Income-tax TDS.
- GST TDS.
- Labour cess.
- Royalty.
- Security deposit/retention.
- Advance recovery.
- Other recoveries.

Do not automatically post every deduction to an expense account:

- Income-tax TDS and GST TDS may create tax-credit/receivable balances, subject to documentation and CA confirmation.
- Retention may remain receivable until the railway releases it.
- Advance recovery reduces a previously recorded advance where applicable; it is not automatically a new expense.
- Labour cess, royalty, and other recoveries require an explicit approved classification and balanced ledger effect.
- Bill certification, deduction recognition, receipt, and receipt allocation must not duplicate revenue or income.
- Keep partial bill payments and unallocated receipts using the allocation model in section 5.

## 8. Staff and labour accounting

Keep employment/work evidence, accruals, and cash payments separate:

- **Staff salary:** record salary earned/accrued for a defined period as a salary expense and salary payable. Record payment later as reduction of that payable and reduction of the chosen bank/cash account. Derive outstanding salary from accrued amounts less allocations.
- **Labour wages:** record wages calculated/earned for dated work, with a project when appropriate. Accrue labour expense and labour payable separately from one or more wage payments. Derive outstanding labour wages from allocations.
- Preserve each attendance calendar date and the staff member’s dated project assignment as it applied on that date. Changes in assignment do not rewrite past records.
- Attendance is not a payment, expense posting, or cash movement by itself. Wage rates, overtime, statutory deductions, and the timing of salary accrual require business/CA confirmation.

## 9. Financial-year handling

Use the actual accounting `DATE` on each financial event. Derive the financial year from that date, using Indian boundaries:

- 1 April through 31 March.
- If the accounting date’s month is April or later, the financial year starts in that calendar year; otherwise it starts in the previous calendar year.
- For example, 31 March 2027 belongs to FY 2026–27; 1 April 2027 belongs to FY 2027–28.

Store a derived financial-year relationship or label only if it can be validated against those boundaries; the accounting date remains authoritative. A user-selected FY is a report filter, never a way to change a transaction’s date. Define and CA-review the accounting-date rule separately for each source event (invoice, receipt, accrual, payment, deduction, and reversal). Store UTC timestamps for audit metadata without using them to shift calendar accounting dates.

## 10. Security, RLS, and audit strategy

- Every owner-scoped record must have a trustworthy owner relationship rooted in the authenticated user/profile. Never authorize using a client-provided `owner_id`.
- RLS is enabled on every owner-scoped table, with deny-by-default policies. Reads, inserts, updates, and deletes receive separate least-privilege policies; posting and audit records are not broadly client-writable.
- Enforce same-owner relationships for related records—journal entries/lines, financial accounts, projects, invoices/items, vendors/payments/allocations, staff/assignments/attendance, and material/movement records—using database constraints and authorized functions as well as RLS.
- All financial posting, allocation, reversal, opening-balance, and stock-valuation operations run through authorized server-side operations or secure database functions. The database operation validates the authenticated owner, input ranges, relationships, balanced lines, allocation limits, and allowed state transitions, then commits atomically.
- Secure database functions must have a fixed safe `search_path`, explicit execute grants, and their own `auth.uid()`/ownership checks. Do not use a service-role key in browser code or as a substitute for RLS.
- Protect posted journal entries and lines from ordinary edits/deletes. Permit corrections only through authorized reversal/replacement flows with audit events.
- Keep storage buckets private. Storage object paths and policies must bind every attachment to an owner and an authorized source record; verify access before issuing short-lived signed URLs. Do not rely on unguessable object paths alone.
- Audit events should record who, what, when, target, and minimal relevant change context. Exclude passwords, access/refresh tokens, service keys, and unnecessary personal or financial payloads. Restrict audit reads and writes.
- Server-side session checks must use verified claims/user information, not trust a cookie’s decoded session contents. Owner-only login and protected-route enforcement are future work; public registration must not be introduced.

## 11. Implementation sequence

1. Obtain business-owner and CA decisions below; confirm chart-of-accounts, recognition, dates, stock costing, and opening-balance policy.
2. Turn the conceptual relationships into a reviewed relational design with owner keys, exact types, indexes, uniqueness rules, source references, state transitions, and explicit invoice/payment allocation entities.
3. Specify the journal posting and reversal boundary, atomic operations, source-to-journal integrity, and database-side balance/paise/overflow validation.
4. Design and review deny-by-default RLS and private storage policies for every owner-scoped relation. Test cross-owner access denial before exposing data.
5. Only after approval, create migrations, constraints, secure database functions, and RLS policies. Add adversarial authorization, rounding/range, balancing, partial-allocation, reversal, and historical-preservation tests.
6. Add server-side validated application operations and UI workflows after schema and security tests pass. Keep browser clients out of privileged financial posting paths.

## Decisions requiring confirmation

### Business owner

- Which bank accounts and separate cash locations/accounts need opening balances, and whether all opening balances use one opening date.
- How owner drawings and household purchases funded from business accounts should be described and reconciled.
- Required labour/staff distinctions, attendance units, wage periods, assignment dates, and treatment of advances, overtime, and partial payments.
- Whether vendor/customer payments may remain unapplied and how long such advances remain open before review.
- Required inventory locations, material units, stock transfers, return/wastage reasons, and who may approve adjustments.
- Which records may have attachments and the expected retention/access rules.
- Whether other users, delegated access, or multiple legal entities are expected later; the initial model is owner-only.

### Chartered Accountant

- Confirm the chart of accounts and debit/credit conventions, opening-equity treatment, and any overdraft/opening liability treatment.
- Confirm when project revenue, railway bills, certified amounts, expenses, GST input/output, income-tax TDS, GST TDS, labour cess, royalty, retention, and other deductions are recognized and classified.
- Confirm accounting dates, period close/reopen controls, corrections, and statutory/document retention requirements.
- Confirm whether goods-received-not-invoiced accruals are required and review the weighted-average cost pool, issue rounding, and residual-paise policy.
- Confirm salary/labour accrual, statutory liabilities/deductions, owner drawings, and any tax consequences.

### Schema/security review

- Confirm canonical integer-paise limits and API representation; values must remain exact strings/`bigint` across JavaScript boundaries.
- Choose a referentially enforced source-record strategy for journal entries; an unchecked polymorphic source ID is insufficient.
- Review allocation constraints, unallocated advances, invoice credit-note treatment, railway-bill deduction effects, and reversal pairing.
- Confirm Supabase Auth owner-profile provisioning, signup-disabled owner onboarding, RLS policy tests, secure-function grants, and private storage policy design.

No schema, SQL migrations, RLS policies, or financial operations are implemented by this document.
