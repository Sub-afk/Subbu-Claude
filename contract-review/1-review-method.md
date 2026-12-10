# 1. The Review Method (any contract)

The goal is not to "read the contract". The goal is to **produce a decision-ready list of issues** for the associate. Reading is just how you get there. If you read with that goal, and with a pen, you stay awake, because you are hunting for something.

---

## §1. Before you read: the 5-minute context check

Most of the criticism you received ("agreed to jurisdiction without checking", "agreed to termination without checking") comes from **not knowing the client's position before reading**. Without a playbook, your playbook is the associate, the precedent and the client's commercial goal. Get these first.

**Ask the associate, in one short message, before starting:**

> Hi [Name], before I start on the [Counterparty] NDA, a few quick questions:
> 1. We act for [Client] as the **[recipient / discloser]**. Is that right?
> 2. Is there a precedent I should compare against (earlier NDA with [Counterparty], or the client's or firm's standard)?
> 3. Does the client have preferred governing law or jurisdiction, or a standard term length?
> 4. Do you want a redline, an issues list, or both? Any deadline other than [date]?

If you can't reach them, **write down your assumptions at the top of your output** ("I have assumed we act for the Recipient and that Indian law/courts are preferred. Please confirm."). An assumption stated is a fact for the reviewer to correct. An assumption left unstated is an error.

**Find the precedent yourself as well.** Search the DMS for the counterparty name, the client name + "NDA"/"MSA", and the deal name. If you find one, your review becomes a **comparison**: "Clause 9 differs from our 2025 NDA with them, which had 2 years. This draft is perpetual." That is the strongest kind of comment.

**Know the deal in one sentence.** Write it at the top of your notes, for example:
> *Client (potential acquirer) receives info about Target from [Advisor LLC], which is running a sale process. Client must not go around the Advisor to the Target.*

Every clause gets read against that sentence. Ask: does this clause help or hurt *my client* in *this deal*?

---

## §2. How to read without zoning out: four passes

Reading a 10-page contract linearly, start to finish, is the worst way to do it. Your attention dies by page 4 and the most important clauses (term, liability, law) are usually near the end. Use timed passes instead.

### Pass 1: Skeleton (10 minutes)
Do not analyse yet. Just map the document. Fill in this box:

```
Parties (exact legal names + who is who):
Our client is:            Counterparty is:
Third parties referenced (target, affiliates, advisors, Representatives):
Purpose / Transaction (as defined):
Key definitions (list the capitalised terms that matter):
Term:                     Survival:
Termination:
Governing law:            Jurisdiction / arbitration seat:
Unusual clauses spotted (non-solicit, non-circumvention, indemnity, standstill, fees):
```

Read **definitions first**. In NDAs and MSAs, half the risk hides in definitions (for example, "Confidential Information" includes information disclosed orally *and* not marked, or "Representatives" includes *potential financing sources*).

### Pass 2: Obligations, sentence by sentence (the main pass)
For every sentence with **shall / must / will / agrees to / undertakes / shall not**, rewrite it in the margin in plain English using this grammar:

> **WHO** must **DO WHAT**, **BY WHEN**, **FOR HOW LONG**, **UNLESS** [exceptions], **IF NOT** → [consequence].

Example:
> "The Recipient shall, upon the written request of the Disclosing Party, promptly return or destroy all Evaluation Material…"
> → *Client must return/destroy everything on request, "promptly" (undefined), no carve-out for backups or legal retention.* ⚑ timeline ⚑ missing carve-out

If you can't write the one-liner, the clause is unclear. **That itself is a flag**, not a reason to skip it.

Practical concentration aids:
- Work on paper or a PDF with an annotation tool. Never "just read" on screen.
- Use **20–25 minute blocks** with a 3-minute break. Stand up between passes.
- Read the operative sentences of the obligation clauses **aloud, quietly**. You can't skim when reading aloud.
- Use three highlight colours: **red** = obligation on our client, **green** = right/protection for our client, **yellow** = number/date/period (feeds the Timeline Table).

### Pass 3: Checklist pass
Run the [NDA checklist](2-nda-checklist.md) or [MSA checklist](3-msa-checklist.md). Its job is to catch what's **missing** (no carve-out for backups, no cap on liability, no end date), which pure reading never catches.

### Pass 4: Cross-reference pass (10 minutes)
Contracts break at the joins. Check:
- Every cross-reference points to the right clause ("subject to Clause 7" when Clause 7 is now about something else).
- Every capitalised term is actually defined, and used consistently.
- **Survival clause vs term clause:** does the survival clause quietly make obligations perpetual?
- **Termination vs survival:** what happens to confidentiality, non-solicit and payment after termination?
- **Liability cap vs indemnity vs confidentiality** (MSA): are the indemnities inside or outside the cap?

---

## §3. The Timeline Table (do this every time)

Every number, period, deadline and vague time word goes into one table. This is the direct fix for "timelines were not flagged", and reviewers love it because it is fast to scan.

| Clause | What | Period in draft | Issue | Proposed |
|---|---|---|---|---|
| 2.3 | Return/destroy on request | "promptly" | Undefined; no backup carve-out | 15 business days; retain per law/backup policy |
| 5.1 | Notice of compelled disclosure | "immediately" | Not always possible/legal | "promptly, to the extent legally permitted" |
| 8 | Confidentiality term | **None stated → perpetual** | Perpetual obligation on client | 2 years from date (trade secrets: while they remain so) |
| 9 | Non-solicit of target employees | 24 months | Above market for M&A NDA | 12 months; general-ad carve-out |
| 10 | Non-circumvention | No end date | Perpetual restraint | Co-terminous with NDA / 12–24 months |

Watch for these vague time words: *promptly, immediately, forthwith, without delay, as soon as practicable, reasonable time, at any time.* Each one is a candidate for a flag.

Also watch for **no period at all**. That is the most dangerous case, because it usually means "forever" (see NDA checklist §C).

---

## §4. Give every clause a status

Never leave a clause in an implicit "I read it and it seemed fine" state. Every material clause in your issues list gets exactly one of these:

| Status | Meaning | What you write |
|---|---|---|
| **CHANGED** | You've redlined it | What you changed + why (one line) |
| **ASSOCIATE TO DECIDE** | Judgment call, you've given a recommendation | Options + your recommendation |
| **CLIENT TO CONFIRM** | Commercial point only the client can answer | The exact question to send the client |
| **ACCEPTED: REASON** | Fine as drafted | *Why* it's fine: precedent, market, mutual, low risk |

"Accepted" **always needs a reason.** "Agreed" with no reason is what got criticised. Compare:
- ✗ "Jurisdiction: Delaware. Fine."
- ✓ "Jurisdiction: Delaware courts (cl. 14). **Not accepted yet.** Client is Indian and has no Delaware presence; our 2025 precedent used Mumbai courts. Recommend proposing Mumbai, or at minimum non-exclusive jurisdiction. **Associate to decide:** do we push back, or does the client accept the counterparty's law for an advisor-led process?"

---

## §5. Package the output

Send the associate **one cover note + issues list + redline**, in this order:

**Cover note (5–8 lines max)**
1. What it is: *"[Counterparty] unilateral M&A NDA, we act for Recipient."*
2. Overall view: *"Broadly market, but 4 points need decisions before it goes back."*
3. Top 3 issues in one line each (the ones that actually matter).
4. Assumptions you made.
5. What you need from them: *"Please confirm items 1–3; items 4–6 are for the client."*

**Issues list** (table, ranked by importance, not by clause order):

| # | Clause | Issue | Risk to client | Recommendation / redline | Status / Ask |
|---|---|---|---|---|---|

**Timeline Table** (§3).

**Redline** with short margin comments. Each margin comment should be one of the four statuses.

Rank by importance. The associate should be able to read **only your first three rows** and know what matters.

---

## §6. Self-check before you send

- [ ] Did I state which side we're on and any assumptions?
- [ ] Did I compare against a precedent (or say I couldn't find one)?
- [ ] Is every comment an **Issue → Risk → Ask**, not a summary?
- [ ] Does every "accepted" have a reason?
- [ ] Is there a Timeline Table, and does it include clauses with **no** period?
- [ ] Did I flag: governing law/jurisdiction, term/survival, termination, restrictive covenants, indemnity/liability?
- [ ] Are the issues ranked, with the top 3 in the cover note?
- [ ] Are the defined terms and cross-references checked?
