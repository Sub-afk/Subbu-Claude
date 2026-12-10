# 3. MSA (Master Services Agreement) Review Checklist

An MSA is longer and more commercial than an NDA, but the method is the same (see [method](1-review-method.md)). The difference is that **clauses interact more**. Most MSA mistakes come from reviewing the liability cap without looking at the indemnities, or the term without looking at termination. Use §Z at the end for those cross-checks.

---

## §0. Context: which side are we on?

| Topic | If client is the **CUSTOMER** | If client is the **SUPPLIER / SERVICE PROVIDER** |
|---|---|---|
| Scope | Detailed, outcome-based, with acceptance | Defined by SOW; anything else is a change request |
| Fees | Fixed, no unilateral increases | Rate card, annual indexation, expenses |
| Payment | 45–60 days, right to dispute and withhold disputed amounts | 30 days, interest on late payment, suspension right |
| Warranties | Strong performance warranties | Limited, with a disclaimer of everything else |
| IP | Customer owns deliverables | Supplier keeps background IP and tools; licence to customer |
| Liability | Higher cap; carve-outs for data, confidentiality, IP | Low cap (e.g. 12 months' fees); few carve-outs |
| Termination | For convenience, with transition assistance | Fixed minimum term; no convenience termination, or early-termination fee |
| Governing law | Customer's home | Supplier's home |

Before reading, also confirm with the associate:
- What is being bought or sold? (IT, consulting, BPO, staffing, SaaS?)
- **Contract value** and **duration** (this drives how hard to push on caps)
- Is there a **precedent** MSA with this counterparty, or the client's standard?
- Are there SOWs / order forms to review with it?

---

## §A. Structure & order of precedence

- [ ] Documents in the contract: MSA + SOWs + order forms + schedules (SLA, DPA, pricing, security).
- [ ] **Order of precedence:** if the MSA and a SOW conflict, which wins? Usually the MSA wins, *except* where a SOW **expressly** overrides a specified clause. Watch for supplier **online terms** or **purchase-order terms** being incorporated. ⚑
- [ ] Can **affiliates** order under the MSA? Who is liable for affiliate orders?
- [ ] Are the **parties** correct (legal names; does the contracting entity actually deliver the services)?

## §B. Scope, services & change control

- [ ] Are services described clearly (in the MSA or SOW)? Vague scope means disputes later.
- [ ] **Change control** procedure: written change orders, price impact agreed before work starts.
- [ ] **Customer dependencies / obligations:** is the supplier excused if the customer is late? (Supplier wants it; customer wants a reasonable notice obligation.)
- [ ] **Acceptance testing:** criteria, testing period, deemed acceptance. ⚑ Timeline Table.
- [ ] **Exclusivity / minimum volume** commitments? ⚑

## §C. Service levels (SLAs)

- [ ] SLAs defined, measurable, with reporting.
- [ ] **Service credits:** amount, cap. Are they the **sole and exclusive remedy**? (Customer: no. Supplier: yes.) ⚑
- [ ] Right to terminate for **persistent SLA failure**?

## §D. Fees, payment & tax

- [ ] Fee basis: fixed, T&M, rate card, subscription.
- [ ] **Price increases:** unilateral? Indexed (CPI)? Capped? How much notice? ⚑ Timeline Table.
- [ ] **Expenses:** pre-approved only? Per policy?
- [ ] **Payment terms:** X days from invoice. ⚑ Timeline Table.
- [ ] **Disputed invoices:** a right to withhold the disputed portion and a process to resolve it.
- [ ] **Late payment interest:** rate reasonable?
- [ ] **Suspension** for non-payment: with notice and cure period?
- [ ] **Set-off** right?
- [ ] **Taxes:** fees exclusive of GST/VAT? **Withholding tax** gross-up? ⚑ (Cross-border contracts often contain a gross-up. Flag it to the associate or tax team.)

## §E. Term, renewal & termination ⚑

- [ ] **Initial term** + **renewal** (automatic? notice window to stop renewal?). ⚑ Auto-renewal with a short non-renewal window is a classic trap. Put it in the Timeline Table.
- [ ] Relationship between the **MSA term and SOW terms**: can SOWs outlive the MSA?
- [ ] **Termination for convenience:** who has it, notice period, termination fee?
- [ ] **Termination for cause:** material breach + **cure period** (e.g. 30 days); insolvency; change of control; persistent SLA failure.
- [ ] **Consequences of termination:**
  - payment for work done up to termination
  - refund of **prepaid** fees for undelivered services
  - return of data (format, timeline, cost) and deletion with certificate
  - **transition / exit assistance** (period, rates)
  - which clauses **survive** (see §Z)

## §F. Warranties

- [ ] Supplier warranties: services performed with reasonable skill and care, in accordance with good industry practice, compliance with law, no malware, deliverables conform to specs for X days.
- [ ] Remedy for breach of warranty: re-perform only? Refund?
- [ ] **Disclaimer** of implied warranties: scope reasonable?
- [ ] Customer warranties (if supplier-side): authority, rights to provide data/materials.

## §G. Intellectual property

- [ ] **Background IP** (pre-existing): each party keeps its own.
- [ ] **Foreground / deliverables:** who owns them? Assignment on creation or on payment?
- [ ] **Licence** to background IP embedded in deliverables: scope, perpetual, sub-licensable to affiliates?
- [ ] Supplier's right to reuse **know-how / generic tools**.
- [ ] **Open-source** software use and disclosure.
- [ ] **Customer data** ownership and supplier's right to use **aggregated / anonymised** data (and for AI training). ⚑

## §H. Confidentiality

A confidentiality clause inside an MSA covers the same basics as an NDA, but it sits inside an ongoing relationship. That raises extra issues.

**Basics (quick run)**
- [ ] Run the [NDA core checklist §B–§E, §G](2-nda-checklist.md) quickly: definition, exclusions, permitted use, compelled disclosure, return/destroy.
- [ ] Is it **mutual**? In services deals, the customer usually discloses far more (its data, systems, business). A customer client should push for stronger protection of its own information.

**Duration**
- [ ] How long do obligations last: during the MSA term **plus** X years after termination? MSAs can run 3–5+ years with renewals, so "term + 5 years" can mean 10+ years. Is that acceptable? Perpetual? ⚑ Timeline Table.
- [ ] Trade secrets and personal data: protected for as long as they remain so, or as the law requires?

**Earlier NDA**
- [ ] Is there an **earlier NDA** between the parties? Run [NDA checklist §M](2-nda-checklist.md) (NDA ↔ MSA interplay). In particular, check that information shared before the MSA stays protected after the entire agreement clause kicks in.

**People and permitted disclosees**
- [ ] Can the supplier share with **subcontractors, offshore affiliates, cloud hosts**? Only on a need-to-know basis, with written obligations at least as protective, and with the supplier **liable for them**?
- [ ] Can the customer share with its **auditors, regulators, other suppliers** (e.g. a replacement supplier during exit)? A customer client needs this. ⚑

**Overlap with data protection**
- [ ] **Personal data** is usually covered by the DPA or data protection clause, not the confidentiality clause. Make sure the confidentiality **exclusions** (e.g. "publicly available", "already known") don't remove protection from personal data, and that the two clauses don't conflict on **deletion timelines** or **breach notification**.
- [ ] **Customer data vs Confidential Information:** is customer data expressly treated as the customer's Confidential Information? Can the supplier use **aggregated or anonymised** data (see §G)?

**End of the relationship**
- [ ] **Return or destroy on termination** must fit with **exit and transition assistance** (§E). The customer needs its data back, in a usable format, *before* the supplier deletes it. Check the order and the timelines. ⚑ Timeline Table.

**Remedies**
- [ ] Is breach of confidentiality **inside or outside the liability cap** (§K)? Is it excluded from the "no indirect loss" exclusion? (The main loss from a leak is often classed as indirect, e.g. lost business, so the exclusion can make the clause toothless.) ⚑
- [ ] Right to seek **injunctive relief** is preserved, even if disputes otherwise go to arbitration.

**Publicity**
- [ ] Can the supplier use the customer's name or logo, or publish a case study? Consent required?

## §I. Data protection & security

- [ ] Is personal data processed? Then a **DPA** (data processing agreement / schedule) is needed. Is it attached?
- [ ] Applicable law(s): DPDP Act 2023 (India), GDPR (EU/UK), sectoral (RBI, SEBI, IRDAI, HIPAA, etc.).
- [ ] **Roles:** controller/processor or data fiduciary/processor.
- [ ] **Breach notification:** timeline (e.g. 24–72 hours). ⚑ Timeline Table.
- [ ] **Sub-processors:** notice and objection rights.
- [ ] **Cross-border transfers:** mechanism, data localisation requirements (e.g. payments data in India).
- [ ] **Security standards** (ISO 27001, SOC 2), audit rights, penetration testing.
- [ ] Is liability for data breaches **inside or outside the cap**? (See §K.)

## §J. Indemnities ⚑

- [ ] **Who indemnifies whom, for what?** Common ones:
  - supplier: **third-party IP infringement** claims; breach of data protection or confidentiality; death or personal injury; supplier personnel claims (employment / misclassification)
  - customer: claims from customer-provided materials; misuse of the services
- [ ] Is it limited to **third-party claims**, or does it also cover **direct losses** between the parties? (Direct-loss indemnities turn into uncapped damages claims. ⚑)
- [ ] **Procedure:** prompt notice, control of defence, cooperation, no settlement without consent.
- [ ] IP indemnity remedies: modify, replace, procure a licence, or refund.
- [ ] **Exclusions** from the IP indemnity (customer modifications, combinations).

## §K. Limitation of liability ⚑ (most negotiated clause)

- [ ] **Cap amount:** e.g. fees paid/payable in the preceding 12 months, or a fixed figure. Per claim or aggregate? Per SOW or across the MSA? Is it **mutual**?
- [ ] **Exclusion of indirect / consequential loss**, loss of profit, revenue, data, goodwill. Watch: is **loss of data** excluded when the supplier hosts data? ⚑ Is loss of profit excluded even when it is a **direct** loss?
- [ ] **Carve-outs from the cap** (uncapped or higher "super-cap"): typically fraud, wilful misconduct, gross negligence, death/personal injury, IP indemnity, breach of confidentiality, data protection breach, non-payment of fees.
- [ ] Check every **indemnity** against the cap: inside or outside?
- [ ] Is the cap meaningful compared to the **contract value and risk** (e.g. a ₹50L cap on a contract hosting ₹500 Cr worth of customer data)?
- [ ] *(India:* liquidated damages are limited to reasonable compensation under s.74 Contract Act. Statutory liability (e.g. under DPDP) can't simply be contracted away. *Verify before advising.)*

## §L. Insurance

- [ ] Types (professional indemnity, cyber, public liability, employer's liability) and minimum amounts.
- [ ] Evidence of cover on request.

## §M. Personnel, subcontracting & non-solicit

- [ ] Subcontracting: allowed with consent? Supplier remains liable for subcontractors?
- [ ] Key personnel: replacement rights.
- [ ] Background checks, compliance with site policies.
- [ ] **Non-solicit of employees:** mutual? Period? General-advertisement carve-out? (*India: s.27 enforceability point.*)
- [ ] Employment law: no employer relationship; contract labour / statutory compliance (for staffing or BPO).

## §N. Compliance

- [ ] Anti-bribery (PCA India, FCPA, UK Bribery Act), sanctions, export control, modern slavery, ESG and code of conduct.
- [ ] **Audit rights:** frequency, notice, cost allocation, scope.
- [ ] Regulatory cooperation (for regulated customers: RBI outsourcing directions (2025), SEBI, etc.).

## §O. Force majeure

- [ ] Definition: does it include pandemics, cyber-attacks, supplier's subcontractor failures (supplier-friendly)?
- [ ] Notice obligation and mitigation duty.
- [ ] **Termination right** if force majeure continues for X days. ⚑ Timeline Table.
- [ ] Does it excuse **payment obligations**? (It usually shouldn't.)
- [ ] Interaction with **business continuity / disaster recovery** obligations.

## §P. Assignment & change of control

- [ ] Assignment with consent; carve-out for group reorganisation or sale of business?
- [ ] Termination right on the counterparty's **change of control** (especially to a competitor).

## §Q. Disputes, governing law & jurisdiction ⚑

- [ ] **Escalation ladder** (project managers → senior executives → mediation → arbitration or courts), with **time limits** at each step. ⚑ Timeline Table.
- [ ] Governing law and courts / arbitration (seat, institution, rules, arbitrators, language). Same checks as [NDA §J](2-nda-checklist.md).
- [ ] Carve-out for **urgent injunctive relief**.
- [ ] Continued performance during a dispute.

## §R. Boilerplate

- [ ] Entire agreement (and what it supersedes), amendments in writing, waiver, severability, notices, counterparts, e-signature, independent contractors, third-party rights, publicity (use of client's name/logo), stamp duty and execution.

---

## §Z. Interlocking-clause cross-checks (do these last; this is where reviews fail)

| Check | Question |
|---|---|
| **Cap ↔ Indemnities** | Is each indemnity inside the cap, outside it, or under a super-cap? Is that intended? |
| **Cap ↔ Confidentiality / Data** | Is breach of confidentiality or data protection uncapped? If not, is the cap high enough for that risk? |
| **Exclusions ↔ Services** | Does excluding "loss of data" or "loss of profits" gut the main remedy for the actual service (e.g. hosting)? |
| **Service credits ↔ Remedies** | Are service credits the sole remedy, cutting off damages and termination? |
| **Term ↔ Termination ↔ Survival** | What survives, and for how long? Is anything perpetual by accident? |
| **Termination ↔ Payment** | Does a customer convenience termination trigger an early-termination fee? Refund of prepaid fees? |
| **Termination ↔ Exit** | Data return and transition assistance: timeline, cost, format? |
| **MSA ↔ SOW** | Can a SOW override the cap or IP clause? Does the order of precedence allow it? |
| **Earlier NDA ↔ MSA** | Does the entire agreement clause wipe out the NDA? Is information shared before the MSA still protected? Do law and forum match? (NDA §M) |
| **Confidentiality ↔ Data protection** | Do the two clauses conflict on exclusions, deletion or breach notification? |
| **Definitions ↔ Operative clauses** | Are defined terms used consistently ("Services" vs "Deliverables" vs "Work Product")? |
| **Governing law ↔ Forum ↔ Enforcement** | Can a judgment or award be enforced where the counterparty's assets are? |

---

## Quick "red flag" scan (Ctrl+F)

`unlimited` · `uncapped` · `sole and exclusive remedy` · `indemnif` · `consequential` · `loss of profit` · `liquidated` · `automatically renew` · `convenience` · `exclusiv` · `minimum` · `increase` · `gross-up` · `withhold` · `set-off` · `suspend` · `perpetual` · `irrevocabl` · `survive` · `deemed` · `sole discretion` · `best efforts` · `non-solicit` · `change of control` · `assign` · `audit` · `governed by` · `arbitration` · `seat`
