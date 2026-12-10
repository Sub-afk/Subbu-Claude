/* Contract-specific modules, part B: commercial, property, finance, corporate, disputes, construction. */

CR.mod("goods", {
  title: "Supply / purchase of goods",
  intro: "Track the goods from order to delivery, title and risk, acceptance, warranty and recall.",
  items: [
    { s: 2, t: "Specifications and quality", d: "Detailed specifications, quality standards, certifications, samples, change of specification only by agreement, notice of manufacturing or process changes.", r: "Quality disputes are measured against the specification." },
    { s: 2, t: "Forecasts, orders and battle of the forms", d: "Are forecasts binding? Order and acceptance process; lead times; PO standard terms excluded; framework or requirements contract?", r: "Determines when a binding order exists and on whose terms.", tl: 1 },
    { s: 3, t: "Delivery, title and risk", d: "Incoterms 2020 rule and named place (state the version). When title passes versus when risk passes. Retention of title until payment. Delivery dates and late-delivery remedies.", r: "Decides who bears loss in transit and who owns goods on insolvency.", tl: 1, j: { IN: "Sale of Goods Act 1930 ss.19–26: property passes when intended; risk follows property unless agreed otherwise (s.26).", UK: "Sale of Goods Act 1979; retention of title (Romalpa) clauses.", US: "UCC Article 2 (title s.2-401, risk s.2-509)." } },
    { s: 2, t: "Inspection, acceptance and rejection", d: "Inspection period, notice of defects, latent defects, rejection and return costs, replacement timelines.", r: "Short or deemed acceptance periods forfeit rejection rights.", tl: 1 },
    { s: 3, t: "Warranties and remedies", d: "Conformity, merchantable or satisfactory quality, fitness for purpose, free from defects for X months, compliance with law; repair, replace or refund; cost of recall and removal.", r: "The main protection for defective goods.", tl: 1 },
    { s: 3, t: "Product liability and recall", d: "Indemnities for product liability; recall procedure, decision rights and cost allocation; insurance; traceability.", r: "Product liability is often strict and uncapped by statute.", j: { IN: "Consumer Protection Act 2019 Ch. VI: product liability of manufacturers, sellers and service providers.", UK: "Consumer Protection Act 1987 (strict liability).", EU: "New Product Liability Directive (EU) 2024/2853 (transposition deadline 9 Dec 2026; covers software and digital products).", US: "State strict-liability and warranty law." } },
    { s: 2, t: "Regulatory compliance", d: "Standards and marking (BIS/QCOs in India, CE/UKCA), REACH/RoHS, packaging and labelling (Legal Metrology), import and export licences, sanctions, conflict minerals.", r: "Non-compliant goods cannot be sold." },
    { s: 2, t: "Price, adjustments and minimum orders", d: "Fixed or indexed price (raw materials), MOQs, take-or-pay, capacity reservation, volume rebates.", r: "Cost certainty and committed spend.", tl: 1 },
    { s: 2, t: "Supply continuity", d: "Capacity commitments, allocation in shortage, last-time-buy and obsolescence notice, spare parts availability, dual sourcing, tooling ownership.", r: "Protects against supply disruption.", tl: 1 },
    { s: 2, t: "UN Convention on the International Sale of Goods (CISG)", d: "Applies automatically to sales between parties in contracting states (e.g. US, China, most EU states; not India or the UK) unless expressly excluded.", r: "Unexpected application of a different sales law regime." }
  ]
});

CR.mod("dist", {
  title: "Distribution, reseller, agency & franchise",
  intro: "Route-to-market contracts raise competition-law limits and termination-compensation risks.",
  items: [
    { s: 3, t: "Appointment and exclusivity", d: "Exclusive, sole or non-exclusive; territory; customer groups; products; reserved accounts; online sales.", r: "Defines market rights; exclusivity has competition-law limits.", f: ["Exclusivity without minimum performance"] },
    { s: 3, t: "Competition-law limits", d: "No resale price maintenance (suggested prices only); restrictions on passive or online sales; non-compete duration; information exchange.", r: "Hardcore restrictions void the clause and can lead to fines.", j: { IN: "Competition Act 2002 s.3(4): RPM, exclusive supply or distribution, refusal to deal and tie-ins assessed for appreciable adverse effect on competition.", EU: "VBER 2022/720: RPM hardcore; in-term non-competes over 5 years not exempted; passive-sales restrictions generally hardcore.", UK: "VABEO 2022." } },
    { s: 2, t: "Targets and performance", d: "Minimum purchase or sales targets and the consequence of missing them (loss of exclusivity versus termination).", r: "Mechanism to remove an underperforming distributor.", tl: 1 },
    { s: 2, t: "Pricing, ordering and payment", d: "Price lists and changes, discounts, payment terms, credit limits, retention of title.", r: "Commercial economics.", tl: 1 },
    { s: 2, t: "Brand use, marketing and IP", d: "Trade mark licence and guidelines; marketing obligations and approvals; domain names and social media; no registration of the principal's marks.", r: "Brand protection." },
    { s: 2, t: "Regulatory registrations", d: "Who holds product registrations and licences (e.g. drug or device registrations, import licences)? Transfer on termination?", r: "Registrations held by the distributor can block a market switch." },
    { s: 3, t: "Termination and post-termination", d: "Notice periods, termination for cause, stock buy-back, transition, customer data, statutory compensation.", r: "Some laws mandate compensation on termination.", tl: 1, j: { UK: "Commercial Agents Regulations 1993: mandatory indemnity or compensation for commercial agents on termination; minimum notice periods.", EU: "Commercial Agents Directive 86/653/EEC; some states (e.g. Belgium) also protect distributors.", IN: "Contract Act ss.182–238 (agency); reasonable notice for termination of indefinite agency (s.206)." } },
    { s: 2, t: "Non-compete (during and after)", d: "In-term exclusivity; post-term restraints.", r: "Enforceability and competition limits.", j: { IN: "Post-term restraints are void under s.27." } },
    { s: 2, t: "Franchise specifics", d: "Initial and ongoing fees, territory, operations manual, training, audits, supply obligations, renewal, transfer, post-term de-identification and non-compete.", r: "Franchise relationships are tightly regulated in some countries.", j: { US: "FTC Franchise Rule (pre-sale disclosure document) and state registration and relationship laws.", IN: "No specific franchise statute; general contract, competition, IP, tax and FEMA rules apply." } },
    { s: 1, t: "Sub-distributors and product liability", d: "Appointment of sub-distributors; recalls; complaints handling; warranty claims.", r: "Control of the channel and liability exposure." }
  ]
});

CR.mod("lease", {
  title: "Commercial lease / leave & licence",
  intro: "Property contracts combine title risk, long fixed costs and strict stamping and registration rules.",
  items: [
    { s: 3, t: "Lease or licence?", d: "Exclusive possession versus permission to occupy; statutory protections; label versus substance.", r: "Determines tenancy protections and registration and stamp treatment." },
    { s: 3, t: "Premises and title diligence", d: "Description, area (carpet, built-up or super built-up), plans; landlord title, encumbrances, mortgagee consent (NDU), sanctioned plans, occupancy certificate, zoning and permitted use.", r: "A defective title or unlawful use can void the tenancy." },
    { s: 3, t: "Term, lock-in and renewal", d: "Term, lock-in for each party, renewal options and notice windows, rent on renewal.", r: "Lock-in creates fixed liability for the whole period.", tl: 1 },
    { s: 3, t: "Rent, escalation and charges", d: "Rent, escalation (e.g. 5% p.a. or 15% every 3 years), CAM and maintenance, utilities, taxes (GST on commercial rent; TDS on rent), rent-free fit-out period.", r: "Total occupancy cost.", tl: 1 },
    { s: 2, t: "Security deposit", d: "Amount (often 3–12 months' rent for commercial property in India), interest-free, refund timeline, interest on delayed refund, right to stay on until refund.", r: "Refund disputes at exit are very common.", tl: 1 },
    { s: 2, t: "Use, alterations and reinstatement", d: "Permitted use, fit-outs, approvals, reinstatement obligations at exit, condition schedule.", r: "Reinstatement costs can be large." },
    { s: 2, t: "Repairs, maintenance and insurance", d: "Structural versus internal repairs, landlord's obligations, insurance of building and contents.", r: "Allocation of property risk." },
    { s: 2, t: "Assignment, sub-letting and group use", d: "Rights to sub-let or share with group companies; change of control.", r: "Flexibility for the business." },
    { s: 2, t: "Termination, holding over and exit", d: "Termination rights, notice, holding-over charges (often double rent), handover.", r: "Exit costs.", tl: 1 },
    { s: 3, t: "Stamp duty and registration", d: "State stamp duty; registration requirement and who pays; registration within the statutory period.", r: "Unregistered compulsorily registrable leases are not evidence of the lease terms.", j: { IN: "Registration Act s.17 (leases exceeding one year compulsorily registrable), s.49; Maharashtra Rent Control Act s.55 (all leave-and-licence agreements must be registered); state stamp duty." } }
  ]
});

CR.mod("loan", {
  title: "Loan / facility agreement",
  intro: "Read as the borrower for flexibility, or as the lender for control. LMA/APLMA forms are the market benchmark.",
  items: [
    { s: 2, t: "Facility terms", d: "Amount, purpose, availability period, conditions precedent to drawdown, currency.", r: "Access to funds.", tl: 1 },
    { s: 2, t: "Interest and fees", d: "Rate basis (SOFR, SONIA or € STR for foreign currency; repo- or MCLR-linked in India), margin, default interest, upfront and commitment fees, break costs.", r: "Cost of funds. Note that LIBOR has ceased: check fallbacks in legacy documents." },
    { s: 2, t: "Repayment and prepayment", d: "Schedule, voluntary prepayment and fees, mandatory prepayment events (change of control, disposals, illegality).", r: "Flexibility to refinance.", tl: 1 },
    { s: 3, t: "Representations (repeating)", d: "Which reps repeat at each drawdown and interest date? Materiality and knowledge qualifiers.", r: "A false repeating rep is an event of default." },
    { s: 3, t: "Covenants", d: "Financial covenants (definitions, testing dates, equity cure); information undertakings; negative pledge; restrictions on disposals, acquisitions, dividends, further debt.", r: "Covenants define operating freedom.", tl: 1 },
    { s: 3, t: "Events of default", d: "Non-payment (grace period), covenant breach (cure), cross-default (threshold), insolvency, MAC, change of control, litigation; acceleration.", r: "Determines when the lender can call the loan.", tl: 1, f: ["Cross-default with a low threshold", "Subjective MAC event of default"] },
    { s: 2, t: "Security and guarantees", d: "Assets secured, perfection, guarantor limitations, registration.", r: "Enforceability against assets.", j: { IN: "Companies Act s.77 (register charges within 30 days); CERSAI; stamp duty on security documents; FEMA ECB framework for foreign lenders.", UK: "Registration of charges within 21 days (s.859A)." }, tl: 1 },
    { s: 2, t: "Transfers by the lender", d: "Can the lender assign to anyone (competitors, distressed funds)? Borrower consent rights.", r: "Who the borrower ends up dealing with." },
    { s: 2, t: "Tax gross-up, increased costs and indemnities", d: "Withholding gross-up, increased costs, illegality, break costs, indemnities.", r: "Hidden cost exposure for the borrower." }
  ]
});

CR.mod("guar", {
  title: "Guarantees, indemnities & bank guarantees",
  intro: "A guarantee is easy to give and hard to escape. Check the nature, cap, duration and waivers of guarantor defences.",
  items: [
    { s: 3, t: "Nature: guarantee, indemnity or on-demand", d: "Secondary guarantee (“see to it”) versus primary indemnity versus on-demand (independent) instrument.", r: "On-demand instruments are payable without proof of default." },
    { s: 3, t: "Cap, scope and duration", d: "Maximum amount; which obligations are covered (present and future?); continuing guarantee; expiry; claim period.", r: "Unlimited continuing guarantees are open-ended exposure.", tl: 1, j: { IN: "Contract Act s.28 Exception 3: bank guarantees may set a claim period of at least one year from the specified event." } },
    { s: 2, t: "Waiver of guarantor (surety) defences", d: "Waivers of discharge by variation, time given, release of security, or composition with the principal debtor.", r: "Without waivers, routine amendments can discharge the guarantor.", j: { IN: "Contract Act s.133 (variation without consent discharges the surety), s.134, s.135, s.139, s.141 (loss of security).", UK: "The rule in Holme v Brunskill (variation discharges the guarantor) is usually excluded by an “indulgence” clause." } },
    { s: 2, t: "Demand mechanics", d: "Form of demand, documents required, address, payment timeline.", r: "Defective demands fail.", tl: 1 },
    { s: 2, t: "Guarantor capacity and corporate benefit", d: "Board approval; corporate benefit; statutory limits.", r: "Ultra vires or prohibited guarantees may be unenforceable.", j: { IN: "Companies Act s.185 (loans and guarantees to directors and connected entities), s.186 (inter-corporate limits). FEMA rules for cross-border guarantees (verify current regulations)." } },
    { s: 1, t: "Subrogation and set-off", d: "The guarantor's subrogation rights are postponed until the debt is paid in full; set-off.", r: "Priority between creditor and guarantor." }
  ]
});

CR.mod("loi", {
  title: "Term sheet / LOI / MoU",
  intro: "The key question: what is binding and what is not? Conduct and wording can create a binding contract by accident.",
  items: [
    { s: 3, t: "Binding versus non-binding", d: "Express statement that the document is non-binding except for listed clauses; “subject to contract”; no obligation until a definitive agreement.", r: "Courts may find a binding contract if the essential terms are agreed and the intention is shown.", j: { UK: "RTS Flexible Systems v Molkerei Alois Müller [2010] UKSC 14: conduct can create a binding contract despite “subject to contract”.", US: "Type I and Type II preliminary agreements; a duty to negotiate in good faith can be enforceable (Tribune v Teachers Insurance, SDNY 1987; SIGA v PharmAthene, Del. 2013, expectation damages).", IN: "An MoU is binding if it contains the essential terms and the parties intend it to be binding." } },
    { s: 3, t: "Binding provisions", d: "Confidentiality, exclusivity or no-shop, costs, governing law and jurisdiction, termination.", r: "These must be clear and enforceable." },
    { s: 3, t: "Exclusivity or no-shop period", d: "Duration, scope, extension, termination on a price change, break fee.", r: "Locks the client out of alternatives.", tl: 1 },
    { s: 2, t: "Key commercial terms", d: "Price, structure, conditions, timetable, consistency with what the client agreed.", r: "Term sheets anchor the definitive negotiation." },
    { s: 1, t: "Expiry", d: "Automatic lapse if no definitive agreement by a date.", r: "Avoids indefinite binding provisions.", tl: 1 }
  ]
});

CR.mod("spa", {
  title: "Share / business purchase (SPA / APA / BTA)",
  intro: "Read with the client's due diligence findings. Price mechanics, risk allocation (warranties, indemnities, limitations), conditions and covenants are the core.",
  items: [
    { s: 3, t: "Structure and price mechanics", d: "Share versus asset or slump sale; locked box (leakage definitions, permitted leakage, interest) or completion accounts (principles, dispute expert); earn-out (metrics, accounting policies, buyer's conduct post-closing, acceleration).", r: "The price mechanism decides the value actually paid.", tl: 1 },
    { s: 2, t: "Escrow, holdback and deferred consideration", d: "Amount (5–15%), duration, release mechanics, set-off rights.", r: "The practical recovery source for claims.", tl: 1 },
    { s: 3, t: "Conditions precedent and long-stop date", d: "Regulatory approvals (CCI; sector regulators; FDI approval, including under Press Note 3 for investors from land-border countries); third-party consents; no MAC; long-stop date and termination.", r: "Deal certainty and timing.", tl: 1, j: { IN: "CCI thresholds, including the deal value threshold (over ₹2,000 crore). FEMA pricing guidelines for resident/non-resident transfers. Press Note 3 (2020) government approval route." } },
    { s: 2, t: "Conduct of business between signing and closing", d: "Ordinary-course covenants, actions requiring consent, information access; gun-jumping limits.", r: "Protects value while avoiding premature control." },
    { s: 3, t: "Warranties and disclosure", d: "Fundamental (title, capacity) versus business warranties; knowledge qualifiers; disclosure letter (specific versus general disclosure; is the data room deemed disclosed?); repetition at closing.", r: "Disclosure against warranties shifts risk to the buyer." },
    { s: 3, t: "Specific indemnities", d: "Known issues found in due diligence (tax, litigation, regulatory) covered by pound-for-pound indemnities outside the warranty limits.", r: "Warranties do not cover issues the buyer already knows about." },
    { s: 3, t: "Limitations on claims", d: "De minimis (0.05–0.1% of value), basket (0.5–1%; tipping or deductible), cap (10–30% for business warranties; 100% for fundamental warranties and title), time limits (general 12–24 months; tax 4–7 years or the statutory period).", r: "These define the real exposure.", tl: 1 },
    { s: 2, t: "Sandbagging", d: "Can the buyer claim for breaches it knew of before signing (pro- or anti-sandbagging clause)?", r: "Silence leaves the position to the governing law.", j: { UK: "Knowledge may reduce damages (Eurokey Recycling v Giant Group [2015] EWHC 1640 (Comm)); draft expressly.", US: "Delaware generally allows sandbagging absent a contrary clause (Arwood v AW Site Services, Del. Ch. 2022)." } },
    { s: 2, t: "W&I insurance", d: "Policy terms, exclusions, retention, buyer's recourse limited to the policy, seller's fraud carve-out.", r: "Shifts warranty risk to insurers." },
    { s: 3, t: "MAC / MAE", d: "Definition, carve-outs (market, industry, pandemic), disproportionate-effect carve-back; walk right.", r: "Rarely triggered but critical.", j: { US: "Akorn v Fresenius (Del. Ch. 2018): first Delaware MAE termination upheld; a high bar." } },
    { s: 2, t: "Restrictive covenants on sellers", d: "Non-compete and non-solicit: duration, scope.", r: "Protects the goodwill bought.", j: { IN: "s.27 Exception 1: a seller of goodwill may agree not to carry on a similar business within specified local limits, if reasonable." } },
    { s: 2, t: "Employees and pensions", d: "Transfer of employees (automatic in asset deals in some jurisdictions), retention, liabilities.", r: "Employment liabilities transfer with businesses.", j: { UK: "TUPE 2006 (asset deals).", IN: "Employee transfer and retrenchment rules (Industrial Relations Code 2020)." } },
    { s: 3, t: "Tax", d: "Withholding on payments to non-residents, capital gains, indirect transfer rules, tax indemnity and covenant, stamp duty on share transfers, GST on business transfers.", r: "Tax leakage and buyer withholding liability.", j: { IN: "Buyer withholding obligations on payments to non-residents (Income-tax Act 2025 from 1 Apr 2026); stamp duty on transfers of securities (rates under the Indian Stamp Act as amended 2020: verify for the transfer mode); FEMA pricing and reporting (FC-TRS)." } },
    { s: 2, t: "Listed targets", d: "Takeover regulations, open offers, insider trading.", r: "Mandatory offers and disclosure.", j: { IN: "SEBI SAST 2011 (25% and control triggers); SEBI PIT 2015." } },
    { s: 2, t: "Completion deliverables and post-completion", d: "Deliverables checklist, resignations, board changes, filings, transitional services.", r: "Smooth closing.", tl: 1 }
  ]
});

CR.mod("sha", {
  title: "Shareholders' / investment / JV agreement",
  intro: "Governance, transfer and exit rights matter most. In India, also check enforceability against the company through the Articles.",
  items: [
    { s: 2, t: "Subscription mechanics", d: "Securities (equity, CCPS, CCDs), price and valuation report, conditions precedent, use of proceeds, completion.", r: "Valid issuance and regulatory compliance.", j: { IN: "Companies Act s.42 (private placement) and s.62 (preferential allotment); FEMA pricing and reporting (FC-GPR within 30 days)." } },
    { s: 3, t: "Board and governance", d: "Board composition and nomination rights, quorum (investor director required?), observer rights, committees.", r: "Control over decision-making." },
    { s: 3, t: "Reserved matters (affirmative votes)", d: "Length and breadth of the list; operational versus fundamental matters; thresholds.", r: "Too broad paralyses the company; too narrow leaves the investor unprotected." },
    { s: 2, t: "Information rights", d: "Accounts, budgets, MIS, audit, inspection.", r: "Monitoring the investment.", tl: 1 },
    { s: 3, t: "Transfer restrictions", d: "Lock-in, ROFR or ROFO, tag-along, drag-along (threshold, minimum price, limits on reps required from dragged shareholders), permitted transfers.", r: "Defines liquidity and exit." },
    { s: 3, t: "Anti-dilution and pre-emption", d: "Pre-emptive rights; anti-dilution (broad-based weighted average versus full ratchet); exceptions (ESOP pool).", r: "Protects ownership percentage and value." },
    { s: 2, t: "Liquidation preference", d: "Multiple (1x common), participating or non-participating, seniority, deemed liquidation events.", r: "Waterfall on exit." },
    { s: 3, t: "Exit rights", d: "IPO or strategic-sale timelines, put and call options, buy-back, drag rights on failure to exit.", r: "Investors need a path to liquidity.", tl: 1, j: { IN: "FEMA: options permissible for non-residents without an assured return, exit at a price per pricing guidelines." } },
    { s: 2, t: "Founder obligations", d: "Vesting and leaver provisions (good or bad leaver), time commitment, non-compete and non-solicit.", r: "Keeps founders committed; enforceability limits apply.", j: { IN: "s.27 restraints after exit are risky unless tied to the sale of goodwill." } },
    { s: 3, t: "Articles alignment and enforceability", d: "Are the SHA's transfer restrictions and rights incorporated in the Articles? Is the company a party?", r: "In India, restrictions not in the Articles may not bind the company.", j: { IN: "V.B. Rangaraj v V.B. Gopalakrishnan (SC 1992): transfer restrictions not in the Articles are not binding on the company. Practice: amend the AoA to incorporate the SHA." } },
    { s: 2, t: "Deadlock (JV)", d: "Escalation, mediation, buy-sell (Russian roulette or Texas shoot-out), put and call, winding up.", r: "50:50 JVs need a deadlock exit." },
    { s: 2, t: "JV specifics", d: "Contributions (cash, assets, IP), business plan, funding obligations and default (dilution), related-party contracts with partners, IP licences to the JV and after termination, non-compete between partners (competition law).", r: "JV economics and the risk of partner conflict." },
    { s: 2, t: "Disputes and arbitrability", d: "Arbitration for shareholder disputes; oppression and mismanagement remedies.", r: "Some statutory remedies cannot be arbitrated.", j: { IN: "Oppression and mismanagement petitions before the NCLT are generally treated as non-arbitrable (arbitrability test in Vidya Drolia, SC 2020). Verify for the specific claim." } }
  ]
});

CR.mod("settle", {
  title: "Settlement agreement",
  intro: "The release clause is the deal. Make sure it covers exactly what the client intends, no more and no less.",
  items: [
    { s: 3, t: "Parties and released persons", d: "All relevant parties, affiliates, officers, insurers, successors.", r: "An omitted party can sue later." },
    { s: 3, t: "Scope of release", d: "Claims released (known and unknown; relating to the dispute only or all claims?); mutual or one-way; carve-outs (obligations under the settlement, fraud, non-waivable statutory rights).", r: "Overbroad releases give up unrelated claims.", j: { US: "California Civil Code §1542: an express waiver is needed to release unknown claims." } },
    { s: 2, t: "Payment and conditions", d: "Amount, timing, instalments, tax treatment, consequence of default (consent judgment, acceleration).", r: "Ensures payment actually happens.", tl: 1 },
    { s: 2, t: "No admission, confidentiality and non-disparagement", d: "No admission of liability; confidentiality with legally required carve-outs; mutual non-disparagement.", r: "Limits are imposed by whistleblowing and employment laws.", j: { US: "Speak Out Act 2022 (sexual harassment disputes); SEC Rule 21F-17.", UK: "Employment settlements must meet ERA 1996 s.203 conditions (independent adviser). Harassment NDA restrictions from the Employment Rights Act 2025 are expected in 2027 (verify)." } },
    { s: 2, t: "Ending the proceedings", d: "Withdrawal or dismissal of the claim, consent terms or decree, costs.", r: "Actually ends the litigation.", tl: 1, j: { IN: "CPC Order XXIII Rule 3 (compromise decree); s.89 CPC; Commercial Courts Act s.12A mediated settlements." } }
  ]
});

CR.mod("amend", {
  title: "Amendments, side letters & variations",
  intro: "Small documents with big consequences. Precision and authority are everything.",
  items: [
    { s: 3, t: "Correct base agreement identified", d: "Title, date, parties and all prior amendments listed.", r: "Amending the wrong document or version is void or ineffective." },
    { s: 3, t: "Amendment mechanics in the base agreement followed", d: "Written form, signatories, any consents required (lenders, regulators).", r: "Non-compliant amendments may be ineffective." },
    { s: 2, t: "Precise drafting", d: "Delete, replace or insert language by clause reference; definitions and cross-references updated; consolidated version provided.", r: "Ambiguous amendments create disputes." },
    { s: 2, t: "Effective date and retrospectivity", d: "Effective from signing or backdated? Effect on accrued rights.", r: "Backdating may misstate facts or affect tax.", tl: 1 },
    { s: 2, t: "Side letters", d: "Disclosure to other parties (e.g. other investors' MFN rights), conflict with the entire agreement clause, discoverability.", r: "Undisclosed side letters can breach other contracts." },
    { s: 1, t: "Stamp duty and novation", d: "Stamp duty on the amendment; party changes need novation, not amendment.", r: "Formal validity." }
  ]
});

CR.mod("construct", {
  title: "Construction / EPC (outline)",
  intro: "High-value, time-critical projects. Compare against FIDIC (2017) or NEC4 positions, and involve a projects specialist for detailed review.",
  items: [
    { s: 3, t: "Scope, design responsibility and fitness for purpose", d: "Employer's requirements, design liability (reasonable skill and care versus fitness for purpose), errors in the employer's requirements.", r: "A fitness-for-purpose obligation can override compliance with the specification.", j: { UK: "MT Højgaard v E.ON [2017] UKSC 59: a fitness-for-purpose obligation was enforced despite compliance with the referenced standard." } },
    { s: 3, t: "Time, extension of time and delay LDs", d: "Completion dates, extension-of-time events (including employer delay), time-bar notices, delay LDs (rate and cap, typically 5–20%).", r: "Time-bars can forfeit extension claims.", tl: 1 },
    { s: 2, t: "Price, payment and retention", d: "Milestones and valuations, retention (5–10%), advance payment, price adjustment.", r: "Cash flow and security.", tl: 1, j: { UK: "Construction Act 1996: pay-when-paid prohibited except on insolvency; statutory adjudication." } },
    { s: 2, t: "Variations and claims", d: "Instructions, valuation, notices and time-bars.", r: "Most construction disputes concern variations.", tl: 1 },
    { s: 2, t: "Tests, taking-over and defects liability", d: "Completion tests, performance guarantees and LDs, taking-over certificates, defects notification period (12–24 months).", r: "Transfer of risk and long-tail liability.", tl: 1 },
    { s: 2, t: "Bonds, guarantees and insurance", d: "Performance bond, advance payment guarantee, parent company guarantee, contractor's all-risk insurance.", r: "Security for performance." },
    { s: 2, t: "Ground conditions, force majeure and change in law", d: "Unforeseeable conditions, risk allocation, relief.", r: "Major cost risks." },
    { s: 2, t: "Disputes", d: "Dispute boards (FIDIC 2017 DAAB), adjudication, arbitration; time-bars.", r: "Fast interim resolution during the project.", tl: 1 }
  ]
});

CR.mod("other", {
  title: "Any other contract type: how to approach it",
  intro: "For contracts without a dedicated module, apply the universal modules, then work through these steps.",
  items: [
    { s: 3, t: "Identify the commercial bargain and the risk allocation", d: "What does each party give and get? Which risks are inherent (performance, payment, regulatory, third-party, data, IP)? Who should bear each one (the party best placed to control or insure it)?", r: "Every clause is a risk-allocation decision." },
    { s: 2, t: "Find the market standard form", d: "Industry standard forms and benchmarks: ISDA (derivatives), LMA/APLMA (loans), FIDIC/NEC (construction), BIMCO (shipping), IATA (aviation), AIPN (oil and gas), BVCA/NVCA (venture), ICC model contracts (agency, distribution), trade-association templates.", r: "Deviations from the market standard are the issues to flag." },
    { s: 2, t: "Identify sector regulation and mandatory terms", d: "Regulators, licences and mandatory clauses for the sector and jurisdiction.", r: "Mandatory terms are not negotiable." },
    { s: 2, t: "Apply the universal modules", d: "Parties, definitions, payment, performance, warranties, indemnities, liability, term and termination, confidentiality, IP, data, compliance, force majeure, assignment, disputes, boilerplate and execution.", r: "Most risks recur across contract types." },
    { s: 2, t: "Ask the associate for a precedent", d: "Explicitly ask whether the firm has a precedent or specialist for this contract type.", r: "Saves time and avoids missing specialist points." }
  ]
});
