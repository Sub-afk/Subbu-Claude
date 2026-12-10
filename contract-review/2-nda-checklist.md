# 2. NDA Review Checklist

Use this in **Pass 3** (see [method](1-review-method.md)). For each item, tick it, mark ⚑ (flag), or mark "N/A + why".

The positions below are **general market starting points** for use when there is no playbook. They are not rules. The client's instructions and the firm's precedent always override them. When you rely on one, say so: *"No precedent found; proposing [X] as a market position. Please confirm."*

## How this file is organised: core + modules

**Every NDA** gets the **core checklist**: §0, §A–§E, §G–§K. Then add the **module** that matches the document:

| What you've been given | Typical context | Use |
|---|---|---|
| **One-way M&A / evaluation NDA** ("Evaluation Material", "Transaction", an advisor or banker involved) | Buyer receives target information in a sale process | Core + **§F (M&A module)** |
| **Mutual commercial NDA** | Two companies exploring a partnership, vendor deal, JV, licensing, pilot | Core + **§L (commercial module)** |
| **One-way commercial NDA** | Vendor receives customer info to scope a bid; customer receives supplier pricing or tech | Core + **§L** |
| **NDA signed before, or alongside, an MSA** | Pre-contract discussions, then a services contract | Core + §L + **§M (NDA ↔ MSA module)** |
| **Confidentiality clause inside an MSA** or other contract (no separate NDA) | Ongoing services relationship | [MSA checklist §H](3-msa-checklist.md) + **§M** |
| Employee / consultant NDA | HR onboarding, contractor engagement | *Out of scope.* These raise different issues (IP assignment, employment law, restraint of trade). Ask the associate for the firm's form. |

**How to tell them apart in 30 seconds:** look at the defined terms and the recitals. "Evaluation Material", "Transaction", "Target", a standstill or a no-contact clause means M&A. "Purpose" defined as "evaluating a potential business relationship", "Mutual", "each party as Discloser and Recipient" means commercial.

---

## §0. Which side are we on? (decide this first: it flips every position)

| Topic | If client **RECEIVES** info (e.g. potential acquirer) | If client **DISCLOSES** info (e.g. seller, advisor) |
|---|---|---|
| Definition of Confidential Information | Narrow: marked / identified in writing; oral info confirmed in writing within X days | Broad: all info in any form, marked or not, plus the fact of discussions |
| Exclusions | Full standard set (see §B) | Standard set, burden of proof on recipient |
| Term | Short, fixed (e.g. 1–3 years), **no perpetual** | Longer; trade secrets protected while they remain trade secrets |
| Representatives | Can share freely with advisors, financiers, affiliates; liable only for *their own* breaches or for reps who haven't signed | Recipient fully liable for all Representatives' breaches |
| Return/destroy | Carve-outs for backups, legal/regulatory retention, board papers | Prompt return + written certificate of destruction |
| Non-solicit / non-circumvention | Resist, or narrow (time, scope, carve-outs) | Include |
| Remedies | No indemnity; injunction only on proof | Injunctive relief without bond + indemnity |
| Governing law / forum | Client's home law and courts | Discloser's home law and courts |

> **In your recent M&A NDA:** the client was the potential acquirer receiving information from a financial advisor (LLC) running a sale of a target. That makes the client the **Recipient** in a **unilateral** NDA. Every burden in the document falls on the client, so the default posture is to **narrow, time-limit and add carve-outs**.

**If the NDA is MUTUAL**, your client is *both* discloser and recipient, so every clause cuts both ways. Ask:
1. **Who will disclose more, and what kind of information?** (Ask the associate if it's unclear.) If the client mostly *discloses* (e.g. it's sharing its technology or customer data with a vendor), lean toward the discloser column. If it mostly *receives* (e.g. it's a vendor scoping a bid), lean toward the recipient column.
2. **Can our client actually comply** with every recipient obligation? Mutual NDAs are often accepted without thinking because "it's the same for both", but the client has to live with them too (sharing with group companies, contractors, backups).
3. **Is it really mutual?** Watch for "mutual" NDAs where the definitions, exclusions, residuals or remedies differ by party (e.g. only "Company's" information is covered by a broad definition, or only one party gets a residuals right). ⚑

---

## §A. Parties & structure

- [ ] **Exact legal names**, entity type, registered address, and the correct entity for the client (the bidding SPV or the parent?).
- [ ] **Who is the discloser really?** In advisor-led M&A, the advisor (LLC) may sign *on behalf of* the target/seller. Check whether the **target can enforce** the NDA, and whether it's named or a third-party beneficiary.
- [ ] **Unilateral or mutual?** If the client will also share information (e.g. its bid, funding sources, strategy), push for **mutual**, or at least add confidentiality over *the client's identity and interest*.
- [ ] **Affiliates:** does the NDA bind the client's affiliates (parent, sister companies, portfolio companies for a PE client)? That can be a big problem. ⚑
- [ ] **Recitals and Purpose:** is "Purpose"/"Transaction" defined narrowly and correctly? The use restriction hangs off this definition.

## §B. Definition of Confidential Information / Evaluation Material

- [ ] Scope: written, oral, visual, electronic? Before **and** after the signing date?
- [ ] Includes **"Derivative Materials"** (your notes, analyses, models, board papers)? This is normal in M&A, but it affects return/destroy (you can't "return" your own board minutes).
- [ ] Includes **the fact that discussions are taking place** and the terms of the deal? This is usually fine, but should be **mutual** in effect.
- [ ] **Standard exclusions present?** Information that:
  1. is or becomes public other than through the recipient's breach;
  2. was already known to the recipient before disclosure;
  3. is received from a third party without a duty of confidentiality;
  4. is independently developed without use of the information.
- [ ] Is the burden of proving an exclusion reasonable ("documentary evidence")? Accept if reasonable.
- [ ] **Marking requirement:** does information need to be marked "Confidential"? (Recipient wants yes; discloser wants no.)

## §C. Term & survival ⚑ (this is what you missed: check it every time)

- [ ] **Is there an end date at all?** If the NDA says nothing about duration, or says obligations "survive termination" without a period, **the obligations are effectively perpetual.**
- [ ] Find **all three** time concepts. They are often in different clauses:
  1. **Term of the agreement**: how long the NDA itself runs (e.g. 2 years from signing).
  2. **Survival of confidentiality**: how long obligations last after termination or expiry.
  3. **Disclosure window**: is only information disclosed *during* the term covered?
- [ ] Read the **survival / boilerplate clause at the end**. It often quietly says "Clauses X, Y, Z shall survive termination" with no limit. That makes them perpetual.
- [ ] Typical M&A NDA: **1–3 years** from signing (2 years is very common). Trade secrets can be carved out to last while they remain trade secrets. Personal data, as long as required by law.
- [ ] Does the NDA terminate automatically on signing of a **definitive agreement** (which then supersedes it)? Recipient should want this.
- [ ] **Each restrictive covenant** (non-solicit, non-circumvention, standstill) has its **own** period, and it should be stated, not left open.

**Model comment:** see [comment templates §3](4-comment-templates.md#perpetual-confidentiality).

## §D. Use & disclosure restrictions

- [ ] Use limited to the **Purpose** only. Is the Purpose wide enough for what the client actually needs (e.g. financing, insurance, regulatory filings)?
- [ ] **Representatives:** who is included? Look for directors, officers, employees, **advisors (legal, financial, accounting)**, **financing sources (debt and equity)**, co-investors, affiliates.
  - Recipient wants: broad list, disclosure on a need-to-know basis, liability only for Representatives who breach *and* were not bound by their own duty of confidentiality.
  - Watch: the requirement that each Representative **sign a joinder**. This is impractical for law firms and banks, who are already under professional duties.
  - Watch: **prior consent** needed before sharing with financing sources or co-investors. Flag this to the associate (it is commercially important to the client).
- [ ] **Standard of care:** "same degree of care as for its own confidential information, but no less than reasonable care". Fine. "Best efforts" or "absolute" standard: ⚑.

## §E. Compelled / legal disclosure

- [ ] Carve-out exists for disclosure required by **law, regulation, court order, stock exchange rules, or a regulator** (including **routine regulatory examinations** that don't target the discloser).
- [ ] Notice to discloser: "**promptly**, *to the extent legally permitted*". Not "immediately" and not "prior written consent". ⚑ Timeline Table.
- [ ] Obligation to "cooperate in seeking a protective order": at **discloser's cost**, and only "reasonable" cooperation.
- [ ] Disclose only the portion **legally required** (this is standard; accept it).

## §F. MODULE: M&A-specific clauses ⚑ (high-risk; never accept silently)

*Use for M&A / evaluation NDAs. For commercial NDAs, skip to §L. Do still scan for F1 and F2: non-solicits and no-contact clauses also turn up in commercial NDAs.*

### F1. Non-circumvention / no-contact
*This was the key nuance in your NDA: the client must not go around the advisor LLC to the target.*
- [ ] **Who can't be contacted?** Target only? Or also its shareholders, directors, employees, **customers, suppliers, lenders, landlords**? A broad list can stop the client's **ordinary course business** if they already deal with these people. ⚑
- [ ] **Carve-out for ordinary course dealings** unrelated to the Transaction. This is essential if the client is in the same industry.
- [ ] **Carve-out for existing relationships** (pre-existing contacts with the target or its people).
- [ ] **Duration:** stated? Fixed? (Often 12–24 months.) If there is none, it is a perpetual restraint. ⚑
- [ ] **Fee / commission tail.** Some advisor NDAs say that if the client completes a deal with the target without the advisor (or within X months after the NDA ends), **the client owes the advisor's fee**, or "damages equal to the fee". This is a **payment obligation hidden in an NDA**. ⚑⚑ Escalate always.
- [ ] Does "circumvention" catch deals the client finds **independently** (e.g. the target approaches the client directly a year later)? Narrow the clause to transactions **introduced by** the advisor.
- [ ] *(If Indian law governs:)* restraints on trade face **s.27 Indian Contract Act, 1872** risk. Non-competes and some non-solicits/non-circumvention clauses may be void or hard to enforce. Raise this with the associate as an enforceability point, not a reason to accept a bad clause. *Verify current case law before advising.*

### F2. Non-solicit of employees
- [ ] Who's protected: all target employees, or only **senior / named employees** or those the client **met or learned about** through the process? Recipient wants the narrow version.
- [ ] **Period:** typically 12–24 months (12 is recipient-friendly).
- [ ] **Carve-outs:** general advertisements / job postings not targeted at the target's people; headhunters not directed at them; employees who approach the client first; employees terminated by the target.
- [ ] "Solicit **or hire**"? Hiring is much broader. Recipient should resist the "hire" limb or carve out unsolicited applicants.

### F3. Standstill (usually only if the target is listed or public)
- [ ] Prevents buying target shares, proxy fights, or making a public offer without consent, for X months.
- [ ] Recipient wants: short period, a **"fall-away"** if a third party announces a deal, and permission to make **private** proposals to the board.
- [ ] Check **insider-trading / MNPI** language. Acknowledging securities-law restrictions is fine, but don't take on contractual obligations broader than the law.

### F4. No representations / no obligation to proceed
- [ ] "No representation or warranty as to accuracy or completeness". This is standard and fine for the discloser. As recipient, accept it, but ensure reliance is preserved for the **definitive agreement**.
- [ ] "No obligation to negotiate or conclude any transaction". Standard; usually accept (mutual effect).
- [ ] Discloser can **change or terminate the process** at any time. This is standard in auctions. Accept, and note it in the issues list as "Accepted: market for advisor-led processes."

### F5. Exclusivity
- [ ] Is anything in the NDA obliging the client **not to look at competing targets**, or obliging the target to negotiate exclusively? Exclusivity belongs in a separate term sheet or exclusivity letter. Flag it if it shows up here.

### F6. Clean team / competitively sensitive information
- [ ] If the client is a **competitor** of the target: is a clean-team arrangement needed for pricing, customer or employee data? (Competition-law risk.) Flag this to the associate even if the NDA is silent.

## §G. Return / destruction

- [ ] Triggered **on request** and/or on **termination of discussions**.
- [ ] **Timeline:** "promptly" → propose a period (e.g. 10–15 business days). ⚑ Timeline Table.
- [ ] **Carve-outs (recipient needs these):**
  - automatic electronic **backups**, not readily accessible
  - copies required to be kept by **law, regulation, or internal compliance / document-retention policy**
  - **board papers / derivative materials** (destroy, or retain under continuing confidentiality, instead of returning)
  - copies kept by **professional advisors** under their own professional rules
- [ ] Retained material stays confidential (for how long? see §C).
- [ ] **Certificate** of destruction: OK if it is "upon request" and can be given by email by a responsible officer. Resist "sworn statement".

## §H. Data protection

- [ ] Will **personal data** be shared (employee lists, customer data)? If yes, is there a data-protection clause? (India: DPDP Act 2023; EU: GDPR; and so on.)
- [ ] For cross-border sharing, is a transfer mechanism needed? Flag it for the associate; don't solve it inside the NDA unless asked.

## §I. Remedies & liability

- [ ] **Injunctive relief / specific performance:** standard. As recipient, prefer "**may seek**" over "**shall be entitled to**", and resist "**without posting a bond**" or "without proof of damages".
- [ ] **Indemnity** in an NDA: unusual and high risk for the recipient. ⚑ Recommend deletion.
- [ ] **Liquidated damages / fixed penalty:** ⚑ always escalate (and in India, s.74 Contract Act limits recovery to reasonable compensation; *verify*).
- [ ] Liability for **Representatives' breaches**: limit it to Representatives not bound by their own confidentiality duty, or require reasonable steps instead of strict liability.
- [ ] Any **cap or exclusion of consequential loss**? Usually absent in NDAs. If the discloser has a cap in its favour only, flag it.

## §J. Governing law, jurisdiction & disputes ⚑ (you were criticised here: always flag with an ask)

- [ ] **Governing law:** whose law? Is that the client's preference / precedent? **Never accept a foreign law silently.**
- [ ] **Jurisdiction:** **exclusive** or **non-exclusive** courts? Which city?
  - Is it a forum where the client has assets or a presence? Can it practically defend there?
  - Does the law match the forum (e.g. English law + Indian courts is workable but awkward)?
- [ ] **Arbitration instead?** Check the **seat** (legal home of the arbitration, which decides which courts supervise), **venue**, **institution and rules** (SIAC, ICC, LCIA, MCIA, ad hoc), **number of arbitrators**, **language**. For NDAs, a carve-out letting either party go to court for **urgent injunctions** is standard and important.
  - *(India:* the choice of **seat** generally acts as an exclusive jurisdiction clause for the supervising courts. "Venue" vs "seat" wording matters, so flag ambiguity. *Verify current position.)*
- [ ] **Waiver of jury trial** (US law NDAs): note it.
- [ ] **Stamp duty / execution formalities** (India): is the NDA adequately stamped for the state of execution? Flag this as a practical point.

**Model comment:** see [comment templates §3](4-comment-templates.md#jurisdiction).

## §K. Boilerplate (fast check, but don't skip)

- [ ] **Assignment:** can the discloser assign to a buyer or affiliate? Can the client? (Mutual consent is fair.)
- [ ] **Entire agreement:** does it supersede an earlier NDA with the same party? Check whether that **wipes out protection** for information already shared under the old one.
- [ ] **Amendment / waiver:** in writing only. Standard.
- [ ] **No licence** of IP. Standard.
- [ ] **Notices:** correct addresses, email allowed?
- [ ] **Counterparts / e-signature:** allowed?
- [ ] **Third-party rights** (e.g. target enforcing an advisor's NDA): who can enforce?
- [ ] **Residuals clause** (recipient can use info retained in unaided memory): recipient-friendly; disclosers resist. Note whether present.

---

## §L. MODULE: Commercial NDAs (mutual or one-way)

*For NDAs between companies exploring a business relationship: vendor/customer, partnership, JV, licensing, pilot, distribution.*

### L1. Purpose
- [ ] Is "Purpose" defined, and does it match what will actually happen? "Evaluating a potential business relationship" is normal. But if the parties will **start doing work** (a pilot, a proof of concept, onboarding) under the NDA, the NDA is the wrong document. There's no scope, payment, IP or liability regime. ⚑ Flag: *"The parties appear to be starting a pilot. Should this be covered by a short pilot agreement or the MSA instead?"*
- [ ] If the Purpose is too narrow, the client's own team may breach just by using the information internally to prepare (e.g. building a business case or pricing).

### L2. What information, and how sensitive?
- [ ] What will actually be shared: pricing, roadmaps, source code, customer lists, **personal data**, technical specifications, samples or prototypes? This drives how strict the NDA needs to be. Ask the associate if you don't know.
- [ ] **Source code / trade secrets / highly sensitive data:** a short NDA with a 2-year term may not be enough for the discloser. Consider a longer period, or "while it remains a trade secret".
- [ ] **Third-party information** (e.g. the client's customers' data): can the client even share it under its own contracts? Flag this.

### L3. Term: two different clocks
- [ ] **Disclosure period:** how long the parties can exchange information under the NDA (e.g. 1–2 years from signing).
- [ ] **Confidentiality period:** how long the obligation lasts for each piece of information (e.g. 2–5 years from disclosure, or from expiry of the NDA).
- [ ] Typical commercial ranges: 2–5 years (3 is common). Tech and trade secrets: longer, or until the information stops being a trade secret. **Perpetual for everything is still a flag** (see §C).
- [ ] Either party can terminate on notice? (Normal for commercial NDAs, with obligations surviving for information already shared.)

### L4. IP and product-development risk (important for tech clients)
- [ ] **No licence:** sharing information grants no IP rights. Standard; it should be there.
- [ ] **Independent development:** an express right to develop similar products independently, as long as the other party's information isn't used. Important if both parties work in the same space. Without it, the client risks claims that its own roadmap "used" the other party's information.
- [ ] **No reverse engineering** of samples, prototypes or software. Discloser wants it; recipient should check it doesn't block normal testing within the Purpose.
- [ ] **Residuals clause** (recipient can use ideas retained in unaided memory). It strongly favours the party that receives more, usually the bigger tech company. If the client is mainly the discloser: ⚑ resist.
- [ ] **Feedback / suggestions clause:** one party can freely use any feedback the other gives. This can hand over the client's ideas for free. ⚑
- [ ] **Freedom to assign personnel:** no restriction on which employees work on future projects. Recipient-friendly; check it.

### L5. Hidden commercial terms (don't belong in an NDA)
Search for these and flag every one. They change the NDA from "keep it secret" into a commercial restriction:
- [ ] **Non-compete** or "shall not develop competing products". ⚑⚑
- [ ] **Non-solicit** of employees or customers (see F2 for how to narrow it).
- [ ] **Exclusivity**: "will not discuss with other vendors or partners". ⚑
- [ ] **Most-favoured pricing**, minimum commitments, or "agreement to agree".
- [ ] **Publicity:** no announcement of the discussions or the relationship. Usually fine; make it mutual.
- [ ] **Indemnity** or liquidated damages (see §I).

### L6. Practical compliance for the client
- [ ] Can the client share with **contractors, consultants, outsourced IT, cloud providers**? If "Representatives" covers only employees, the client may breach just by using its normal suppliers. ⚑
- [ ] Group companies / affiliates: can the client share within its group?
- [ ] **Export control** language (for technical data). Note it if present.

---

## §M. MODULE: NDA ↔ MSA interplay (when an NDA comes before, or alongside, an MSA)

This is a very common situation: the parties sign an NDA to explore the deal, then sign an MSA (which has its own confidentiality clause). **Two documents now cover the same information,** and they often don't line up. Check these points whenever you see both, or whenever an MSA mentions an earlier NDA.

### M1. What happens to the NDA when the MSA is signed?
Find the MSA's **entire agreement** clause and its **confidentiality** clause, then work out which of these four outcomes applies:

| Outcome | Wording that causes it | Risk | Fix |
|---|---|---|---|
| **NDA superseded, and pre-MSA information falls through the gap** | MSA's entire agreement clause "supersedes all prior agreements… relating to its subject matter", and the MSA's definition of Confidential Information covers only information disclosed "under this Agreement" or "after the Effective Date" | Information shared during negotiations (pricing, architecture, data) is **no longer protected** by either document ⚑⚑ | MSA definition covers information disclosed "**before or after the Effective Date, including under the NDA dated [ ]**" |
| **NDA superseded, pre-MSA information carried over** | As above, but the MSA expressly picks up NDA information | None, provided the MSA terms are acceptable | Accept, with reason |
| **NDA continues alongside the MSA** | No supersession; the MSA is silent about the NDA | Two regimes with different terms, exclusions, **governing law and forum** for the same information | State which document governs; ideally fold everything into the MSA |
| **NDA expired before the MSA was signed** | NDA had a short disclosure period; negotiations ran long | Information shared in the gap is unprotected | Have the MSA cover it expressly, or extend the NDA |

### M2. Conflicts between the two documents
Put the NDA and the MSA confidentiality clause **side by side** and compare:
- [ ] **Definition** of Confidential Information (and the exclusions)
- [ ] **Duration** and survival (e.g. NDA: 2 years; MSA: perpetual, or "term + 3 years")
- [ ] **Permitted disclosees** (the MSA may allow subcontractors; the NDA may not)
- [ ] **Return / destroy** timing
- [ ] **Remedies and liability:** is a confidentiality breach **inside the MSA's liability cap** while the NDA was uncapped? This is a big difference. ⚑
- [ ] **Governing law and forum:** e.g. NDA under English law with London courts, MSA under Indian law with arbitration in Mumbai. A dispute about the same information could end up in **two forums**. ⚑
- [ ] **Parties:** was the NDA signed by the same legal entities as the MSA? (Often it was a different affiliate.)

**Model comment:** see [comment templates §2F](4-comment-templates.md#nda-msa).

### M3. NDAs signed alongside an MSA
- [ ] **Individual NDAs for the supplier's personnel** (common in banking and regulated sectors): are they consistent with the MSA? Does the supplier remain liable for its staff anyway?
- [ ] **Subcontractor flow-down:** the MSA should require subcontractors to sign confidentiality terms at least as protective as the MSA.
- [ ] **SOWs or order forms** with their own confidentiality wording: does the MSA's order of precedence say which wins?

---

## Quick "red flag" scan (do this in the first 5 minutes)

Search the document (Ctrl+F) for these words. Every hit gets looked at:

`perpetual` · `indefinitely` · `survive` · `indemnif` · `liquidated` · `fee` · `commission` · `compensation` · `solicit` · `circumvent` · `contact` · `hire` · `standstill` · `exclusiv` · `affiliate` · `best efforts` · `immediately` · `promptly` · `forthwith` · `sole discretion` · `irrevocabl` · `governed by` · `jurisdiction` · `arbitration` · `waive`

Commercial NDAs, also search: `compet` · `residual` · `feedback` · `suggestion` · `reverse engineer` · `licen` · `supersede` · `entire agreement` · `prior agreement`
