/* Contract types (which modules apply), scanner keywords and reference library. */
(function () {
  var P = CR.PRE, Q = CR.POST;
  function m() { var a = P.slice(); for (var i = 0; i < arguments.length; i++) a = a.concat(arguments[i]); return a.concat(Q); }
  var RISK = ["u_pay", "u_perf", "u_reps", "u_indem", "u_lol", "u_term", "u_conf", "u_ip", "u_data", "u_comp", "u_ins", "u_fm", "u_assign"];
  var NDA_EXPECT = [
    ["Definition of Confidential Information", /confidential information[”"]?\s*(means|shall mean|includes|has the meaning)/i],
    ["Exclusion: public domain", /public(ly)?\s+(domain|available)|available to the public/i],
    ["Exclusion: already known / third party", /already (known|in (its|the) possession)|lawfully (received|obtained) from a third party|prior to (its )?disclosure/i],
    ["Exclusion: independently developed", /independently\s+develop/i],
    ["Compelled disclosure carve-out", /required by (law|any law|applicable law|a court)|court order|legally (required|compelled)|regulator/i],
    ["Return / destruction", /\breturn\b[\s\S]{0,80}(destroy|destruction)|destroy|destruction/i],
    ["Duration / term", /\b(term|period) of\b|years? (from|after)|months? (from|after)|surviv|expir/i],
    ["Permitted disclosees / Representatives", /representatives?|need[- ]to[- ]know/i],
    ["Injunctive relief", /injunct|specific performance|equitable relief/i],
    ["No licence granted", /no (licen[cs]e|right|title)|not (be construed as )?grant/i]
  ];
  var COMM_EXPECT = [
    ["Limitation of liability", /limitation of liability|aggregate liability|shall not exceed|in no event shall|liability .{0,40}limited to/i],
    ["Exclusion of indirect / consequential loss", /indirect|consequential/i],
    ["Indemnity", /indemnif/i],
    ["Fees / price", /\bfees?\b|\bcharges?\b|\bprice\b/i],
    ["Payment terms", /invoice|payment .{0,40}within|days of (receipt|the date of invoice)/i],
    ["Taxes", /\btax(es)?\b|\bGST\b|\bVAT\b|withholding/i],
    ["Warranties", /warrant/i],
    ["Intellectual property", /intellectual property/i],
    ["Data protection", /personal data|data protection|privacy/i],
    ["Force majeure", /force majeure/i],
    ["Insurance", /insurance/i],
    ["Audit rights", /\baudit/i],
    ["Subcontracting", /sub-?contract/i]
  ];
  var SERV_EXPECT = COMM_EXPECT.concat([
    ["Service levels / SLA", /service level|availability|uptime|\bSLA\b/i],
    ["Acceptance", /acceptance|accept(ed)? the deliverable/i],
    ["Termination for convenience", /convenience|without cause/i],
    ["Exit / transition / data return", /transition|exit (plan|assistance)|return of (customer |client )?data|export/i],
    ["Change control", /change (request|control|order)/i]
  ]);
  var KW_COMMON = ["perpetual", "perpetuity", "indefinite", "irrevocabl", "survive", "indemnif", "hold harmless", "liquidated", "penalt", "sole discretion", "absolute discretion", "best efforts", "best endeavours", "ensure", "procure", "immediately", "forthwith", "promptly", "without delay", "at any time", "from time to time", "exclusiv", "non-compet", "solicit", "circumvent", "governed by", "exclusive jurisdiction", "arbitrat", "waive", "unlimited", "uncapped", "consequential", "deemed", "automatically renew", "auto-renew", "set-off", "set off", "assign", "change of control", "affiliate", "notwithstanding", "disabl", "self-help", "suspen", "privilege", "artificial intelligence", "machine learning", "abate", "disregard"];

  CR.KW_COMMON = KW_COMMON;
  CR.EXPECT_COMMON = [
    ["Governing law", /govern(ed|ing)\s+(by|law)|construed in accordance with|laws of/i],
    ["Jurisdiction / dispute resolution", /jurisdiction|arbitrat|courts? (of|at|in)/i],
    ["Notices", /\bnotices?\b/i],
    ["Entire agreement", /entire agreement|whole agreement|supersede/i],
    ["Assignment", /\bassign/i],
    ["Termination", /terminat/i],
    ["Severability", /severab|invalid(ity)?|unenforceab/i],
    ["Amendment / variation in writing", /amend(ment|ed)?|variation|modif(y|ication)/i],
    ["Counterparts / e-signature", /counterparts?|electronic signature|e-sign/i],
    ["Confidentiality", /confidential/i]
  ];

  var G1 = "Confidentiality agreements", G2 = "Commercial & technology", G3 = "People", G4 = "Property & finance", G5 = "Corporate & M&A", G6 = "Disputes & variations", G7 = "Other";

  CR.type("nda_mna", { group: G1, name: "NDA: M&A / evaluation (unilateral)", desc: "Sale processes: “Evaluation Material”, “Transaction”, banker or advisor; bidder receives target information.", sides: { recipient: { label: "Recipient (bidder / potential acquirer)", role: "recipient" }, discloser: { label: "Discloser (seller / target / advisor)", role: "discloser" } }, mods: m(["nda_core", "nda_mna", "u_comp"]), kw: ["standstill", "evaluation material", "no-hire", "hire", "contact", "fee", "commission", "success fee", "representatives", "financing sources", "clean team", "data room", "definitive agreement"], expect: NDA_EXPECT.concat([["Non-solicit period", /solicit/i], ["Standstill (if listed target)", /standstill|acquire .{0,40}securities/i]]) });
  CR.type("nda_mutual", { group: G1, name: "NDA: commercial, mutual", desc: "Two businesses exploring a partnership, vendor deal, JV, licensing or pilot; both disclose.", sides: { mutual: { label: "Mutual (client both discloses and receives)", role: "both" }, recipient: { label: "Client mainly receives", role: "recipient" }, discloser: { label: "Client mainly discloses", role: "discloser" } }, mods: m(["nda_core", "nda_comm", "nda_msa"]), kw: ["residual", "feedback", "suggestion", "reverse engineer", "licen", "independently develop", "compet", "supersede", "prior agreement"], expect: NDA_EXPECT });
  CR.type("nda_oneway", { group: G1, name: "NDA: commercial, one-way", desc: "Vendor receiving customer information to scope a bid, or customer receiving supplier pricing or tech.", sides: { recipient: { label: "Recipient", role: "recipient" }, discloser: { label: "Discloser", role: "discloser" } }, mods: m(["nda_core", "nda_comm", "nda_msa"]), kw: ["residual", "feedback", "reverse engineer", "licen", "independently develop", "compet", "supersede"], expect: NDA_EXPECT });
  CR.type("nda_emp", { group: G1, name: "NDA / restrictive covenants: employee or contractor", desc: "Confidentiality, IP and restrictive covenants with individuals.", sides: { employer: { label: "Company / employer", role: "discloser" }, individual: { label: "Individual", role: "recipient" } }, mods: m(["nda_core", "nda_emp", "u_ip"]), kw: ["non-compete", "solicit", "garden leave", "whistle", "immunity", "invention", "moral rights"], expect: NDA_EXPECT });

  CR.type("msa", { group: G2, name: "MSA / services agreement (incl. SOWs)", desc: "Consulting, IT, BPO, managed services, professional services; MSA plus SOWs or order forms.", sides: { customer: { label: "Customer", role: "buyer" }, supplier: { label: "Supplier / service provider", role: "seller" } }, mods: m(["msa"], RISK, ["nda_msa"]), kw: ["sole and exclusive remedy", "service credit", "assumptions", "acceptance", "convenience", "transition", "step-in", "benchmark", "TUPE", "key personnel", "minimum", "gross-up"], expect: SERV_EXPECT });
  CR.type("saas", { group: G2, name: "SaaS / cloud subscription", desc: "Software-as-a-service, PaaS/IaaS, cloud platforms; usually on vendor paper.", sides: { customer: { label: "Customer / subscriber", role: "buyer" }, supplier: { label: "Provider / vendor", role: "seller" } }, mods: m(["saas", "msa"], RISK), kw: ["uptime", "availability", "maintenance window", "suspend", "acceptable use", "aggregate", "anonymi", "machine learning", "train", "artificial intelligence", "sub-processor", "export", "price increase", "renewal"], expect: SERV_EXPECT });
  CR.type("lic", { group: G2, name: "Software licence (on-premise) & maintenance", desc: "Perpetual or term licences, maintenance and support, escrow.", sides: { customer: { label: "Licensee", role: "buyer" }, supplier: { label: "Licensor", role: "seller" } }, mods: m(["lic"], RISK), kw: ["audit", "true-up", "named user", "concurrent", "processor", "core", "virtual", "reverse engineer", "escrow", "end of life", "reinstatement"], expect: COMM_EXPECT.concat([["Licence grant", /grants? .{0,40}licen[cs]e/i], ["Audit", /audit/i], ["Support / maintenance", /maintenance|support/i]]) });
  CR.type("dpa", { group: G2, name: "Data processing agreement (DPA)", desc: "GDPR Art. 28 / DPDP processor terms, SCCs, sub-processors.", sides: { customer: { label: "Controller / Data Fiduciary", role: "buyer" }, supplier: { label: "Processor", role: "seller" } }, mods: m(["dpa", "u_data", "u_lol", "u_term"]), kw: ["sub-processor", "standard contractual clauses", "transfer", "breach", "without undue delay", "instructions", "audit", "delete", "return", "anonymi"], expect: [["Processing particulars", /subject[- ]matter|categories of (personal )?data|data subjects/i], ["Documented instructions", /documented instructions|instructions of the (controller|customer)/i], ["Sub-processors", /sub-?processor/i], ["Breach notification", /breach/i], ["International transfers", /transfer|standard contractual clauses/i], ["Deletion / return", /delet|return/i], ["Audit", /audit/i], ["Security measures", /technical and organi[sz]ational|security measures/i]] });
  CR.type("cons", { group: G2, name: "Consultancy / independent contractor", desc: "Individual or company consultants, freelancers, advisors.", sides: { customer: { label: "Client (engaging party)", role: "buyer" }, supplier: { label: "Consultant / contractor", role: "seller" } }, mods: m(["cons", "u_pay", "u_perf", "u_ip", "u_conf", "u_data", "u_lol", "u_term", "u_comp", "u_ins"]), kw: ["employee", "employment", "control", "substitute", "exclusiv", "assign", "moral rights", "tax", "IR35"], expect: COMM_EXPECT });
  CR.type("goods", { group: G2, name: "Supply / purchase of goods", desc: "Manufacturing, component supply, purchase agreements, framework supply.", sides: { customer: { label: "Buyer / purchaser", role: "buyer" }, supplier: { label: "Seller / supplier", role: "seller" } }, mods: m(["goods"], RISK), kw: ["incoterms", "title", "risk", "retention of title", "inspection", "reject", "recall", "minimum order", "take or pay", "forecast", "obsolescence", "CISG", "Vienna Convention"], expect: COMM_EXPECT.concat([["Delivery terms", /deliver/i], ["Title and risk", /\btitle\b|\brisk\b/i], ["Inspection / rejection", /inspect|reject/i], ["Recall", /recall/i]]) });
  CR.type("dist", { group: G2, name: "Distribution / reseller / agency / franchise", desc: "Route-to-market agreements.", sides: { supplier: { label: "Principal / supplier / franchisor", role: "seller" }, customer: { label: "Distributor / reseller / agent / franchisee", role: "buyer" } }, mods: m(["dist"], RISK), kw: ["exclusive", "territory", "resale price", "minimum", "target", "online", "trade mark", "compensation", "indemnity", "buy-back", "non-compete", "franchise fee", "royalty"], expect: COMM_EXPECT.concat([["Territory", /territor/i], ["Exclusivity", /exclusiv/i], ["Targets / minimums", /minimum|target/i]]) });
  CR.type("ipdeal", { group: G2, name: "IP assignment / IP or technology licence", desc: "Assignments of copyright, patents or trade marks; technology licences; brand licences.", sides: { customer: { label: "Assignee / licensee", role: "buyer" }, supplier: { label: "Assignor / licensor", role: "seller" } }, mods: m(["ipdeal", "u_ip", "u_pay", "u_reps", "u_indem", "u_lol", "u_term", "u_conf", "u_comp"]), kw: ["hereby assign", "agree to assign", "royalt", "exclusive", "sole", "sublicen", "improvement", "grant-back", "no challenge", "moral rights", "territory", "perpetual"], expect: COMM_EXPECT.concat([["Assignment / grant wording", /hereby assigns?|grants? .{0,40}licen[cs]e/i], ["Territory", /territor|worldwide/i], ["Duration", /perpetu|term of|years/i]]) });
  CR.type("construct", { group: G2, name: "Construction / EPC (outline)", desc: "Construction, EPC, design-and-build. Outline only; involve a projects specialist.", sides: { customer: { label: "Employer / owner", role: "buyer" }, supplier: { label: "Contractor", role: "seller" } }, mods: m(["construct", "u_pay", "u_perf", "u_reps", "u_indem", "u_lol", "u_term", "u_ins", "u_fm", "u_assign"]), kw: ["fitness for purpose", "extension of time", "time bar", "liquidated", "retention", "defects", "taking over", "performance bond", "variation", "ground conditions", "pay when paid"], expect: COMM_EXPECT });

  CR.type("emp", { group: G3, name: "Employment agreement / offer letter", desc: "Employment contracts, offer letters, executive service agreements.", sides: { employer: { label: "Employer", role: "buyer" }, employee: { label: "Employee", role: "seller" } }, mods: m(["emp", "nda_emp", "u_data", "u_term"]), kw: ["probation", "notice", "garden leave", "non-compete", "solicit", "bond", "clawback", "transfer", "discretion", "gratuity", "variable"], expect: [["Notice period", /notice/i], ["Remuneration", /salary|remuneration|compensation|CTC/i], ["Confidentiality", /confidential/i], ["IP assignment", /intellectual property|invention/i], ["Termination", /terminat/i]] });

  CR.type("lease", { group: G4, name: "Commercial lease / leave & licence", desc: "Office, retail, warehouse; lease or leave-and-licence.", sides: { customer: { label: "Tenant / licensee", role: "buyer" }, supplier: { label: "Landlord / licensor", role: "seller" } }, mods: m(["lease", "u_pay", "u_term", "u_indem", "u_lol", "u_ins", "u_fm", "u_assign"]), kw: ["lock-in", "escalat", "security deposit", "interest free", "reinstat", "holding over", "maintenance", "CAM", "sub-let", "registration", "stamp"], expect: [["Rent", /rent|licen[cs]e fee/i], ["Escalation", /escalat|increase/i], ["Security deposit", /deposit/i], ["Lock-in", /lock[- ]in/i], ["Term", /term|period/i], ["Termination", /terminat/i], ["Registration / stamp duty", /regist|stamp/i]] });
  CR.type("loan", { group: G4, name: "Loan / facility agreement", desc: "Term loans, revolving facilities, inter-corporate loans, ECBs.", sides: { customer: { label: "Borrower", role: "buyer" }, supplier: { label: "Lender", role: "seller" } }, mods: m(["loan", "u_pay", "u_reps", "u_indem", "u_assign", "u_comp"]), kw: ["event of default", "cross-default", "material adverse", "negative pledge", "covenant", "prepay", "break cost", "default interest", "accelerat", "gross-up", "increased cost"], expect: [["Interest", /interest/i], ["Repayment", /repay/i], ["Events of default", /event of default/i], ["Covenants", /covenant|undertak/i], ["Security", /security|charge|mortgage|pledge/i]] });
  CR.type("guar", { group: G4, name: "Guarantee / bank guarantee / letter of comfort", desc: "Parent guarantees, bank guarantees, performance bonds.", sides: { customer: { label: "Beneficiary", role: "buyer" }, supplier: { label: "Guarantor", role: "seller" } }, mods: m(["guar", "u_reps"]), kw: ["on demand", "continuing", "irrevocabl", "unconditional", "principal debtor", "waive", "variation", "expiry", "claim period"], expect: [["Maximum amount", /maximum|not exceed|limited to/i], ["Expiry / claim period", /expir|claim period|valid (until|till)/i], ["Demand", /demand/i]] });

  CR.type("loi", { group: G5, name: "Term sheet / LOI / MoU", desc: "Preliminary agreements before definitive documents.", sides: { customer: { label: "Buyer / investor", role: "buyer" }, supplier: { label: "Seller / company", role: "seller" } }, mods: m(["loi", "u_conf", "u_comp"]), kw: ["binding", "non-binding", "subject to contract", "exclusiv", "no-shop", "break fee", "good faith", "costs"], expect: [["Binding / non-binding statement", /binding/i], ["Exclusivity", /exclusiv|no[- ]shop/i], ["Expiry", /expir|lapse|terminat/i], ["Confidentiality", /confidential/i]] });
  CR.type("spa", { group: G5, name: "Share / business purchase (SPA / APA / BTA)", desc: "Acquisitions of shares or businesses.", sides: { customer: { label: "Buyer / purchaser", role: "buyer" }, supplier: { label: "Seller / vendor", role: "seller" } }, mods: m(["spa", "u_reps", "u_indem", "u_lol", "u_conf", "u_comp", "u_data", "u_assign"]), kw: ["locked box", "leakage", "completion accounts", "earn-out", "escrow", "material adverse", "disclosure letter", "data room", "sandbag", "de minimis", "basket", "cap", "long stop", "W&I", "specific indemnit", "tax"], expect: [["Purchase price", /consideration|purchase price/i], ["Conditions precedent", /condition(s)? precedent/i], ["Warranties", /warrant/i], ["Indemnities", /indemnif/i], ["Limitations", /de minimis|threshold|basket|aggregate|cap/i], ["Long-stop date", /long[- ]stop/i]] });
  CR.type("sha", { group: G5, name: "Shareholders' / investment / JV agreement", desc: "SHAs, SSAs, JV agreements, investment documents.", sides: { customer: { label: "Investor / incoming shareholder", role: "buyer" }, supplier: { label: "Company / founders / promoters", role: "seller" } }, mods: m(["sha", "u_reps", "u_indem", "u_conf", "u_comp", "u_assign"]), kw: ["reserved matter", "affirmative", "drag", "tag", "ROFR", "right of first", "pre-empt", "anti-dilution", "ratchet", "liquidation preference", "put option", "call option", "deadlock", "vesting", "leaver", "articles"], expect: [["Board composition", /board/i], ["Reserved matters", /reserved matter|affirmative/i], ["Transfer restrictions", /transfer/i], ["Exit", /exit|IPO|initial public offer/i], ["Deadlock", /deadlock/i]] });

  CR.type("settle", { group: G6, name: "Settlement agreement", desc: "Commercial or employment settlements, releases.", sides: { customer: { label: "Paying / defending party", role: "buyer" }, supplier: { label: "Receiving / claiming party", role: "seller" } }, mods: m(["settle", "u_conf"]), kw: ["release", "discharge", "unknown claims", "no admission", "non-disparag", "1542", "withdraw", "consent"], expect: [["Release", /releas/i], ["Payment", /pay/i], ["No admission", /admission/i], ["Withdrawal of proceedings", /withdraw|dismiss/i]] });
  CR.type("amend", { group: G6, name: "Amendment / side letter / variation", desc: "Amendments, addenda, side letters, extensions, waivers.", sides: { mutual: { label: "Our client (either side)", role: "both" } }, mods: m(["amend"]), kw: ["amend", "delete", "replace", "insert", "effective", "remain in full force", "side letter"], expect: [["Identification of base agreement", /agreement dated|dated .{0,30}\d{4}/i], ["Effective date", /effective/i], ["Rest unchanged", /full force|remain unchanged|unamended/i]] });

  CR.type("other", { group: G7, name: "Any other contract (universal checklist)", desc: "Use when no dedicated type fits: all universal modules plus an approach guide.", sides: { customer: { label: "Party receiving the main performance / paying", role: "buyer" }, supplier: { label: "Party providing the main performance", role: "seller" }, mutual: { label: "Both / unclear", role: "both" } }, mods: m(["other"], RISK), kw: [], expect: COMM_EXPECT });
})();

/* ---------------- Reference library ---------------- */
CR.ref.method = [
  { h: "The goal", b: "The goal is not to “read the contract”. It is to produce a decision-ready, ranked list of issues for the associate. Reading is how you get there. Read with that goal and a pen, and you stay engaged, because you are hunting for something." },
  { h: "Step 0: Intake (5 min)", b: "Who is our client? Which side? What is the deal in one sentence? Is there a precedent or client standard? Which turn is this? What output is wanted, and by when? If you cannot reach the associate, write your assumptions at the top of your output." },
  { h: "Pass 1: Skeleton (10 min)", b: "Do not analyse yet. Map the parties, recitals, definitions, term, termination, liability, governing law, dispute resolution and signature blocks. Read the definitions first. Fill the matter details in the Setup tab." },
  { h: "Pass 2: Obligations (main pass)", b: "For every “shall / must / will / undertakes / shall not”, write: WHO must DO WHAT, BY WHEN, FOR HOW LONG, UNLESS…, IF NOT → consequence. Highlight red for obligations on our client, green for protections for our client, yellow for numbers, dates and periods (they feed the Timeline Table). If you cannot write the one-liner, the clause is unclear: flag it." },
  { h: "Pass 3: Checklist", b: "Work through this app's checklist for the contract type. Its job is to catch what is missing (no cap, no carve-out, no end date), which pure reading never catches. Use the Scanner tab for keywords, time periods, missing clauses and defined-term issues." },
  { h: "Pass 4: Joins (10 min)", b: "Cross-references, defined terms, survival versus term, termination versus survival, cap versus indemnities versus confidentiality and data, MSA versus SOW precedence, earlier NDA versus entire agreement." },
  { h: "Write-up", b: "Cover note (5–8 lines), issues list ranked by importance (not clause order), Timeline Table, clean redline. The associate should be able to read the cover note and the top 3 rows and know what matters." },
  { h: "Staying focused", b: "20–25 minute blocks with 3-minute breaks. Annotate on paper or a PDF; never just read on screen. Read the obligation sentences aloud quietly. Use three highlight colours. Do the high-risk clauses (liability, indemnity, term, termination, restrictive covenants, law and forum) while you are fresh." },
  { h: "If time is short", b: "Use the Express filter (critical items only). Do the intake, the Scanner, the critical items and the Timeline Table. Tell the associate in the cover note which areas you did not cover. Stated limits beat silent gaps." }
];

CR.ref.statuses = [
  ["Not reviewed", "Default."],
  ["Accepted (state reason)", "Fine as drafted. You MUST write why: market, precedent, mutual, low risk."],
  ["Flag: issue", "A problem you have identified; write Issue → Risk → Recommendation → Ask."],
  ["Changed (redlined)", "You have amended it; say what and why in one line."],
  ["Associate to decide", "A judgment call. Give the options and your recommendation."],
  ["Client to confirm", "A commercial point only the client can answer. Write the exact question."],
  ["N/A", "Not relevant to this document (state why if not obvious)."]
];

CR.ref.comment = {
  formula: "[Clause ref, topic]\nIssue: what the clause does that is a problem, or what is missing (1 line)\nRisk: why it matters to OUR CLIENT in THIS deal (1 line)\nRecommendation: what you propose or have redlined (1–2 lines)\nAsk (associate / client): the specific decision or confirmation needed",
  weak: ["“This clause provides that…” (a summary)", "“Noted.” / “Fine.” / “Agreed.” (no reason)", "“May be an issue.” (what issue? for whom?)", "“Please review.” (review what? decide what?)"],
  strong: ["“For our client as Recipient, this means…”", "“Compared to [precedent / market]…”", "“I recommend… because…”", "“Please confirm whether…” / “Do we have instructions on…”", "“Suggested question for client: …”"],
  examples: [
    { topic: "Jurisdiction", weak: "Cl. 14: Governed by [State X] law; [City Y] courts exclusive. Agreed.", strong: "Cl. 14, governing law and jurisdiction. Issue: [State X] law and EXCLUSIVE jurisdiction of [City Y] courts: the counterparty's home forum. Risk: the client would have to defend any claim abroad under unfamiliar law, at higher cost. Recommendation: propose [client's home law and courts], or as a fallback non-exclusive jurisdiction. No precedent found on the DMS. Ask (associate): do we have instructions or a precedent? If the client is relaxed for this deal, I will mark it accepted." },
    { topic: "Perpetual confidentiality", weak: "Cl. 3: Recipient to keep information confidential.", strong: "Cl. 3 + cl. 12 (survival), duration. Issue: no time limit, and cl. 12 says cl. 3 survives termination without an end date, so the obligations are perpetual. Risk: the client is bound indefinitely; above market for an M&A NDA. Recommendation: redlined to 2 years from the date of the NDA; trade secrets protected while they remain trade secrets. Ask (associate): confirm 2 years, or tell me the client's standard." },
    { topic: "Termination", weak: "Cl. 11: Discloser may terminate at any time. Agreed.", strong: "Cl. 11, termination. Issue: only the Discloser can end the process; on termination the client must return everything “immediately”; cl. 8–9 covenants continue with no end date. Risk: covenants bind the client indefinitely, and immediate return is impossible for backups and board papers. Recommendation: (i) accept the Discloser's right (market for auctions); (ii) “within 15 business days” with backup and legal-retention carve-outs; (iii) cap cl. 8–9 at 12 months. Ask (associate): OK to send (ii)–(iii)? Do we know the client's appetite on the non-solicit period?" },
    { topic: "Liability cap vs data", weak: "Cl. 18: Liability capped at 12 months' fees.", strong: "Cl. 18, limitation of liability (customer side). Issue: the cap (12 months' fees, about ₹40L) covers ALL claims including confidentiality and data breach, and cl. 18.2 excludes “loss of data”. Risk: the supplier hosts customer data; a breach could cost far more (regulatory, notification, claims), and the exclusion removes the core loss. Recommendation: carve confidentiality, data protection and the IP indemnity out of the cap, or a super-cap of 3× annual fees; delete the “loss of data” exclusion or limit it to restoration costs. Ask (associate): the client's risk appetite and insurance? Suggested client question: “If the supplier leaked your customers' data, its liability would be capped at about ₹40L. Is that acceptable?”" }
  ]
};

CR.ref.escalate = [
  "Governing law, jurisdiction, arbitration seat and appointment mechanism",
  "Any obligation that is perpetual, indefinite, or has no end date (confidentiality, covenants, survival, guarantees)",
  "Termination rights (or the lack of them), and what survives termination",
  "Non-compete, non-solicit, no-hire, non-circumvention, no-contact, standstill, exclusivity, MFN",
  "Indemnities, uncapped liability, carve-outs from caps, liquidated damages, penalties",
  "Payment obligations hidden in non-payment documents (e.g. advisor fee tails in NDAs)",
  "Obligations binding affiliates or Representatives for whom the client is liable",
  "Unilateral rights for the counterparty: variation, suspension, price increase, policy change",
  "Every deadline, notice period and vague time word (promptly, immediately, forthwith)",
  "Data: personal-data processing, transfers, breach-notification timelines, data-breach liability",
  "IP ownership and assignment formalities",
  "Entire agreement clauses that supersede earlier NDAs, LOIs or side letters",
  "Representations the client must give about itself (confirm the facts with the client)",
  "Anything that differs from the precedent or the client's standard",
  "Any right for the counterparty to disable software or suspend a service without notice",
  "Privileged material in a data room, or legal advice shared without a common interest agreement",
  "Confidential Information that may be put into AI tools without no-training and no-retention terms"
];

CR.ref.market = [
  ["NDA confidentiality period: M&A", "1–3 years (2 common)", "Trade secrets while they remain trade secrets"],
  ["NDA confidentiality period: commercial", "2–5 years (3 common)", "Longer for source code and highly sensitive tech"],
  ["Oral disclosures confirmed in writing", "15–30 days", "Recipient-friendly position"],
  ["Return / destroy on request", "10–30 days", "Backup, legal-retention and board-paper carve-outs"],
  ["Non-solicit in an M&A NDA", "12–24 months", "12 recipient-friendly; general-advertisement carve-out"],
  ["Standstill (listed targets)", "6–18 months", "Fall-away on a third-party deal"],
  ["Payment terms", "30–60 days", "India MSE suppliers: 45 days maximum by statute"],
  ["Cure period for breach", "15–30 days", "Non-payment often 10–15 days"],
  ["Non-renewal notice", "30–90 days", "Watch auto-renewal traps"],
  ["Termination for convenience notice", "30–90 days", "Plus payment for work done"],
  ["Price increase cap", "CPI or 3–7% p.a.", "With 60–90 days' notice"],
  ["General liability cap (services)", "100–200% of annual fees", "Greater of a fixed sum and fees for the early term"],
  ["Super-cap (data / confidentiality)", "2–5× annual fees or a fixed sum", "Highly deal-specific"],
  ["SaaS availability", "99.5–99.99%", "99.9% ≈ 43.8 min downtime per month"],
  ["Service credits cap", "5–20% of monthly fees", "Customer: not the sole remedy"],
  ["Processor → controller breach notice", "24–72 hours", "Must beat the controller's 72-hour GDPR clock"],
  ["Data export after termination", "30–90 days", "Standard machine-readable format"],
  ["Transition / exit assistance", "3–12 months", "Critical outsourcing: longer"],
  ["Warranty period (services / software)", "30–90 days (software); 3–12 months (deliverables)", "Goods: 12–24 months common"],
  ["SPA general warranty claims period", "12–24 months", "Tax 4–7 years or the statutory period; title and fundamentals longer"],
  ["SPA de minimis / basket / cap", "0.05–0.1% / 0.5–1% / 10–30% of value", "Fundamental warranties up to 100%"],
  ["Escrow / holdback", "5–15% of price", "12–24 months"],
  ["Delay LD cap (construction)", "5–20% of contract price", "Retention 5–10%; defects period 12–24 months"],
  ["Commercial lease escalation (India)", "~5% p.a. or 15% every 3 years", "Security deposit often 3–12 months' rent"],
  ["Data-breach super-cap", "A multiple of the general cap, or a fixed sum", "No single market figure; size it to data volume and regulatory exposure"],
  ["Office lease lock-in (India)", "3–5 years (commonly cited)", "Exit notice after the lock-in commonly 3–6 months"]
];

CR.ref.glossary = [
  ["Representation", "A statement of fact that induces the contract. If false: misrepresentation remedies (rescission, damages)."],
  ["Warranty", "A contractual promise that a fact is true. If false: damages for breach. In SPAs, usually the main buyer protection."],
  ["Covenant / undertaking", "A promise to do or not do something in the future."],
  ["Condition", "(i) A term whose breach allows termination; (ii) a condition precedent that must be satisfied before obligations arise."],
  ["Indemnity", "A promise to pay for specified losses, often regardless of fault and outside normal damages rules. Check whether it is capped."],
  ["Hold harmless", "A promise not to seek recovery from the other party; usually paired with an indemnity."],
  ["Limitation of liability / cap", "The maximum amount recoverable. Check its basis, mutuality, aggregation and carve-outs."],
  ["Consequential / indirect loss", "Loss not flowing naturally from the breach (second limb of Hadley v Baxendale in English law). Meaning varies by jurisdiction, so list the excluded heads expressly."],
  ["Liquidated damages (LDs)", "A pre-agreed sum payable on a specified breach (e.g. delay). Unenforceable if a penalty (UK: Cavendish test; India: s.74 reasonable compensation)."],
  ["Service credits", "Price reductions for missed SLAs. The key question: are they the sole remedy?"],
  ["Best / reasonable efforts", "Effort standards of differing intensity (especially in English law). Define them objectively."],
  ["Time is of the essence", "Failure to perform by the date allows termination, not just damages."],
  ["Material breach", "A serious breach justifying termination; often undefined, so define it or list triggers."],
  ["Cure period", "Time allowed to remedy a breach before termination."],
  ["Survival", "Which clauses continue after termination or expiry, and for how long."],
  ["Entire agreement", "The written contract is the whole deal; prior agreements and statements are superseded."],
  ["Non-reliance", "Each party confirms it did not rely on statements outside the contract; can bar misrepresentation claims (fraud excepted)."],
  ["Force majeure", "Relief from performance for events beyond control, as defined in the contract."],
  ["Frustration", "A doctrine discharging a contract when performance becomes impossible or radically different (narrow)."],
  ["Change of control", "A change in who controls a party; often a termination or consent trigger."],
  ["Assignment vs novation", "Assignment transfers benefits; novation transfers the whole contract (benefits and burdens) with everyone's consent."],
  ["Seat vs venue (arbitration)", "Seat = legal home of the arbitration (decides the supervisory courts and procedural law); venue = physical location of hearings."],
  ["Exclusive vs non-exclusive jurisdiction", "Exclusive: claims only in the named courts. Non-exclusive: the named courts plus any other competent court."],
  ["Asymmetric jurisdiction", "Only one party (often the lender) may sue in other forums."],
  ["Unilateral NDA", "Only one party discloses. Mutual: both disclose and both are bound."],
  ["Representatives", "Persons the recipient may share information with (employees, advisors, financiers, affiliates)."],
  ["Residuals clause", "Recipient may use information retained in unaided memory; favours the bigger recipient."],
  ["Non-circumvention", "A promise not to bypass the introducing party to deal directly with the introduced party."],
  ["Standstill", "A promise not to acquire the target's securities or launch a hostile approach for a period."],
  ["Clean team", "A restricted group (often external advisors) allowed to see competitively sensitive information."],
  ["MAC / MAE", "Material Adverse Change / Effect: a defined event allowing a party to walk away or a condition to fail."],
  ["Locked box", "Price fixed from historic accounts; seller promises no value leakage after the locked-box date."],
  ["Completion accounts", "Price adjusted after closing based on accounts prepared at completion."],
  ["Earn-out", "Deferred price dependent on post-closing performance."],
  ["De minimis / basket / cap", "Claim thresholds: individual claims below de minimis are ignored; claims count only once aggregated above the basket (tipping = recover from first rupee/pound; deductible = only the excess); cap = maximum."],
  ["Sandbagging", "Buyer claiming for breaches it knew about before signing. Pro- or anti-sandbagging clauses settle the point."],
  ["W&I insurance", "Warranty and indemnity insurance covering breach of warranty claims."],
  ["Drag-along / tag-along", "Drag: majority can force minority to sell on the same terms. Tag: minority can join a majority sale."],
  ["ROFR / ROFO", "Right of first refusal (match a third-party offer) / right of first offer (be offered first)."],
  ["Anti-dilution", "Price protection for investors if shares are later issued at a lower price (full ratchet vs weighted average)."],
  ["Liquidation preference", "Investor's right to receive a set multiple of its investment before others on an exit or liquidation."],
  ["Reserved matters", "Decisions requiring a specific shareholder's or investor's consent."],
  ["Escrow (source code)", "Deposit of source code with a third party, released on specified triggers (e.g. vendor insolvency)."],
  ["Step-in", "The customer's right to take over a failing service temporarily."],
  ["Ipso facto clause", "Termination triggered by the counterparty's insolvency; restricted by statute in India (IBC moratorium), the UK and the US."],
  ["Controller / processor", "GDPR roles: controller decides the purposes and means; processor acts on instructions. India DPDP equivalent: Data Fiduciary / Data Processor."],
  ["SCCs", "Standard Contractual Clauses: EU-approved transfer terms for exporting personal data."],
  ["Battle of the forms", "Competing standard terms in POs and acknowledgements; decided by offer/acceptance rules and precedence clauses."],
  ["Incoterms", "ICC trade terms allocating delivery, cost and risk (e.g. FOB, CIF, DAP, DDP): always state the version (Incoterms 2020) and the named place."],
  ["Gross-up", "A payer increases a payment so the payee receives the full amount after withholding tax."],
  ["Set-off", "Deducting amounts owed to you from amounts you owe."],
  ["Contra proferentem", "Ambiguity construed against the party relying on or drafting the clause."],
  ["Blue pencil", "Courts deleting (not rewriting) unenforceable parts of a clause."],
  ["Stamp duty", "A tax on instruments; in India, unstamped documents are inadmissible in evidence until duty and penalty are paid."],
  ["Materiality scrape", "An SPA clause that reads the warranties as if materiality qualifiers were deleted, for deciding breach, calculating losses, or both (single or double scrape)."],
  ["Common interest privilege", "An exception to waiver that lets parties with a shared legal interest exchange privileged material; usually documented in a separate common interest agreement."],
  ["Self-help / kill switch", "A licensor's contractual or technical ability to disable software without a court order."],
  ["Group of companies doctrine", "Indian doctrine (Cox and Kings v SAP, 2023): a non-signatory group company can be bound by an arbitration agreement if conduct shows a common intention to bind it."],
  ["Super-cap", "A separate, higher liability cap for specified risks, typically data protection, security and confidentiality breaches."],
  ["Rent abatement", "Suspension or reduction of rent while the premises cannot be used."],
  ["Non-disturbance (lender)", "Comfort from the landlord's mortgagee that the tenant's possession will be respected if the lender enforces its security."],
  ["Special rights (SEBI)", "Rights given to particular shareholders of a listed company (nomination, veto, information, ROFR, tag); they need periodic shareholder approval under LODR Reg. 31B."],
  ["Service-credit claim window", "The period within which a customer must claim an SLA credit; a missed window usually forfeits the credit."]
];

CR.ref.jur = {
  IN: { name: "India", points: [
    "Indian Contract Act 1872: s.27 (restraint of trade void; exception for sale of goodwill), s.28 (restraints on legal proceedings and time limits; arbitration and bank guarantee exceptions), s.55 (time of essence), s.73–74 (damages; LDs = reasonable compensation), s.124–125 (indemnity), s.126–147 (guarantee; s.133 variation discharges surety), s.32/56 (force majeure / frustration).",
    "Post-employment non-competes and non-solicits: void or high risk (Percept D'Mark 2006; Varun Tyagi v Daffodil, Delhi HC 2025). In-term restraints are generally fine, and a reasonable minimum-service bond was upheld in Vijaya Bank v Narnaware (SC, 14 May 2025).",
    "Arbitration: Arbitration and Conciliation Act 1996; CORE v ECI SPIC (8 Nov 2024) bars unilateral appointments by interested parties; seat vs venue (BGS SGS Soma 2019); Indian parties may choose a foreign seat (PASL Wind 2021); s.29A timelines; In re Interplay (13 Dec 2023): unstamped agreements not void, stamping curable. Cox and Kings v SAP (6 Dec 2023): group of companies doctrine for non-signatories. Gayatri Balasamy (30 Apr 2025): limited power to modify awards. The draft Amendment Bill 2024 had not been enacted as at Dec 2026.",
    "Courts: exclusive jurisdiction only among competent courts (ABC Laminart; Swastik Gases); Commercial Courts Act 2015 with mandatory pre-institution mediation (s.12A; Patil Automation 2022).",
    "Enforcement of foreign judgments: direct execution only from reciprocating territories (CPC s.44A: e.g. UK, Singapore, UAE, Hong Kong); otherwise a fresh suit (e.g. US judgments).",
    "Stamp duty (state Stamp Acts; inadmissible until stamped, s.35 Indian Stamp Act) and registration (Registration Act s.17, 49; Maharashtra L&L s.55). The draft Indian Stamp Bill 2023 and the draft Registration Bill 2025 had not been enacted as at Dec 2026.",
    "Evidence: Bharatiya Sakshya Adhiniyam 2023 from 1 Jul 2024; electronic records are proved under s.63 (formerly Evidence Act s.65B) with a certificate that includes the hash value.",
    "Data: DPDP Act 2023 plus DPDP Rules 2025 (notified Nov 2025; phased, most obligations from about May 2027; 72-hour detailed breach report); CERT-In 6-hour incident reporting; RBI payment-data localisation.",
    "Tax: Income-tax Act 2025 in force from 1 Apr 2026 (TDS mainly in ss.392–393; update 1961 Act references in precedents); the MSE late-payment disallowance moves from s.43B(h) to s.37(2)(g); GST input-credit protections.",
    "Payments to MSEs: MSMED Act s.15–16 (45 days maximum; compound interest at 3× bank rate).",
    "Labour Codes in force 21 Nov 2025 (wages definition, fixed-term gratuity after 1 year, contract labour duties); final central rules reportedly notified in 2026, and state rules vary (verify).",
    "Liquidated damages: s.74 allows reasonable compensation up to the stated sum. Recent Supreme Court decisions diverge on proof of loss (Thyssen Krupp, Feb 2025; Saisudhir Energy, 2026), so record the pre-estimate.",
    "Listed companies: SEBI LODR Reg. 31B (shareholder special rights need a special resolution every 5 years) and Reg. 30A (disclosure of agreements affecting management or control).",
    "Bank and NBFC suppliers: RBI Managing Risks in Outsourcing Directions 2025 (28 Nov 2025) replace the 2023 IT-outsourcing Master Direction; check the Direction for the entity type.",
    "Corporate: Companies Act ss.179–180, 185–186, 188; SHA terms must be in the Articles to bind the company (V.B. Rangaraj 1992); FEMA pricing and reporting; Press Note 3 for land-border investors; CCI deal value threshold over ₹2,000 crore (since 10 Sep 2024).",
    "Electronic signatures: IT Act s.10A valid, except First Schedule documents (PoAs, trusts, wills, immovable property sale, negotiable instruments other than cheques)."
  ] },
  UK: { name: "England & Wales", points: [
    "Freedom of contract with UCTA 1977 controls: no exclusion of death or personal injury from negligence; reasonableness test for standard terms and negligence exclusions; Misrepresentation Act s.3.",
    "Penalties: Cavendish v Makdessi [2015] UKSC 67 (legitimate interest test).",
    "Exclusion clauses read by natural meaning (e.g. Soteria v IBM [2022]); caps per claim vs aggregate (Drax v Wipro [2023]); LDs and caps on termination (Triple Point v PTT [2021] UKSC 29).",
    "No general duty of good faith (but relational-contract and discretion-exercise doctrines exist).",
    "No-oral-modification clauses effective (Rock Advertising v MWB [2018] UKSC 24).",
    "Third-party rights: Contracts (Rights of Third Parties) Act 1999, so exclude or grant expressly.",
    "Arbitration Act 2025 (in force 1 Aug 2025): law of the seat governs the arbitration agreement absent express choice.",
    "Limitation: 6 years for contracts, 12 years for deeds.",
    "Insolvency: ipso facto restrictions (Insolvency Act s.233B).",
    "Restrictive covenants: enforceable if reasonable and protecting legitimate interests. The Department for Business and Trade consulted (Nov 2025–Feb 2026) on capping or banning employment non-competes; no legislation yet (verify).",
    "Employment Rights Act 2025 (Royal Assent 18 Dec 2025): phased reforms; the harassment and discrimination NDA rule (new ERA 1996 s.202A) is expected in 2027 (verify). Already in force: Victims and Prisoners Act 2024 s.17 (from 1 Oct 2025) on NDAs and victims of crime.",
    "Data (Use and Access) Act 2025: UK GDPR and PECR amendments commenced in stages from Aug 2025 (check the ICO for anything still pending).",
    "Late payment: the Commercial Payments Bill (introduced May 2026) would cap payment terms at 60 days and make statutory interest non-excludable. Not yet law (verify).",
    "Failure-to-prevent offences: Bribery Act s.7; ECCTA 2023 failure to prevent fraud (from 1 Sep 2025)."
  ] },
  US: { name: "United States", points: [
    "Contract law is state law: New York and Delaware are the most common commercial choices; California has strong employee protections.",
    "UCC Article 2 for goods (warranty disclaimers must be conspicuous; §2-316), Article 9 for secured transactions and receivables (§9-406 overrides anti-assignment).",
    "Gross negligence and wilful misconduct often cannot be exculpated (e.g. NY Kalisch-Jarcho).",
    "Lost profits may be direct damages (NY Biotronik 2014), so define exclusions precisely.",
    "Non-competes: state law governs; California voids most (B&P §16600, §16600.5); Florida's CHOICE Act (from 1 Jul 2025) strengthens enforcement for high earners; the FTC rule was vacated and the FTC abandoned its appeals in Sep 2025.",
    "Delaware corporate: DGCL §122(18) (from 1 Aug 2024) validates stockholder governance agreements after Moelis; SB 21 (25 Mar 2025) added §144 safe harbours for controller transactions and narrowed §220 demands.",
    "CCPA regulations effective 1 Jan 2026: automated decision-making rules (by 1 Jan 2027), risk assessments, and cybersecurity audits (first certifications from Apr 2028).",
    "NLRB McLaren Macomb (2023) remains Board law on severance confidentiality and non-disparagement for non-supervisory employees; the General Counsel's guidance was rescinded in Feb 2025 (verify current status).",
    "Whistleblowing: SEC Rule 21F-17; DTSA immunity notice; Speak Out Act 2022.",
    "Jury waivers are common and must be conspicuous; specify the venue and consent to jurisdiction.",
    "Privacy: sectoral and state laws (CCPA/CPRA service-provider terms; HIPAA BAAs; GLBA).",
    "Bankruptcy Code §365(e): ipso facto clauses generally unenforceable.",
    "Delaware M&A: pro-sandbagging default (Arwood 2022); MAE bar is high (Akorn 2018); “don't ask, don't waive” standstills scrutinised."
  ] },
  EU: { name: "European Union", points: [
    "GDPR: Art. 28 processor terms; Chapter V transfers (SCCs 2021/914); Art. 33 breach notification (72 hours to the authority).",
    "Data Act (Reg. 2023/2854): applicable from 12 Sep 2025; Art. 13 unfair B2B data-related terms (contracts after 12 Sep 2025; certain older long-term contracts from 12 Sep 2027); cloud switching rights, with switching charges abolished from 12 Jan 2027.",
    "DORA (from 17 Jan 2025): Art. 30 mandatory ICT contract terms for financial entities; subcontracting RTS (Reg. 2025/532) in force 22 Jul 2025.",
    "EDPB Opinion 22/2024: controllers must be able to identify and verify sub-processors down the whole chain.",
    "CSDDD as amended by Omnibus I (2026): companies with more than 5,000 employees and €1.5bn turnover; applies from 26 Jul 2029.",
    "AI Act (Reg. 2024/1689): prohibited practices from Feb 2025, general-purpose AI from Aug 2025, Art. 50 transparency from Aug 2026; the 2026 Digital Omnibus deferred high-risk obligations to 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I products) (verify).",
    "Competition: Art. 101 TFEU; VBER 2022/720 (until 31 May 2034).",
    "Commercial Agents Directive 86/653: mandatory indemnity or compensation for agents.",
    "Late Payment Directive 2011/7: B2B terms over 60 days only if expressly agreed and not grossly unfair.",
    "Product Liability Directive (EU) 2024/2853 applies to products placed on the market after 9 Dec 2026; it covers software, and liability to injured persons cannot be excluded by contract.",
    "Software Directive Art. 6: decompilation for interoperability cannot be excluded."
  ] },
  SG: { name: "Singapore", points: [
    "Popular neutral seat for Asia-related arbitration; SIAC Rules 2025 effective 1 Jan 2025.",
    "Penalties: traditional Dunlop test retained (Denka Advantech v Seraya Energy [2020] SGCA 119).",
    "Restraint of trade: enforceable if reasonable and protecting a legitimate interest; tripartite guidelines on restraint-of-trade clauses were expected in the second half of 2026 (publication not confirmed as at Dec 2026; check MOM).",
    "PDPA: breach notification to the PDPC within 3 calendar days of assessing a breach as notifiable.",
    "Judgments: India treats Singapore as a reciprocating territory (CPC s.44A)."
  ] }
};

CR.ref.vague = ["promptly", "immediately", "forthwith", "without delay", "without undue delay", "as soon as practicable", "as soon as reasonably practicable", "as soon as possible", "within a reasonable time", "reasonable time", "in a timely manner", "from time to time", "at any time", "in perpetuity", "perpetual", "perpetually", "indefinitely", "until terminated", "survive"];

CR.ref.disclaimer = "General checklist for training and structured review. It is not legal advice and not a substitute for the client's instructions, the firm's precedents, or a specialist's judgment. Legal positions (especially recent developments and anything marked “verify”) must be checked against primary sources before advising. Market ranges are indicative only. Content reviewed in December 2026, with a structured web research sweep on 10 December 2026 (see Library › Sources & research log).";
