# Build me a personal investing learning hub and a 2027 investment plan

## What I want

I am a resident Indian investor with a 30 year horizon. I invest in mutual funds through Zerodha Coin, using Direct plans and the Growth option only. I also hold some Indian shares directly and a small amount of Bitcoin. My emergency fund is in bank fixed deposits.

I want one interactive artifact that does two jobs.

1. **Teach me investing completely.** Go from the very basics to advanced ideas. Cover every term an Indian retail investor is likely to meet in fund factsheets, company annual reports, the Coin app, broker apps, news, tax forms and statements. Examples include the profit and loss statement (P&L), the price to earnings ratio (P/E), net asset value (NAV), expense ratio, compound annual growth rate (CAGR), yield to maturity, tracking error and drawdown.
2. **Give me a clear, evidence based plan for 2027 (January to December 2027).** This means a set of investment theses, a target allocation and step by step methods I can actually follow. Build it around the way I invest today.

It must be something I browse and use, not a long document. It should be interactive, visual and calm to read. I want to learn the whole subject from this one place without feeling overloaded.

Today's date is the date you run this prompt. Use it as the "as of" date for everything you verify.

---

## Part 1. What you already know about me

Start by reading my earlier analysis. It is in my repository `Sub-afk/Subbu-Claude`, on branch `ccr-9c4fad6f-tk75gq`, in the folder `mf-analysis-oct-2026/`. Read these:

- `REPORT.md`
- the CSV files in `data/`
- the raw data in `data/raw/`, including the NSE Indices total return index histories for Nifty 50, Nifty 500, Nifty Next 50, Nifty Midcap 150, Nifty Smallcap 250, Nifty LargeMidcap 250 and Nifty IT

Treat every figure there as true only as of the date it carries.

### My nine mutual funds (values as of October 2026)

| Fund | Invested | Value |
|---|---|---|
| Parag Parikh Flexi Cap Fund | ₹27,740 | ₹27,450 |
| ICICI Prudential Nifty Next 50 Index Fund | ₹15,320 | ₹14,920 |
| HDFC Mid Cap Fund (₹500 monthly SIP running) | ₹9,250 | ₹9,070 |
| Axis Large & Mid Cap Fund | ₹6,000 | ₹6,230 |
| ICICI Prudential Nifty IT Index Fund | ₹3,800 | ₹3,850 |
| JioBlackRock Nifty Smallcap 250 Index Fund | ₹2,500 | ₹2,440 |
| JioBlackRock Flexi Cap Fund | ₹1,500 | ₹1,420 |
| JioBlackRock Nifty Next 50 Index Fund | ₹1,000 | ₹999 |
| Motilal Oswal Nifty 500 Index Fund | ₹1,000 | ₹952 |
| **Total** | **₹68,110** | **₹67,331** |

### My October 2026 decision

- **Lump sum of ₹10,000:**
  - ₹4,000 to Motilal Oswal Nifty 500 Index Fund
  - ₹2,500 to HDFC Mid Cap Fund
  - ₹2,000 to Parag Parikh Flexi Cap Fund
  - ₹1,500 to JioBlackRock Nifty Smallcap 250 Index Fund
- **Monthly Systematic Investment Plan (SIP) of ₹10,000** in the same split. HDFC's ₹2,500 includes the ₹500 SIP already running.
- **Paused, with nothing sold:** both Nifty Next 50 funds, ICICI Prudential Nifty IT Index Fund, Axis Large & Mid Cap Fund and JioBlackRock Flexi Cap Fund.

### Key findings from that analysis (fund holdings as of 30 September 2026)

- Parag Parikh Flexi Cap was 40.77% of my mutual fund portfolio.
- The two Nifty Next 50 funds track the same index.
- Looking through each fund to the shares inside, my portfolio was:
  - 58.72% large companies
  - 15.14% mid sized companies
  - 8.28% small companies
  - 5.47% overseas shares
  - the rest in property and infrastructure trusts, cash, debt and holdings that could not be classified
- My look-through information technology exposure was 11.79%, against 6.02% for the Nifty 500 index.
- My value weighted total expense ratio was 0.62% a year.
- I held nine funds for about ₹67,000, and several of them do overlapping jobs.

### What the old rules were

In October I limited the analysis to funds I already held. For this exercise you may recommend new instruments, including funds, ETFs, gold, fixed income and international investments. For each new one, show why it is better than using what I already hold.

---

## Part 2. My details

Fill in what you can before sending this prompt. Leave the rest blank.

- Age: [ ]
- City: [ ]
- Work, and how stable the income is (salaried, self employed, business): [ ]
- Monthly take home income: [ ]
- Monthly household expenses, essential and total: [ ]
- Dependants: [ ]
- Emergency fund today (amount, and which bank fixed deposits): [ ]
- Health insurance (cover amount, and whether it is my own or my employer's): [ ]
- Term life insurance (cover amount): [ ]
- Loans and EMIs (type, amount outstanding, interest rate): [ ]
- Employees' Provident Fund (EPF), Public Provident Fund (PPF) and National Pension System (NPS) balances and monthly contributions: [ ]
- Direct shares (company, value, and which broker or app holds them): [ ]
- Bitcoin (value, and where it is held): [ ]
- Gold I already own (physical, digital, ETF): [ ]
- Did I carry out the October 2026 plan? (lump sum, SIP split, pauses): [ ]
- Current value of each fund, or "use the October values": [ ]
- Purchase dates of my fund units (from Coin or my Consolidated Account Statement). These are needed for exit load and tax if anything is sold: [ ]
- How much I can invest each month in 2027, and how much I expect it to grow each year: [ ]
- Goals, with target dates and amounts (for example a home down payment, marriage, children's education, retirement): [ ]
- Income tax regime (old or new) and my highest tax slab: [ ]
- If my portfolio fell 30% in a year, I would: buy more / hold / sell some / sell everything: [ ]
- Things I already know I do not want (for example no crypto, no direct shares): [ ]

**Rule for blanks.** If a detail is blank, do not guess it. Add an input box to the artifact where I can enter it, show how the advice changes with it, and list it under "What I still need to tell you".

Keep my personal numbers private. The artifact must stay private to me. Use the numbers in this prompt to write the theses. Also let me edit them inside the artifact so the calculators update. Save what I type only in my own browser.

---

## Part 3. The course: what it must teach

### 3.1 Learning levels

Organise the course into short lessons in four levels plus a warning section. Each lesson should take 5 to 10 minutes.

- **Level 1, Money basics (assume no knowledge):**
  - what investing is
  - inflation and real returns
  - compounding and the Rule of 72
  - risk and return
  - diversification
  - time horizon
  - asset classes
  - SIP versus lump sum
  - goal based investing
  - the order of operations: emergency fund, insurance, paying off expensive debt, then investing
- **Level 2, How markets and funds work:**
  - stock exchanges, shares and indices
  - how a mutual fund works from end to end, meaning how my rupees become units and units become shares
  - fund categories, index funds versus active funds, ETFs
  - costs and loads
  - how to read a fund factsheet
  - the basics of how investments are taxed
  - how to use Coin and a broker app safely
- **Level 3, Reading businesses and valuations:**
  - the three financial statements
  - ratios and valuation methods
  - how to read an annual report and quarterly results
  - red flags in companies and in fund marketing
- **Level 4, Building and running a portfolio:**
  - asset allocation
  - look-through exposure and overlap
  - rebalancing
  - international investing, gold and fixed income
  - tax planning
  - behaviour
  - reviews, and when to sell
- **Advanced, and things to handle with care:**
  - derivatives and leverage
  - initial public offering (IPO) frenzies
  - Portfolio Management Services (PMS), Alternative Investment Funds (AIFs) and Specialised Investment Funds (SIFs)
  - crypto
  - tips, finfluencers and scams

### 3.2 Glossary coverage

Build a searchable glossary of at least 300 entries.

- The 150 most useful entries get a full card, using the format in 3.3.
- Every other entry gets at least a definition, an example and its related terms.

It must cover at least the terms below. Add any important term I have missed.

**1. Money and investing foundations**

| Group | Terms |
|---|---|
| Inflation and returns | inflation, real versus nominal return, purchasing power |
| Compounding and value | compounding, time value of money, present value, future value, opportunity cost, Rule of 72 |
| Risk and premium | risk, return, risk premium, equity risk premium, volatility, standard deviation |
| Spreading risk | liquidity, diversification, correlation, asset class, asset allocation, rebalancing |
| Investing styles | rupee cost averaging, lump sum, step up SIP, time horizon, risk tolerance versus risk capacity |
| Personal finance | emergency fund, net worth, savings rate |
| Measuring returns | absolute return, annualised return, CAGR, internal rate of return (IRR), extended internal rate of return (XIRR), time weighted versus money weighted return |
| Losses and recovery | drawdown, maximum drawdown, recovery time, sequence of returns risk |

**2. Markets and how they work**

| Group | Terms |
|---|---|
| Institutions | Securities and Exchange Board of India (SEBI), Reserve Bank of India (RBI), National Stock Exchange (NSE), BSE, NSDL and CDSL (the two depositories) |
| Accounts | demat account, trading account, broker, depository participant charges |
| Codes and settlement | International Securities Identification Number (ISIN), settlement cycle |
| Orders | market order, limit order, stop loss order, good till triggered order |
| Prices and trading | bid, ask, spread, volume, circuit limits |
| Size | market capitalisation (full and free float) |
| Indices | index, Nifty 50, Sensex, Nifty Next 50, Nifty Midcap 150, Nifty Smallcap 250, Nifty 500, sectoral and thematic indices, total return index (TRI) versus price return index |
| Raising money | IPO, offer for sale, follow on public offer, qualified institutions placement, listing gains, grey market premium |
| Market moods | bull and bear markets, correction, crash |
| Who owns shares | foreign portfolio investors (FPIs), domestic institutional investors (DIIs), promoter holding, pledged shares |
| Corporate actions | dividend, bonus, split, buyback, rights issue, merger, demerger, record date, ex-date |

**3. Company financial statements**

| Group | Terms |
|---|---|
| Profit and loss statement | revenue, cost of goods sold, gross profit, earnings before interest, taxes, depreciation and amortisation (EBITDA), earnings before interest and taxes (EBIT), depreciation, interest cost, other income, exceptional items, profit before tax (PBT), profit after tax (PAT), earnings per share (EPS) |
| Balance sheet | assets, liabilities, shareholders' equity or net worth, reserves, borrowings, working capital, inventory, receivables, payables, goodwill, contingent liabilities |
| Cash flow statement | cash flow from operations, cash flow from investing, cash flow from financing, capital expenditure, free cash flow |
| Reporting | standalone versus consolidated results, annual report, quarterly results, notes to accounts, auditor's report, related party transactions, segment reporting |

**4. Ratios and valuation**

| Group | Terms |
|---|---|
| Price multiples | P/E (trailing and forward), price/earnings to growth (PEG), price to book (P/B), price to sales, enterprise value (EV), EV to EBITDA |
| Yields | dividend yield, dividend payout ratio, earnings yield |
| Returns on capital | return on equity (ROE), return on capital employed (ROCE), return on assets (ROA), return on invested capital (ROIC) |
| Margins | operating margin, net margin |
| Debt and liquidity | debt to equity, interest coverage, current ratio, quick ratio |
| Efficiency | asset turnover, inventory days, receivable days, cash conversion cycle |
| Valuation methods | book value, intrinsic value, discounted cash flow (DCF), discount rate, terminal value, margin of safety, economic moat |
| Styles and market level | growth, value, quality, momentum, mean reversion, index level P/E, market capitalisation to gross domestic product (GDP) ratio |

**5. Mutual funds**

| Group | Terms |
|---|---|
| Who runs a fund | asset management company (AMC), sponsor, trustee, registrar and transfer agent, Association of Mutual Funds in India (AMFI) |
| Fund basics | NAV, units, assets under management (AUM), new fund offer (NFO) |
| Fund structures | open ended, closed ended and interval funds |
| Plans and options | Direct versus Regular plan, Growth versus Income Distribution cum Capital Withdrawal (IDCW) |
| Costs and loads | total expense ratio (TER), base expense ratio as now reported by fund houses and AMFI, exit load, stamp duty, Securities Transaction Tax (STT) |
| Tax saver funds | lock-in, Equity Linked Savings Scheme (ELSS) |
| Transactions | SIP, Systematic Transfer Plan (STP), Systematic Withdrawal Plan (SWP), switch, cut-off time and NAV applicability |
| Account admin | folio, Consolidated Account Statement (CAS), Know Your Customer (KYC), nomination |
| Documents | Scheme Information Document (SID), Key Information Memorandum (KIM), Statement of Additional Information, factsheet, benchmark |
| Risk labels | riskometer, potential risk class matrix |
| Equity categories | large cap, mid cap, small cap, large and mid cap, multi cap, flexi cap, focused, value, contra, dividend yield, sectoral, thematic, ELSS |
| Debt categories | overnight, liquid, ultra short duration, low duration, money market, short duration, medium duration, long duration, dynamic bond, corporate bond, banking and public sector undertaking, gilt, credit risk, floater |
| Hybrid categories | conservative hybrid, balanced advantage, aggressive hybrid, multi asset allocation, arbitrage, equity savings |
| Other categories | retirement and children's solution oriented funds, index funds, ETFs, fund of funds |
| Fund styles | active versus passive, smart beta and factor funds |
| Size classification | AMFI's half yearly market capitalisation list |
| Performance measures | portfolio turnover, tracking error, tracking difference, trailing, rolling, calendar year and point to point returns |
| Risk adjusted ratios | alpha, beta, Sharpe ratio, Sortino ratio, Treynor ratio, information ratio, R-squared, upside and downside capture |
| Fund behaviour | portfolio overlap, fund manager tenure, style drift, closet indexing |
| Special mechanisms | side pocketing (segregated portfolio), swing pricing |
| Other products | PMS, AIF, SIF |

**6. Fixed income and savings schemes**

| Group | Terms |
|---|---|
| Bank deposits | fixed deposit (cumulative and non-cumulative), recurring deposit, sweep-in deposit, small finance bank deposits, corporate deposits |
| Deposit insurance | Deposit Insurance and Credit Guarantee Corporation (DICGC) |
| Retirement and savings schemes | PPF, EPF, Voluntary Provident Fund (VPF), NPS (Tier I and Tier II, active and auto choice, annuity), Sukanya Samriddhi Yojana (SSY), Senior Citizens' Savings Scheme (SCSS), National Savings Certificate (NSC), Kisan Vikas Patra (KVP), Post Office Monthly Income Scheme |
| Government securities | RBI Floating Rate Savings Bonds, government securities (G-secs), state development loans, treasury bills, RBI Retail Direct |
| Corporate debt | corporate bonds, non-convertible debentures (NCDs), credit rating |
| Bond maths | coupon, face value, yield to maturity (YTM), yield curve, Macaulay duration, modified duration, accrual versus duration strategies |
| Risks | interest rate risk, credit risk, default, reinvestment risk |
| Policy rates and tools | repo rate, standing deposit facility, cash reserve ratio, statutory liquidity ratio, Monetary Policy Committee |
| Inflation measures | Consumer Price Index (CPI), Wholesale Price Index (WPI), real interest rate |
| Short term money market | TREPS |
| Fund types | target maturity funds, Bharat Bond ETF |

**7. Gold, silver and commodities**

| Group | Terms |
|---|---|
| Gold investments | gold ETF, gold fund of funds, Sovereign Gold Bonds (SGBs), digital gold |
| Physical gold | making charges, Goods and Services Tax (GST) on gold, purity, hallmarking and the Hallmark Unique Identification (HUID) number |
| Silver | silver ETF |
| Price drivers | US dollar, real interest rates, central bank buying, the rupee |
| Commodity markets | Multi Commodity Exchange (MCX), commodity futures |

**8. Exchange traded funds (ETFs)**

| Group | Terms |
|---|---|
| Pricing | indicative NAV (iNAV), premium and discount to NAV, bid ask spread |
| Market plumbing | market makers, authorised participants, creation and redemption units |
| Quality checks | liquidity, tracking error |
| Comparison | ETF versus index fund, buying ETFs through a demat account |

**9. International investing**

| Group | Terms |
|---|---|
| Rules on sending money abroad | Liberalised Remittance Scheme (LRS), Tax Collected at Source (TCS) on foreign remittances, the industry wide and per fund house limits on overseas investment by Indian mutual funds |
| Fund routes | international fund of funds, India listed international ETFs, US listed ETFs, Ireland domiciled UCITS ETFs, GIFT City (International Financial Services Centre) funds and brokers |
| Foreign tax | dividend withholding tax, Double Taxation Avoidance Agreement (DTAA), foreign tax credit and Form 67, US estate tax for non-resident aliens |
| Disclosure | Schedule FA in the income tax return, Black Money Act disclosure rules |
| Currency | currency risk, rupee depreciation, hedged versus unhedged |
| Global indices | MSCI World, MSCI ACWI, MSCI Emerging Markets, S&P 500, Nasdaq 100, Nikkei 225, TOPIX, KOSPI, Taiwan's TAIEX, Hang Seng |
| Other | home bias, American and global depositary receipts |

**10. Tax in India** (verify every rule as described in Part 8)

| Group | Terms |
|---|---|
| Capital gains | capital gains, short term capital gains (STCG), long term capital gains (LTCG), holding periods, the yearly LTCG exemption |
| Fund classification for tax | equity oriented fund, specified mutual fund and the tax treatment of debt funds |
| Older rules | indexation and whether it still applies, grandfathering |
| Losses and harvesting | set off and carry forward of losses, tax loss harvesting, tax gain harvesting |
| Income | dividend taxation, Tax Deducted at Source (TDS) |
| Regimes and deductions | old versus new tax regime, the main deductions, and their section numbers under whichever Income-tax Act applies today |
| Paying and filing | advance tax, Annual Information Statement (AIS), income tax return (ITR) forms |
| Crypto | tax on virtual digital assets (VDAs) |

**11. Risk, behaviour and protection**

| Group | Terms |
|---|---|
| Biases | loss aversion, recency bias, herd behaviour, fear of missing out (FOMO), anchoring, overconfidence, confirmation bias, survivorship bias, hindsight bias, mental accounting, disposition effect, sunk cost fallacy, home bias |
| Behaviours | market timing versus time in the market, panic selling, overtrading, portfolio sprawl, NFO and sector chasing |
| Activities | investing versus trading versus speculating |
| Leverage | margin trading facility |
| Derivatives | futures, options, call, put, strike price, premium, expiry, lot size, open interest, implied volatility, the option Greeks |
| Loss evidence | SEBI's own studies on losses by individual futures and options traders, cited with figures and dates |
| Scams | pump and dump, tip groups, "guaranteed return" schemes, unregistered advisers and finfluencers |
| Registered professionals | SEBI registered investment adviser (RIA), research analyst (RA), mutual fund distributor (MFD) |
| Complaints | the SCORES complaint portal |
| Estate | nomination, wills |

**12. Portfolio construction**

| Group | Terms |
|---|---|
| Allocation | core and satellite, strategic versus tactical allocation, glide path, goal buckets, the bucket strategy |
| Rebalancing | calendar based and threshold based rebalancing, rebalancing bands |
| Exposure and concentration | look-through exposure, overlap, concentration, position sizing, the ideal number of funds |
| Planning | Investment Policy Statement (IPS), a personal benchmark, review cadence, asset location |
| Withdrawal | safe withdrawal rate, financial independence and early retirement (FIRE) |

**13. Crypto**

| Group | Terms |
|---|---|
| Basics | Bitcoin, blockchain, wallet, exchange, custody, private keys |
| Risks | volatility, counterparty risk |
| Rules | regulatory and tax status in India |

**14. Real estate**

| Group | Terms |
|---|---|
| Listed trusts | Real Estate Investment Trusts (REITs), Infrastructure Investment Trusts (InvITs), distribution yield |
| Property maths | rental yield, capitalisation rate |
| Comparison | physical property compared with listed trusts |

**15. Insurance**

| Group | Terms |
|---|---|
| Life cover | term insurance, sum assured, claim settlement ratio |
| Health cover | health insurance, super top-up |
| Products that mix insurance and investing | Unit Linked Insurance Plans (ULIPs), endowment and money back plans, and why mixing insurance with investing is usually costly |

**16. The economy**

| Group | Terms |
|---|---|
| Growth and activity | GDP, Purchasing Managers' Index (PMI), Index of Industrial Production (IIP), corporate earnings growth |
| Prices and rates | inflation, interest rate cycles |
| Government and trade | fiscal deficit, current account deficit, the rupee exchange rate |
| Money flows | foreign investment flows, monthly SIP flows from AMFI data |

### 3.3 Format of each full glossary card and lesson

Each full card has these parts:

1. **Term:** with its abbreviation spelled out.
2. **One line definition.**
3. **Plain English explanation:** three to five short sentences.
4. **Formula:** if it has one, with a worked example in rupees. Use my own numbers where possible.
5. **Why it matters to me:** tied to my portfolio or plan.
6. **Where I will see it:** for example a factsheet, the Coin app, an annual report, my tax return.
7. **A common mistake or myth.**
8. **Related terms:** linked.
9. **Level and category tags.**
10. **Source and date:** for any rule, rate or limit.

Each lesson has these parts:

1. **The one idea:** stated first.
2. **A visual:** a diagram, chart or interactive example.
3. **A worked example:** with my numbers.
4. **Three key takeaways.**
5. **A three question quiz:** with instant feedback that explains the right answer.

---

## Part 4. The 2027 theses

### 4.1 Questions every thesis set must answer

1. **Foundation first.**
   - How big should my emergency fund be, in months of expenses and in rupees?
   - Where should it sit? Compare savings accounts, fixed deposits, sweep-in deposits, and liquid, overnight, money market and arbitrage funds on safety, access, returns and tax.
   - Are my health and term insurance adequate?
   - Do I have expensive debt to clear before investing more?
2. **Overall allocation for 2027.**
   - What split across Indian equity, international equity, fixed income, gold and anything else suits a 30 year investor with my details?
   - Give ranges, not single points, with reasons.
3. **Mutual funds only, or more?** Should I stay only in mutual funds, or also use direct shares, ETFs or other instruments?
4. **Indian equity core.**
   - Re-test my October 2026 plan with current data. Keep it, change it, or simplify it?
   - If you change anything, name the exact fact that caused the change.
5. **Mid and small companies.** How much, and through which funds?
6. **International equity.**
   - Should I invest abroad? How much, and through which route?
   - Assess each of these separately: the United States, Japan, South Korea, Taiwan, China and Hong Kong, Europe, broad emerging markets and global developed markets. Add any other market you think deserves a look.
   - For each market, cover these points:
     - what drives its returns
     - current valuation, with a dated source
     - how concentrated the index is in a few companies
     - currency effects
     - how it has moved relative to Indian shares, where data allows
     - every practical route for a resident Indian, with costs, taxes, paperwork and whether it is accepting new money today
   - If a market has no practical, regulated route for me, say so plainly and suggest the closest alternative with its trade-offs.
7. **Gold and silver.**
   - Should I hold them, and how much?
   - Which route: gold ETF, gold fund of funds, Sovereign Gold Bonds (check whether new issues are still offered, and the exchange route), digital gold (check its regulatory status), physical gold, silver ETF or multi asset funds?
8. **Fixed income for a long horizon investor.**
   - What is its role for me: stability, money to rebalance with, and goals within five years?
   - How much, and which instruments: PPF, EPF or VPF, NPS, debt funds, target maturity funds, government securities through RBI Retail Direct, or fixed deposits?
9. **ETFs versus index funds.**
   - Do I need any ETFs? Name specific ones if yes.
   - Explain how to judge their liquidity and their premium or discount to NAV.
10. **Direct shares.** Should I continue? If yes, set rules for how much in total, how much per company, and how I will judge whether it is worth my time compared with an index fund.
11. **Bitcoin and crypto.** What is the maximum share of my portfolio, what are the rules for adding and trimming, and how is it taxed?
12. **Simplifying my nine funds.**
    - What is the right number of funds for me?
    - Which do I keep adding to, which do I pause, and which (if any) do I exit?
    - Follow the selling rule in Part 8.
13. **Tax plan.**
    - What should I do before 31 March 2027, the end of financial year 2026-27?
    - What should I do during financial year 2027-28? For example, harvesting long term gains within the yearly exemption if it still applies, and using losses.
14. **Behaviour rules.**
    - Exactly what I will do if markets fall 10%, 20% or 30%.
    - What I will do if they rise sharply.
    - How often I should look at my portfolio.

### 4.2 Format of each thesis

1. **The thesis:** one line.
2. **Why:** each point marked as either
   - **Fact:** with source and date, or
   - **Judgment:** with a confidence level of high, medium or low.
3. **What it means for me:** in rupees per month and as a share of my portfolio.
4. **How to do it:** step by step.
5. **What would change my mind:** specific triggers I can check.
6. **The worst realistic case:** taken from history, with dates.
7. **Alternatives considered:** and why each lost.
8. **Review date.**

### 4.3 The combined 2027 plan

1. **A target allocation with ranges and rebalancing bands.** Show it as an interactive chart and table.
2. **The monthly investment split for 2027** by fund or instrument, respecting minimum amounts on the platform I would use.
3. **A month by month calendar for 2027.** Include:
   - set-up steps in January
   - quarterly reviews
   - tax actions before 31 March
   - the start of the new financial year on 1 April
   - SIP step-up dates
   - rebalancing dates
4. **A one page Investment Policy Statement.** It should be pre-filled, editable and printable.
5. **"If I only do five things in January 2027":** a short list.

---

## Part 5. Methods and playbooks

Write each as a short step by step guide with a checklist.

1. **Choosing an index fund or ETF:** index choice, cost, tracking difference, tracking error, size, and ETF liquidity.
2. **Choosing an active fund:** rolling returns against the benchmark, downside capture, manager tenure, cost, and style consistency.
3. **Reading a fund factsheet:** an annotated, interactive example using one of my own funds.
4. **Reading a company's financial statements:** an annotated example of a real listed company from its latest annual report, with the source.
5. **Analysing a stock in a fixed amount of time:** include this only if I keep direct shares.
6. **Checking overlap and look-through exposure:** using my own data.
7. **Rebalancing:** new money first, then tax-aware switching.
8. **Running SIPs:** starting, stepping up, pausing and stopping SIPs on Coin, and how STP and SWP work.
9. **Investing abroad from India:** step by step for each route, including the disclosures needed in my tax return.
10. **Buying gold sensibly.**
11. **Harvesting gains and losses:** tax-free long term gains each year, if the exemption still applies, and booking losses.
12. **A 30 minute quarterly review and a yearly review.**
13. **A crash playbook and a euphoria playbook.**
14. **Spotting mis-selling and scams:** including how to check whether someone is SEBI registered.

---

## Part 6. Interactive tools inside the artifact

Every assumption must be editable and labelled as an assumption, never as a forecast. Where historical data exists, show the historical range with dates next to any assumption.

1. **Compounding and SIP calculator:** with step-up and an inflation adjusted view.
2. **Goal planner:** the future cost of a goal, and the monthly amount needed under my chosen return assumptions.
3. **Emergency fund calculator.**
4. **Asset allocation builder:** with rebalancing bands, showing look-through exposure.
5. **Expense ratio drag:** how much costs take over 10, 20 and 30 years, for example my 0.62% against cheaper options.
6. **History explorer:** built on the NSE Indices data in my repository. It shows rolling returns, best and worst periods, drawdowns and time to recover, plus a lump sum versus SIP comparison.
7. **Return converter:** absolute return, CAGR and XIRR, with the differences explained.
8. **Valuation explorer:** P/E, earnings yield and PEG.
9. **Currency effect calculator:** foreign market return plus the change in the rupee.
10. **Capital gains tax estimator:** using a sourced, dated rates table and marked "rules can change, verify before acting".
11. **Rebalancing calculator:** what to buy with new money to get back to target.
12. **Recovery maths:** the gain needed to recover from a given loss.
13. **Risk questionnaire:** gives a suggested allocation range, with its reasoning.
14. **Flashcards and quizzes:** built from the glossary.

---

## Part 7. Design and readability (protect my headspace)

1. **Sections:** Home, Learn, Glossary, My portfolio, 2027 plan, Methods, Tools, Sources.
2. **A "Start here" page with three paths:** a 15 minute essentials tour, the full course with reading times, and a reference mode.
3. **One idea per card.** Show at most about 100 words before a "go deeper" control.
4. **Tap or hover definitions:** every piece of jargon links to its glossary entry.
5. **Visual explainers.** At minimum, include these:
   - how money flows from me to a fund to companies
   - an interactive anatomy of a P&L, balance sheet and cash flow statement
   - a risk ladder of asset classes
   - a world map of markets
   - a timeline of my 2027 plan
6. **Clear labels:** Fact (with source), Judgment (with confidence), Verify (a rule that can change), Assumption and Example.
7. **Progress:** "learned" marks, quiz scores and "continue where I left off", saved only in my browser.
8. **Search:** one search across everything that handles abbreviations, symbols and spelling variants. For example "PE", "P/E" and "price to earnings" should all find the same entry.
9. **"Missing a term?" box:** it keeps a list so I can ask you to add those terms later.
10. **Layout:** works on a phone without sideways scrolling, has light and dark modes, keyboard navigation and readable contrast, and prints cleanly for the IPS and checklists.
11. **Indian formats:** rupees with Indian digit grouping (₹1,00,000), lakh and crore, and dates such as 10 December 2026.
12. **A calm look:** few colours, generous spacing, no clutter, no flashing.
13. **Self-contained:** the page must work without live data feeds. Every data point shows its date.

---

## Part 8. Accuracy rules

1. **Do not invent or estimate any figure.** If something cannot be verified, say so and mark it missing.
2. **Verify every rule, rate, limit and threshold** from primary sources as of today, recording the source link and the date. This includes:
   - tax rates, holding periods and exemptions
   - LRS and TCS rules
   - overseas investment limits for Indian mutual funds
   - deposit insurance cover
   - small savings interest rates
   - Sovereign Gold Bond status
   - crypto tax
   - foreign asset disclosure rules
   - fund minimums and exit loads
3. **Check key figures against two independent sources.** Where sources disagree, show both values with their dates.
4. **Primary sources include:**
   - SEBI, RBI, the Income Tax Department and the Central Board of Direct Taxes, and the official text of the Acts
   - AMFI, NSE, BSE and NSE Indices
   - fund house factsheets, SIDs and KIMs
   - the Pension Fund Regulatory and Development Authority (PFRDA), DICGC and the Department of Posts
   - for international rules: the US Internal Revenue Service and official index providers such as S&P Dow Jones Indices, MSCI, the Japan Exchange Group and the Korea Exchange
5. **Check which income tax law applies.** Check whether the Income-tax Act, 2025 now applies in place of the Income-tax Act, 1961. Use whichever section numbers apply today.
6. **Never present a forecast as certain.** Use scenarios with stated assumptions. Give historical facts with their dates.
7. **Separate verified facts from judgment everywhere,** and give a confidence level for every judgment.
8. **Respect website protections.** If a website blocks automated access, do not try to get around it. Use another official source or mark the item missing.
9. **Use scripts for every calculation,** not mental arithmetic, and keep the scripts.
10. **Say plainly when a product or market is not available to me,** or is not accepting new money.
11. **Selling rule.** Do not recommend selling anything unless the case is strong. If you do, first calculate the capital gains tax and exit load using my purchase dates. If the dates are missing, say the calculation is pending.
12. **Flag paid advice where it helps.** Point out where paying a SEBI registered investment adviser or a chartered accountant is worth it.

---

## Part 9. Writing style

1. Write plain English for a non-expert, in short sentences.
2. No em dashes. No semicolons in the visible text except at the end of a bullet point.
3. Expand every abbreviation in full the first time it appears on each page, with the abbreviation in brackets after it. Give it a tap-to-define link as well.
4. Use my own numbers in examples wherever possible.

---

## Part 10. How to work and what to deliver

1. Read the files listed in Part 1.
2. Research and verify. Save a facts table as a CSV with these columns:
   - fact
   - value
   - as of date
   - source link
   - second source
   - status: two sources agree, differ, single source, calculated or missing
3. Plan the structure, then build it.
4. Build an interactive web page and publish it as a private artifact. Use one self-contained page if it fits. If it does not, use linked pages inside the same artifact.
5. Save the source, data, scripts and tests in a new folder `investing-hub-2027/` in my repository. Commit and push to my working branch.
6. Run the checks in Part 11 and fix everything they find.
7. Reply in chat with:
   - the link
   - the five actions for January 2027
   - what you could not verify
   - which of my details are still missing

Do not stop midway to ask for approval. If a personal detail is missing, follow the rule for blanks in Part 2.

---

## Part 11. Checks before you send it to me

1. The glossary has at least 300 entries, and every category in 3.2 is covered.
2. Every entry has a definition and an example.
3. Every number has a date and a source, or is labelled as calculated or as an assumption.
4. Every calculator matches hand-worked examples. Record those examples in a test file in the folder.
5. Every quiz answer is correct.
6. Search finds both abbreviations and full names.
7. The page works on a phone screen without sideways scrolling, in light and dark modes, with keyboard navigation and with no errors in the browser console.
8. An automatic scan of the visible text finds no em dashes, and no semicolons except at the end of bullet points.
9. Every thesis has been re-read for any sentence that sounds like a promise about the future. Rewrite any you find.
10. Every tax and regulatory figure has been re-checked on the day you finish.
