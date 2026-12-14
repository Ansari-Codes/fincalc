export interface ArticleItem {
  id: string
  slug: string
  path: string
  title: string
  seoTitle?: string // Short title for the <title> tag only; the H1 keeps `title`.
  metaDescription: string
  readTime: string
  lastReviewed: string
  category: string
  summary: string
  sections: {
    heading: string
    paragraphs: string[]
    formulaBox?: string
    exampleBox?: {
      title: string
      details: string[]
    }
    tableHtml?: string // Full <table> markup, rendered as its own block.
    chart?: string // 'break-even-hoodie' renders the engine-computed SVG chart.
  }[]
  faqs: { question: string; answer: string }[]
  relatedToolSlug: string
}

export const articles: ArticleItem[] = [
  {
    id: 'how-to-calculate-average-stock-cost',
    slug: 'how-to-calculate-average-stock-cost',
    path: '/learn/how-to-calculate-average-stock-cost/',
    title: 'How to Calculate Average Stock Cost: Weighted Average Formula & Tax Basis',
    seoTitle: 'How to Calculate Average Stock Price',
    metaDescription: 'Learn how to calculate your average stock price across multiple purchases, factor in broker fees, and understand tax cost basis differences.',
    readTime: '6 min read',
    lastReviewed: 'November 2026',
    category: 'Investing',
    summary: 'When you accumulate shares of a stock or ETF across different trading days, you pay different market prices. Here is how quantity-weighted averaging works, why simple price averages fail, and how tax lots function.',
    sections: [
      {
        heading: 'Why quantity-weighted averaging is necessary',
        paragraphs: [
          'If you buy 10 shares of a company at $50 and later buy 90 shares of the same company at $100, what is your average stock price?',
          'A simple arithmetic average of the two price tags ($50 + $100) / 2 suggests $75. However, this is mathematically incorrect because you bought nine times as many shares at the higher price. When you buy the same stock at different average prices over time, the simple average breaks down — your true weighted average, also called the stock average price, is $95.00, significantly closer to $100.',
          'To determine your accurate break-even point and track position performance, you must use a quantity-weighted average that weights each purchase price by the volume of shares acquired. You can calculate this instantly with our free <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</a>.'
        ]
      },
      {
        heading: 'What is the average stock price?',
        paragraphs: [
          'Your average stock price is the quantity-weighted cost of a single share across every purchase you have made of that stock: add up all the cash you spent, including broker fees, and divide by the total number of shares you own. It is the same figure as the weighted average cost per share — and the price the stock must reach for you to break even.',
          'In the worked example below, you spent $11,010.00 in total, including $10.00 of fees, for 200 shares — so the average stock price is $55.05 per share. To <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">calculate your average stock price</a> for your own trades, enter each lot\'s price and share count in the calculator and it does the weighting for you.'
        ]
      },
      {
        heading: 'The weighted average cost formula',
        paragraphs: [
          'The mathematical formula sums the total capital expended across all purchases (including any transaction commissions or regulatory fees you wish to attribute) and divides that total dollar sum by the aggregate number of shares owned.'
        ],
        formulaBox: 'Weighted Average Cost Per Share = (Sum of [Purchase Price × Number of Shares] + Total Fees) ÷ Total Shares Owned'
      },
      {
        heading: 'Hypothetical worked example',
        paragraphs: [
          'Let us walk through a practical scenario with two separate purchases and broker fees.'
        ],
        exampleBox: {
          title: 'Illustrative 2-Lot Purchase Example',
          details: [
            'Lot 1: 50 shares purchased at $40.00 each = $2,000.00 (plus $5.00 transaction fee).',
            'Lot 2: 150 shares purchased at $60.00 each = $9,000.00 (plus $5.00 transaction fee).',
            'Total cash spent before fees = $2,000 + $9,000 = $11,000.00.',
            'Total transaction fees = $10.00.',
            'Total cost basis = $11,010.00 across 200 total shares.',
            'Weighted Average Cost Per Share = $11,010 ÷ 200 = $55.05 per share.'
          ]
        }
      },
      {
        heading: 'How transaction fees affect your break-even',
        paragraphs: [
          'While many modern retail brokerages offer commission-free trading on major US equities, institutional investors, options traders, OTC stock buyers, and foreign market investors frequently incur per-order ticket charges, exchange fees, or currency conversions.',
          'Incorporating these fees into your average cost per share provides an honest evaluation of your net break-even price. In the example above, without fees your average was $55.00, but fees increased your actual required exit price to $55.05. Once you establish your true cost basis, calculate your eventual return on capital using our <a href="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">ROI Calculator</a>.'
        ]
      },
      {
        heading: 'Average cost vs. IRS tax cost basis rules',
        paragraphs: [
          'It is crucial to recognize that an internal weighted average cost calculation may not match your official tax reporting basis when you sell a portion of your position.',
          'In the United States, under <a href="https://www.irs.gov/publications/p550" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">IRS Publication 550 (Investment Income and Expenses)</a> and Treasury Regulation § 1.1012-1(c), the default accounting method for individual equities is First-In, First-Out (FIFO). Under FIFO, when you sell 50 shares from the example above, the IRS treats the earliest lot purchased at $40.00 as sold first, resulting in a different realized capital gain than if an average basis was applied.',
          'Average cost accounting is generally permitted by the IRS under Treas. Reg. § 1.1012-1(e) for mutual funds and dividend reinvestment plans (DRIPs), while individual equities require specific share identification (SpecID) or default to FIFO. Outside the US, statutory rules differ substantially: the UK HMRC mandates <a href="https://www.gov.uk/government/publications/shares-and-capital-gains-tax-hs284-self-assessment-helpsheet" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Section 104 holding pools (HMRC HS284)</a>, and the Canada Revenue Agency (CRA) mandates Adjusted Cost Base (ACB) pooling. Always verify tax lots with your brokerage tax statements (such as Form 1099-B in the US) and consult a qualified tax advisor.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does buying additional shares always lower my average cost?',
        answer: 'No. Buying additional shares lowers your weighted average cost only if the execution price is lower than your current average cost (averaging down). If you purchase new shares at a price higher than your existing average, your average cost per share will rise.'
      },
      {
        question: 'Why does a simple arithmetic average fail for stock purchases?',
        answer: 'A simple average adds the prices and divides by the number of orders, ignoring share count. If you buy 10 shares at $50 and 90 shares at $100, a simple average says $75, but your actual cost is $95 because 90% of your shares (90 of 100) were bought at $100 — that is $9,000 of your $9,500 total capital, or 94.7%.'
      },
      {
        question: 'How do broker commissions and exchange fees affect my true break-even price?',
        answer: 'Broker fees, ticket charges, and foreign exchange fees increase your total cash outlay. Including fees raises your net cost basis, showing you the exact gross selling price required to break even without losing money on trade execution.'
      },
      {
        question: 'Is average purchase price accepted by the IRS for individual stock tax reporting?',
        answer: 'Under US federal tax law (IRS Publication 550 and Treasury Reg. § 1.1012-1(c)), average cost is generally not permitted for individual corporate stocks. The IRS mandates First-In, First-Out (FIFO) unless you explicitly designate specific lots (Specific Identification) at the time of sale.'
      },
      {
        question: 'How does the IRS Wash Sale Rule (IRC § 1091) alter average cost basis?',
        answer: 'If you sell shares at a loss and repurchase substantially identical stock within 30 days before or after the sale, the loss is disallowed for tax deduction. Instead, the disallowed loss is added to the cost basis of the newly acquired shares, raising your average cost.'
      },
      {
        question: 'Can I use the weighted average cost formula for cryptocurrency or commodities?',
        answer: 'Yes. The mathematical principle of quantity-weighted average cost applies universally to any asset acquired in multiple tranches, including index ETFs, physical precious metals, and cryptocurrencies.'
      }
    ],
    relatedToolSlug: 'stock-average-calculator'
  },
  {
    id: 'how-to-calculate-roi',
    slug: 'how-to-calculate-roi',
    path: '/learn/how-to-calculate-roi/',
    title: 'How to Calculate Return on Investment (ROI): Formulas, Examples & Annualized Returns',
    seoTitle: 'How to Calculate ROI',
    metaDescription: 'Learn how to calculate ROI and annualised ROI, interpret positive and negative returns, and compare ROI with CAGR and IRR — with worked examples.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Investing',
    summary: 'Return on Investment (ROI) is the universal metric for evaluating financial efficiency. Learn the exact mathematical formulas for simple and annualized ROI, explore positive versus negative returns, and discover when to use ROI vs. CAGR vs. IRR.',
    sections: [
      {
        heading: 'Understanding Return on Investment (ROI)',
        paragraphs: [
          'Return on Investment (ROI) is a standardized profitability metric used to evaluate the efficiency of an investment or compare the relative returns of multiple distinct opportunities.',
          'Because ROI expresses net financial gain or loss as a percentage of total initial expenditure, it levels the playing field across different asset classes. An investor can directly compare a real estate renovation against an equity index fund or a marketing campaign using the exact same mathematical scale.',
          'You can quickly model any scenario using our free <a href="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">interactive ROI Calculator</a>.'
        ]
      },
      {
        heading: 'The standard ROI formula and percentage calculation',
        paragraphs: [
          'Calculating standard ROI requires two primary steps: determining your Net Profit (or Net Loss), and dividing that result by your Total Cost Basis before multiplying by 100 to yield a percentage.',
          'Total Cost Basis must include all cash outflows required to acquire, maintain, and sell the asset—including broker commissions, closing costs, legal fees, and renovations. Omitting auxiliary expenses artificially inflates your perceived ROI.'
        ],
        formulaBox: 'Net Profit = Final Value + Dividends / Cash Flow − Total Cost Basis\nROI (%) = (Net Profit ÷ Total Cost Basis) × 100'
      },
      {
        heading: 'Positive vs. negative ROI: The asymmetry of losses',
        paragraphs: [
          'A <strong class="text-[#0F172A]">Positive ROI</strong> indicates that the investment yielded capital above its cost basis. For instance, an ROI of +25% means that for every $1.00 of capital deployed, you recovered your original dollar plus an additional $0.25 in pure profit.',
          'A <strong class="text-[#0F172A]">Negative ROI</strong> represents a net economic loss, occurring whenever gross proceeds fall short of total capital expended. If you invest $10,000 and liquidate the position for $7,000, your net loss is -$3,000, resulting in an ROI of -30.0%.',
          'Crucially, investment mathematics is asymmetrical: a 50% loss requires a 100% subsequent gain simply to break even. If a $1,000 investment drops by 50% to $500, gaining 50% on that $500 only brings you to $750. You must generate a +100% return ($500 gain) to recover your original $1,000 principal.'
        ]
      },
      {
        heading: 'Hypothetical worked examples',
        paragraphs: [
          'Here are two practical real-world scenarios demonstrating how transaction costs, ongoing income, and holding duration determine true percentage returns:'
        ],
        exampleBox: {
          title: 'Practical Scenarios: Equities vs. Multi-Year Property Improvement',
          details: [
            'Example 1 (Equities with Trading Fees & Dividends): Buy 100 shares at $50.00 each ($5,000.00) plus $20.00 brokerage commissions = $5,020.00 total cost basis. Sold 100 shares at $68.00 each ($6,800.00) plus collected $150.00 in cash dividends = $6,950.00 gross value returned. Net Profit = $6,950.00 − $5,020.00 = $1,930.00. Simple ROI = ($1,930.00 ÷ $5,020.00) × 100 = +38.45%.',
            'Example 2 (Multi-Year Property Renovation): Invested $20,000.00 in rental unit upgrades. Over a 2-year holding period (t = 2), higher rent generated $6,000.00 in incremental cash flow ($250/mo × 24 mo) and increased resale value by $24,000.00. Gross Value Returned = $30,000.00 — that is the $6,000.00 of incremental cash flow plus the $24,000.00 increase in resale value, not the total sale price of the property (no purchase or sale price is assumed here). Net Profit = $30,000.00 − $20,000.00 = $10,000.00. Simple ROI = +50.00%. Annualized ROI = [(30,000 ÷ 20,000)^(1/2) − 1] × 100 = +22.47% per year.',
            'Key Difference: Simple ROI treats returns as instantaneous, whereas Annualized ROI measures the compound rate per year—crucial for comparing a 1-year stock trade against a 2-year real estate project.'
          ]
        }
      },
      {
        heading: 'The time trap: Simple ROI vs. Annualized ROI',
        paragraphs: [
          'A fundamental limitation of simple ROI is that it completely ignores the investment holding period. A 40% simple ROI sounds impressive, but its financial value depends entirely on how many years it took to achieve:',
          '• 40% achieved over 1 year = 40.0% annual growth (stellar performance).',
          '• 40% achieved over 5 years = 6.96% compound annual growth (modest performance).',
          '• 40% achieved over 15 years = 2.27% compound annual growth (trailing inflation).',
          'To account for the duration of an investment, use the Annualized ROI formula, which calculates the equivalent compound annual growth rate over t years:'
        ],
        formulaBox: 'Annualized ROI (%) = [ (Final Value ÷ Total Cost)^(1 / t) − 1 ] × 100\nWhere t = Number of years held'
      },
      {
        heading: 'Annualised ROI at a glance: The same 40% over different horizons',
        paragraphs: [
          'The table below applies the annualised formula to the same 40% total return over different holding periods, plus the property example from above. The total return never changes — only the yearly rate does:',
          'A 40% return over one year is a 40.00% annual rate. The same 40% stretched over 15 years is only 2.27% a year — below the long-run real return of US equities. That is why any ROI quoted without a holding period is incomplete.'
        ],
        tableHtml: '<table class="w-full text-sm text-left border border-[#E4E9F0] rounded-xl overflow-hidden"><thead><tr class="bg-[#F7F9FC] text-[#172033]"><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Total (simple) ROI</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Holding period</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Annualised ROI</th></tr></thead><tbody class="text-[#667085]"><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">40.00%</td><td class="px-4 py-2 border-b border-[#E4E9F0]">1 year</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">40.00% per year</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">40.00%</td><td class="px-4 py-2 border-b border-[#E4E9F0]">5 years</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">6.96% per year</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">40.00%</td><td class="px-4 py-2 border-b border-[#E4E9F0]">15 years</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">2.27% per year</td></tr><tr><td class="px-4 py-2">50.00% (property example)</td><td class="px-4 py-2">2 years</td><td class="px-4 py-2 text-right">22.47% per year</td></tr></tbody></table>'
      },
      {
        heading: 'ROI in Excel or Google Sheets',
        paragraphs: [
          'Put total cost in cell A1, final value in B1, cash flow received (dividends or rent) in C1, and holding years in D1. Simple ROI is =(B1+C1-A1)/A1, formatted as a percentage. Annualised ROI is =((B1+C1)/A1)^(1/D1)-1, formatted as a percentage. Leave D1 blank — and use only the first formula — when the holding period is unknown; the simple ROI is still valid on its own.'
        ]
      },
      {
        heading: 'ROI vs. CAGR vs. IRR: Choosing the right metric',
        paragraphs: [
          'Different financial scenarios demand distinct analytical tools. Here is how ROI compares with alternative performance metrics:',
          '1. <strong class="text-[#0F172A]">Simple ROI:</strong> Best for single-period transactions, marketing campaign spend, or quick holding period summaries where time is fixed or irrelevant.',
          '2. <strong class="text-[#0F172A]">CAGR (Compound Annual Growth Rate):</strong> The gold standard for measuring annual geometric growth of buy-and-hold investments (such as index funds or stocks) across multi-year horizons. Work it out with our <a href="/cagr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">CAGR calculator</a>, read <a href="/learn/how-to-calculate-cagr/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">how to calculate CAGR</a> step by step, or see how long-term compounding scales using our <a href="/compound-interest-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Compound Interest Calculator</a>.',
          '3. <strong class="text-[#0F172A]">IRR (Internal Rate of Return):</strong> The discount rate that equates the Net Present Value (NPV) of all future cash flows to zero. IRR is essential for complex investments involving irregular capital injections and staggered cash distributions, such as private equity or multi-tenant commercial real estate.',
          'For a business project, ROI answers whether the project paid off; <a href="/learn/how-to-calculate-break-even-point/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">break-even analysis</a> answers how much you must sell before it starts paying off. Run break-even first to test viability, then ROI to judge the return on the capital committed.'
        ],
        tableHtml: '<table class="w-full text-sm text-left border border-[#E4E9F0] rounded-xl overflow-hidden"><thead><tr class="bg-[#F7F9FC] text-[#172033]"><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Metric</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">What it measures</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Time-aware?</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Best for</th></tr></thead><tbody class="text-[#667085]"><tr><td class="px-4 py-2 border-b border-[#E4E9F0] font-semibold text-[#172033]">Simple ROI</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Total percentage gain or loss on the capital invested</td><td class="px-4 py-2 border-b border-[#E4E9F0]">No — one number for the whole holding period</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Single transactions, campaign spend, quick comparisons</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0] font-semibold text-[#172033]">CAGR</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Equivalent compound yearly growth rate</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Yes</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Buy-and-hold investments over several years</td></tr><tr><td class="px-4 py-2 font-semibold text-[#172033]">IRR</td><td class="px-4 py-2">Discount rate that makes the net present value of all cash flows zero</td><td class="px-4 py-2">Yes — and it handles irregular cash flows</td><td class="px-4 py-2">Projects with staged investments and payouts</td></tr></tbody></table>'
      },
      {
        heading: 'Hidden costs: Inflation, taxes, and opportunity cost',
        paragraphs: [
          'When evaluating your real economic return, simple nominal ROI can be deceptive. A +15% nominal gain during an economic period with 8% cumulative inflation represents a real purchasing-power expansion of only about 6.5% — exactly 6.48% by the Fisher equation, (1.15 ÷ 1.08) − 1.',
          'Furthermore, capital gains taxes reduce net take-home dollars upon asset liquidation — estimate that tax with our <a href="/capital-gains-tax-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">capital gains tax calculator</a> before treating a pre-tax ROI as money in hand. In corporate finance, businesses also compare ROI against their hurdle rate or the cost of capital to verify that a project produces a return superior to passive alternative investments.'
        ]
      },
      {
        heading: 'What counts as a good ROI?',
        paragraphs: [
          'A good ROI is always relative to risk, asset class, and holding period — and it must be annualised before it can be compared with anything else. For context, US broad equities returned a 10.02% compound annual growth rate, nominal, from 1928 to year-end 2025: $100 invested at the beginning of 1928 grew to $1,157,598.95 with dividends reinvested, according to the NYU Stern / Damodaran historical returns data cited in the FAQ below. The same record shows a 6.78% real (inflation-adjusted) CAGR.',
          'That yardstick cuts both ways. A 40% total return sounds impressive until you learn it took 15 years (2.27% a year — well below equities). And a 10% annualised return on a diversified equity index is a very different achievement from 10% on a single speculative trade that could just as easily have lost everything. Compare like with like: same horizon, same risk, annualised.'
        ]
      },
    ],
    faqs: [
      {
        question: 'What is a good ROI?',
        answer: 'A "good" ROI is relative to risk, asset class, and investment duration. For US broad equities, the 98-year historical record (1928–2025 compiled by <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">NYU Stern / Damodaran</a>) shows that $100 invested at the beginning of 1928 grew to $1,157,598.95 by year-end 2025 with dividends reinvested, documenting an S&P 500 compound annual growth rate (geometric CAGR) of 10.02% nominal, or 6.78% real after adjusting for CPI-U inflation (compared to an 11.85% nominal arithmetic average). In private asset classes lacking unified public indices—such as commercial real estate or venture capital—return targets vary widely by debt leverage, property sector, and fund vintage, serving as subjective underwriting hurdles to compensate for illiquidity and execution risk rather than established market averages.'
      },
      {
        question: 'Can ROI be greater than 100%?',
        answer: 'Yes. Any investment that generates net profit exceeding its original cost basis has an ROI greater than 100%. For example, investing $5,000 into inventory and realizing $15,000 in gross proceeds yields $10,000 in net profit, which equals an ROI of 200%.'
      },
      {
        question: 'Can ROI be negative?',
        answer: 'Yes. When an asset is sold for less than its total cost basis (or business expenses exceed total revenue), net profit is negative, resulting in a negative ROI representing a financial loss.'
      },
      {
        question: 'How do dividends or rental income affect ROI?',
        answer: 'All cash flow generated during the holding period (dividends, interest distributions, or rental income) must be added to final liquidation proceeds. This reflects your total return rather than just capital appreciation.'
      },
      {
        question: 'What is the difference between ROI and ROE (Return on Equity)?',
        answer: 'ROI evaluates the return on total invested capital (including debt financing), whereas Return on Equity (ROE) measures the return specifically on the equity portion invested by the shareholders or owners.'
      },
      {
        question: 'Why does annualized ROI differ from simple ROI?',
        answer: 'Simple ROI measures total cumulative percentage return over an entire holding period, ignoring time. Annualized ROI calculates the geometric annual growth rate per year, enabling honest comparisons between investments held for different lengths of time.'
      }
    ],
    relatedToolSlug: 'roi-calculator'
  },
  {
    id: 'apr-vs-interest-rate',
    slug: 'apr-vs-interest-rate',
    path: '/learn/apr-vs-interest-rate/',
    title: 'APR vs. Interest Rate: Formulas, Compounding & Real Borrowing Costs',
    metaDescription: 'Understand the difference between nominal interest rates and Annual Percentage Rate (APR), how daily and monthly compounding work, and how prepaid fees alter true borrowing costs.',
    readTime: '6 min read',
    lastReviewed: 'November 2026',
    category: 'Credit & Debt',
    summary: 'While often conflated in financial marketing, nominal interest rate and APR measure fundamentally different borrowing dynamics. Learn how upfront fees, periodic rates, and compounding methods dictate what you actually pay.',
    sections: [
      {
        heading: 'Nominal interest rate vs. Annual Percentage Rate (APR)',
        paragraphs: [
          'The nominal interest rate is the baseline percentage fee charged strictly on the borrowed principal balance. In contrast, the Annual Percentage Rate (APR) reflects the true annualized cost of credit by combining the nominal rate with mandatory prepaid lender charges, origination fees, discount points, underwriting costs, and mortgage insurance premiums.',
          'Under the federal Truth in Lending Act (TILA) and Consumer Financial Protection Bureau (CFPB) disclosures in the United States, lenders are legally mandated to prominently display APR to provide consumers with an apples-to-apples basis for comparing competing financing offers.'
        ]
      },
      {
        heading: 'How credit card APR is modeled and calculated',
        paragraphs: [
          'Because open-ended revolving credit cards do not typically charge upfront origination fees to establish a standard balance, a credit card’s stated APR is generally equal to its annualized interest rate. However, credit card companies do not assess interest on an annual lump-sum basis.',
          'According to the Consumer Financial Protection Bureau (CFPB), card issuers divide the annual APR by either 365 or 360 days depending on the cardholder agreement to establish a <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-daily-periodic-rate-on-a-credit-card-en-46/" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Daily Periodic Rate (DPR)</a>. As detailed in the <a href="https://www.consumerfinance.gov/data-research/credit-card-data/know-you-owe-credit-cards/credit-card-contract-definitions/" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">CFPB Credit Card Contract Definitions</a>, issuers assess interest using either the Average Daily Balance (ADB) method or Daily Balance method across the billing cycle (typically 28 to 31 days). Compounding rules also differ: some issuers compound interest daily by adding each day’s finance charge to the balance, while others calculate daily interest without daily compounding, adding accumulated interest at monthly statement close.',
          'While actual billing cycles depend on exact day counts and mid-cycle transaction timing, dividing APR by 12 provides an educational monthly approximation for financial planning. You can model your balance and repayment schedule using our interactive <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a>. For the step-by-step method, see our guide on <a href="/learn/how-to-calculate-apr-on-a-credit-card/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">how to calculate APR on a credit card</a>.'
        ],
        formulaBox: 'Daily Periodic Rate (DPR) = Stated APR ÷ 365 (or 360 depending on cardholder agreement)\nAverage Daily Balance Method: Finance Charge = ADB × DPR × Days in Billing Cycle\nDaily Balance Method: Finance Charge = ∑ (Daily Balance_t × DPR) [with or without daily compounding]\nMonthly Educational Approximation: Finance Charge ≈ Current Balance × (APR ÷ 12)'
      },
      {
        heading: 'The compounding effect: APR vs. Effective Annual Rate (EAR / APY)',
        paragraphs: [
          'A key distinction in lending mathematics is that APR represents simple interest over one year, whereas the Effective Annual Rate (EAR)—also termed the Annual Percentage Yield (APY) in deposit accounts—factors in intra-year compounding.',
          'When unpaid daily finance charges are rolled into the balance at the end of each monthly billing cycle, interest compounds. The mathematical conversion formula demonstrates why borrowers pay slightly more than the nominal APR over an unserviced 12-month period:'
        ],
        formulaBox: 'Effective Annual Rate (EAR) = (1 + APR ÷ m)^m − 1\nwhere m = compounding periods per year (m = 12 for monthly, m = 365 for daily)'
      },
      {
        heading: 'Worked comparison: Mortgage APR vs. Stated Interest Rate',
        paragraphs: [
          'To see why APR exceeds the nominal rate on installment loans with closing costs, review this standard residential mortgage scenario.'
        ],
        exampleBox: {
          title: 'Illustrative $300,000 30-Year Fixed Mortgage Comparison',
          details: [
            'Nominal Base Interest Rate: 6.00% APR ($1,798.65 monthly principal and interest payment).',
            'Prepaid Lender Finance Charges: $6,000 (origination fees, discount points, processing, underwriting).',
            'Net Loan Proceeds Disbursed to Borrower: $294,000 ($300,000 − $6,000).',
            'Internal Rate of Return (APR): 6.19% APR.',
            'Practical Takeaway: The borrower pays monthly installments based on 6.00%, but because $6,000 was deducted upfront, their true borrowing cost over the life of the loan is 6.19% APR. You can model amortized loan schedules with our <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a>.'
          ]
        }
      },
      {
        heading: 'Strategic decision-making: Stated rate vs. APR',
        paragraphs: [
          'When evaluating competing mortgage offers, the APR assumption assumes you will keep the loan for the full 30-year maturity. If you plan to sell the property or refinance within 3 to 5 years, paying heavy upfront fees to buy down the nominal rate often results in a higher effective cost because there is insufficient time to amortize the upfront fee burden.',
          'For revolving credit card debt, APR is paramount: aggressively eliminating debt on accounts with the highest APR mathematically minimizes total interest paid, as demonstrated in our <a href="/debt-payoff-planner/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Debt Payoff Planner</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Why is mortgage APR almost always higher than the interest rate?',
        answer: 'On mortgages, the APR incorporates both the base interest rate and mandatory lender fees (origination charges, discount points, processing fees, and mortgage insurance) spread over the life of the loan. This makes the APR higher than the base interest rate.'
      },
      {
        question: 'Can APR ever be equal to the nominal interest rate?',
        answer: 'Yes. If a loan carries zero lender fees, zero closing costs, and zero points—or on standard credit card purchases where fees are not capitalized into the opening balance—the APR is mathematically identical to the nominal interest rate.'
      },
      {
        question: 'What is the difference between APR and APY / EAR?',
        answer: 'APR represents the annualized rate of simple interest without compounding. APY (Annual Percentage Yield) or EAR (Effective Annual Rate) accounts for the compounding effect of interest added back to the principal during the year. On the savings side, our <a href="/apy-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APY Calculator</a> converts any nominal rate and compounding frequency into the effective yield, and <a href="/learn/how-to-calculate-apy/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">How to Calculate APY</a> walks through the formula step by step.'
      },
      {
        question: 'Can I avoid paying credit card APR interest entirely?',
        answer: 'Yes. If you pay your entire statement balance in full before the payment due date every billing cycle, credit cards provide an interest-free grace period (typically 21 to 25 days) on all new eligible purchases.'
      },
      {
        question: 'Do all credit card issuers calculate interest using 365 days?',
        answer: 'No. As detailed by the CFPB, card issuers divide APR by either 365 or 360 days depending on their Cardmember Agreement. Additionally, issuers differ in whether they compute interest using the Daily Balance method or Average Daily Balance method, and whether interest compounds daily or at monthly statement close.'
      },
      {
        question: 'Does APR include third-party fees like title insurance and home inspections?',
        answer: 'Under TILA guidelines, fees paid to independent third parties (such as title search, home inspections, notary fees, and transfer taxes) are generally excluded from APR unless the lender retains a direct portion of the fee.'
      }
    ],
    relatedToolSlug: 'credit-card-apr-calculator'
  },
  {
    id: 'flat-vs-tiered-commission',
    slug: 'flat-vs-tiered-commission',
    path: '/learn/flat-vs-tiered-commission/',
    title: 'Flat vs. Tiered Commission Structures: Math, Marginal Tiers & Payout Formulas',
    metaDescription: 'Explore the mathematical differences between flat commission and tiered commission plans, understand marginal tier brackets, and avoid quota cliff pitfalls.',
    readTime: '6 min read',
    lastReviewed: 'November 2026',
    category: 'Business Finance',
    summary: 'Sales compensation models shape rep motivation and operating margins. Learn the mathematics behind flat, marginal tiered, and retroactive commission plans with worked examples and formula breakdowns.',
    sections: [
      {
        heading: 'Flat commission plans: Predictability vs. growth incentive',
        paragraphs: [
          'Under a flat commission structure, sales representatives earn an identical, unchanging percentage on every dollar of gross or net sales generated, regardless of whether they close $10,000 or $1,000,000 in volume.',
          'Flat compensation structures offer operational transparency and complete cash flow predictability for finance teams. However, because they lack tiered milestone accelerators, flat plans often fail to incentivize top performers to push beyond their assigned targets.'
        ]
      },
      {
        heading: 'Marginal (graduated) tiers vs. retroactive (cliff) tiers',
        paragraphs: [
          'Tiered commission structures introduce performance milestones where the commission percentage shifts as sales volume expands. Crucially, the mathematical implementation follows one of two distinct models:',
          '1. Marginal (Graduated) Tiers: Higher percentage rates apply strictly to dollars earned within that specific performance bracket, identical to how progressive income tax brackets operate. Crossing into a higher tier never reduces earnings on prior sales.',
          '2. Retroactive (All-or-Nothing) Tiers: Reaching a milestone retroactively elevates the commission rate across 100% of the sales volume from dollar one. While offering a powerful psychological reward, retroactive structures create extreme margin volatility around tier boundaries.'
        ],
        formulaBox: 'Marginal Tier Formula:\nTotal Commission = ∑ (Tier Applicable Sales_i × Tier Rate_i)\nEffective Commission Rate = (Total Commission ÷ Total Sales) × 100'
      },
      {
        heading: 'Worked example: $150,000 sales performance across both models',
        paragraphs: [
          'To understand the difference, consider a sales representative closing $150,000 in a quarter under a structure with three milestone rates: Tier 1 ($0–$50k @ 5%), Tier 2 ($50k–$100k @ 8%), and Tier 3 ($100k+ @ 12%). You can model custom tiers instantly with our <a href="/commission-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Commission Calculator</a>.'
        ],
        exampleBox: {
          title: 'Payout Comparison for $150,000 Sales Volume',
          details: [
            'Marginal Plan - Tier 1 ($0 to $50,000 at 5%): $50,000 × 0.05 = $2,500.',
            'Marginal Plan - Tier 2 ($50,000 to $100,000 at 8%): $50,000 × 0.08 = $4,000.',
            'Marginal Plan - Tier 3 ($100,000 to $150,000 at 12%): $50,000 × 0.12 = $6,000.',
            'Marginal Total Payout: $2,500 + $4,000 + $6,000 = $12,500 (Effective Rate: 8.33%).',
            'Retroactive Plan Total Payout: Surpassing $100k retroactively applies 12% to all sales: $150,000 × 0.12 = $18,000 (Effective Rate: 12.00%).',
            'Difference: The retroactive plan pays $5,500 more for the identical revenue, dramatically impacting employer gross margins.'
          ]
        }
      },
      {
        heading: 'The quota cliff risk: Behavioral and cash flow hazards',
        paragraphs: [
          'Retroactive commission structures create a dangerous behavioral hazard known as the "quota cliff." If a salesperson is at $99,000 of sales near quarter-end (earning 8% = $7,920), closing a single additional $2,000 deal pushes total volume to $101,000 and increases total earnings to 12% ($12,120).',
          'In this scenario, a $2,000 customer sale yields $4,200 in personal commission, producing an unsustainable 210% marginal payout rate on that deal. This dynamic often encourages representatives to pull revenue forward, offer unauthorized customer discounts, or delay invoice booking to game tier cutoffs.'
        ]
      },
      {
        heading: 'Gross sales vs. net collected revenue',
        paragraphs: [
          'Contracts must clearly define whether commission calculations apply to gross invoice totals or net collected revenue. Net sales provisions commonly deduct trade discounts, return allowances, outbound shipping, bad debt charge-offs, and merchant payment fees before applying commission rates. When evaluating overall business margins, pair commission modeling with our <a href="/break-even-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Business Break-Even Calculator</a> and review the <a href="/learn/how-to-calculate-break-even-point/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Break-Even Educational Guide</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is an effective commission rate?',
        answer: 'In a tiered or graduated commission plan, the effective commission rate is your total commission earned divided by total sales revenue, expressed as a blended percentage across all active tiers.'
      },
      {
        question: 'Why do most enterprises prefer marginal tiers over retroactive tiers?',
        answer: 'Marginal tiers prevent the "quota cliff" where an extra dollar of sales triggers a disproportionate retroactive bonus that exceeds the revenue of the deal itself. Marginal tiers protect company profit margins while preserving sales incentives.'
      },
      {
        question: 'Can commission rates decrease at higher tiers (regressive tiers)?',
        answer: 'Yes. While rare for individual direct sales representatives, regressive tiers are common in wholesale distribution, manufacturing, and agency contracts where higher order volumes trigger bulk price discounts with slimmer unit margins.'
      },
      {
        question: 'How do customer refunds and chargebacks affect commission?',
        answer: 'Most employment and contractor agreements feature "clawback" clauses where commissions paid on orders that are subsequently cancelled, refunded, or charged back are deducted from future commission payouts.'
      },
      {
        question: 'Does sales commission apply before or after sales tax?',
        answer: 'Sales commission almost universally applies to net revenue before sales tax and value-added tax (VAT), as sales taxes are governmental liabilities collected on behalf of tax authorities, not company revenue.'
      },
      {
        question: 'How does sales commission interact with business break-even analysis?',
        answer: 'Because sales commissions scale directly with unit sales, they are classified as variable costs. Higher commission rates reduce the unit contribution margin, requiring higher sales volumes to cover fixed overhead.'
      }
    ],
    relatedToolSlug: 'commission-calculator'
  },
  {
    id: 'how-long-will-retirement-savings-last',
    slug: 'how-long-will-retirement-savings-last',
    path: '/learn/how-long-will-retirement-savings-last/',
    title: 'How Long Will Retirement Savings Last? Formula, Longevity Modeling & Sequence Risk',
    metaDescription: 'Calculate how long your retirement nest egg will endure, understand mathematical depletion formulas, factor in inflation drag, and protect against sequence-of-returns risk.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Retirement',
    summary: 'Projecting how long a retirement nest egg will endure requires balancing periodic withdrawal demands, portfolio growth rates, and purchasing power erosion. Learn the depletion mathematics, safe withdrawal rules, and sequence risk management.',
    sections: [
      {
        heading: 'The four core variables of retirement longevity',
        paragraphs: [
          'Determining whether a retirement portfolio will survive a 25- to 35-year retirement horizon hinges on four interconnected variables:',
          '1. Starting Portfolio Capital: The liquid nest egg available at retirement onset across tax-advantaged and taxable accounts.',
          '2. Net Annual Withdrawal Demands: The total household living expenses minus non-portfolio income sources like Social Security, pensions, or rental cash flows.',
          '3. Portfolio Rate of Return: The annualized net nominal growth generated by a diversified asset allocation of equities, fixed income, and cash equivalents.',
          '4. Inflation: The compound annual rate at which the cost of consumer goods, utilities, and healthcare climbs over time.',
          'You can run customized longevity scenarios using our free <a href="/how-long-will-my-money-last/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Retirement Money Longevity Calculator</a>.'
        ]
      },
      {
        heading: 'The mathematical model of portfolio depletion',
        paragraphs: [
          'In financial mathematics, a retirement portfolio undergoing periodic withdrawals operates as an amortizing capital fund. If regular withdrawals exceed ongoing investment earnings ($W > P \\times r$), the number of periods $n$ until complete portfolio exhaustion is modeled by the logarithmic depletion equation:',
          'Where withdrawals occur at the beginning of each period (annuity due), the initial distribution does not participate in that period’s market growth, slightly accelerating depletion as modeled below.'
        ],
        formulaBox: 'Ordinary Annuity (End-of-Period Withdrawals):\nn = −ln[1 − (P × r ÷ W)] ÷ ln(1 + r)\n\nAnnuity Due (Beginning-of-Period Withdrawals):\nn = −ln[1 − (P × r ÷ (W × (1 + r)))] ÷ ln(1 + r)\n\nwhere:\nP = Initial Nest Egg Balance (P_0)\nW = Periodic Withdrawal Amount\nr = Periodic Rate of Return (Nominal: Annual Rate ÷ 12; Effective: (1 + Annual Rate)^(1/12) − 1)\nn = Total Depletion Periods (Months = n; Years = n ÷ 12)\nCondition: Requires W > P × r. If W ≤ P × r, earnings cover withdrawals and the portfolio preserves principal indefinitely.'
      },
      {
        heading: 'Sequence-of-returns risk: Why market timing matters',
        paragraphs: [
          'Most basic financial plans assume a constant, straight-line rate of return (such as an unvarying 6.0% every year). In reality, capital markets experience substantial volatility and cyclical drawdowns.',
          'Sequence-of-returns risk refers to the danger that poor market returns during the initial 3 to 5 years of retirement will permanently impair portfolio survivability. When a retiree liquidates depreciated equities during a market correction to fund non-negotiable living expenses, those liquidated shares are permanently removed from the portfolio and cannot participate in the subsequent market recovery.',
          'Retirees facing a bear market in years 1–3 run a dramatically higher risk of portfolio failure than retirees who experience the identical sequence of returns in reverse order, even though the 30-year mathematical average return is identical.'
        ]
      },
      {
        heading: 'The compounding drag of inflation on purchasing power',
        paragraphs: [
          'Failing to adjust withdrawals for inflation is one of the leading causes of late-stage retirement insolvency. At a historical average inflation rate of 3.0%, the purchasing power of each dollar is cut in half in approximately 24 years.',
          'If a retiree starts with a $4,000 monthly withdrawal and steps up that withdrawal annually by 3.0% to maintain baseline living standards, the monthly withdrawal requirement expands to $5,375 by Year 10, and $7,224 by Year 20.'
        ]
      },
      {
        heading: 'Hypothetical worked example: $600,000 portfolio longevity',
        paragraphs: [
          'To see how inflation and withdrawal rates dictate portfolio survival, consider a retiree with a $600,000 nest egg invested in a balanced 60/40 allocation yielding a net 5.5% annual return ($r = 0.055 \\div 12 = 0.004583$ nominal monthly).',
          'Notice how withdrawal timing, inflation step-up, and compounding conventions alter the survival horizon:'
        ],
        exampleBox: {
          title: 'Longevity Comparison: $600,000 Portfolio at 5.5% Annual Return',
          details: [
            'Baseline Scenario 1 (Static $3,200/mo, 0% inflation): The portfolio generates $2,750.00/mo in initial nominal interest ($600,000 × 0.055 ÷ 12), drawing down $450.00/mo of principal. Under end-of-month withdrawals, capital sustains for 429 months (35.75 years / 35 years and 9 months). Under effective annual compounding, it sustains for 409 months (34.1 years).',
            'Inflation Scenario 2 ($3,200/mo initial with 3.0% annual inflation step-up): Because annual withdrawals climb to $4,175/mo by Year 10 and $5,611/mo by Year 20, portfolio capital exhausts in 244 months (20.33 years / 20 years and 4 months) under nominal end-of-month withdrawals (241 months / 20.1 years under effective compounding).',
            'Conservative Scenario 3 ($2,400/mo initial): At 0% inflation, because $2,400 is less than the $2,750 monthly interest, the portfolio never exhausts and principal expands indefinitely. With a 3.0% annual inflation escalation, capital sustains for 365 months (30.42 years / 30 years and 5 months) under nominal end-of-month withdrawals (356 months / 29.7 years under effective compounding).',
            'Modeling Assumptions: Compounding models assume uniform annual returns without sequence volatility, end-of-period monthly distributions, and exclude income taxes, account custodial fees, and mandatory RMD rules.',
            'Target Planning: Determine the savings required to achieve this capital baseline using our <a href="/retirement-savings-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Retirement Savings Goal Calculator</a>.'
          ]
        }
      },
      {
        heading: 'Dynamic withdrawal strategies and safety guardrails',
        paragraphs: [
          'To defend against sequence risk and premature exhaustion, certified financial planners frequently employ dynamic withdrawal guardrails rather than rigid flat dollar amounts:',
          '1. The Cash Buffer Strategy: Maintaining 12 to 24 months of essential living expenses in liquid high-yield cash or short-term Treasury bills allows retirees to pause portfolio withdrawals entirely during severe market downturns.',
          '2. Guyton-Klinger Guardrails: If portfolio value declines by more than 20%, discretionary withdrawals are temporarily trimmed by 10%, preserving underlying capital until equity markets recover.',
          '3. RMD Alignment: In the US, traditional tax-deferred accounts require statutory Required Minimum Distributions (RMDs) beginning at age 73 or 75, which can alter minimum withdrawal thresholds.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is the 4% rule in retirement planning and is it still valid?',
        answer: 'Originating from William Bengen’s 1994 research and the Trinity Study, the 4% rule suggests withdrawing 4% of a balanced stock/bond portfolio in the first year of retirement and adjusting subsequent annual withdrawals for inflation. Historically, this provided a 95%+ probability of lasting 30 years. Today, many advisors recommend 3.3% to 3.8% for retirements lasting 35+ years.'
      },
      {
        question: 'What is sequence-of-returns risk and how can I protect my savings?',
        answer: 'Sequence-of-returns risk is the danger that market declines in the early years of retirement will force you to sell shares at depressed prices, permanently damaging portfolio recovery. You can protect against it by maintaining a 1-to-2-year cash buffer and using dynamic withdrawal rules during downturns.'
      },
      {
        question: 'How does inflation affect how long my retirement money will last?',
        answer: 'Inflation raises the cost of living each year. If you increase your annual withdrawals to keep pace with a 3% inflation rate, your portfolio exhausts significantly faster than under a static flat withdrawal model.'
      },
      {
        question: 'What rate of return should I realistically assume for a retirement portfolio?',
        answer: 'Most retirees assume conservative nominal returns between 4.5% and 6.5% for a balanced portfolio of 50% to 60% equities and 40% to 50% fixed income, after accounting for investment management fees.'
      },
      {
        question: 'How do Required Minimum Distributions (RMDs) impact retirement longevity?',
        answer: 'Under US tax law, traditional IRAs and 401(k) accounts mandate annual RMDs starting between ages 73 and 75. If statutory RMDs exceed your living expenses, the excess funds must be withdrawn and reinvested in taxable accounts.'
      },
      {
        question: 'What is the difference between safe withdrawal rate and dynamic guardrails?',
        answer: 'A safe withdrawal rate sets a fixed initial percentage adjusted strictly for inflation, regardless of market performance. Dynamic guardrails adjust annual withdrawals up or down based on actual market performance, preventing premature portfolio depletion.'
      }
    ],
    relatedToolSlug: 'how-long-will-my-money-last'
  },
  {
    id: 'how-to-calculate-retirement-savings-goal',
    slug: 'how-to-calculate-retirement-savings-goal',
    path: '/learn/how-to-calculate-retirement-savings-goal/',
    title: 'How to Calculate Your Retirement Savings Goal: Formulas, Nest Egg Targets & Sinking Funds',
    metaDescription: 'Learn how to calculate your target retirement nest egg, how the 25x rule works, and how to use sinking fund annuity formulas to determine required monthly savings.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Retirement',
    summary: 'Achieving a secure retirement requires establishing a definitive future capital target and calculating the exact periodic savings necessary to fund it. Learn the math behind sinking fund annuity formulas, Social Security offsets, and annual step-up contributions.',
    sections: [
      {
        heading: 'Determining your target nest egg: The 25x rule and replacement rate',
        paragraphs: [
          'Before calculating how much you must save each month, you must define your ultimate retirement capital target. The most widely established benchmark is the 25x rule, which is the mathematical inverse of the 4% safe withdrawal rate ($1 ÷ 0.04 = 25).',
          'Under this methodology, your required portfolio size equals 25 times your anticipated net annual living expenses in retirement. If your household requires $75,000 annually and expects $25,000 from Social Security or defined-benefit pensions, your net portfolio demand is $50,000 per year, yielding a target nest egg of $50,000 × 25 = $1,250,000.'
        ]
      },
      {
        heading: 'The mechanics of future value accumulation',
        paragraphs: [
          'Reaching your target nest egg combines two mathematical forces working in parallel:',
          '1. Compounding of Existing Capital: Any assets already accumulated grow exponentially over the remaining years until retirement.',
          '2. Sinking Fund Annuity Contributions: Regular periodic deposits (monthly or annual) accumulate their own compound investment returns from the moment each contribution enters the market.',
          'By calculating the projected future value of your current savings, you isolate the exact shortfall that ongoing monthly deposits must fulfill. You can model this instantly with our <a href="/retirement-savings-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Retirement Savings Goal Calculator</a>.'
        ]
      },
      {
        heading: 'The sinking fund annuity formula',
        paragraphs: [
          'To determine the required periodic payment (PMT) needed to bridge the remaining shortfall from zero over n periods at periodic interest rate r, financial analysts use the standard sinking fund annuity formula:'
        ],
        formulaBox: 'Future Value of Existing Savings:\nFV_existing = PV × (1 + r)^n\n\nShortfall = Target Goal − FV_existing\n\nRequired Periodic Contribution (Ordinary Annuity - End of Period):\nPMT = Shortfall × [r ÷ ((1 + r)^n − 1)]\n\nAnnuity Due (Beginning of Period):\nPMT_due = PMT ÷ (1 + r)'
      },
      {
        heading: 'Comprehensive worked example: 30-year accumulation plan',
        paragraphs: [
          'Consider an investor aged 35 targeting retirement at age 65 (30 years / 360 monthly periods). The target nest egg is $1,250,000.00, current savings are $60,000.00, and the expected nominal annual portfolio return is 7.0% compounded monthly (r = 0.07 ÷ 12 = 0.0058333).'
        ],
        exampleBox: {
          title: '30-Year Retirement Savings Calculation Breakdown',
          details: [
            'Target Capital Goal: $1,250,000.00.',
            'Future Value of Current $60,000 Savings: $60,000.00 × (1 + 0.07 ÷ 12)^360 = $60,000.00 × 8.116497 = $486,989.85.',
            'Net Shortfall to be Funded by Periodic Contributions: $1,250,000.00 − $486,989.85 = $763,010.15.',
            'Sinking Fund Factor (Ordinary Annuity - End of Month): (0.07 ÷ 12) ÷ [(1 + 0.07 ÷ 12)^360 − 1] = 0.0058333 ÷ 7.116497 = 0.0008196889.',
            'Required Monthly Contribution (PMT): $763,010.15 × 0.0008196889 = $625.43 per month (or $625.41 if factor is rounded to 0.00081966).',
            'Total Personal Cash Contributed over 30 Years: 360 × $625.433 ≈ $225,155.89 (using the unrounded monthly contribution of $625.433; 360 × the rounded $625.43 would be $225,154.80).',
            'Compound Investment Growth: $1,250,000.00 − ($60,000.00 + $225,155.89) = $964,844.11 (77.19% of final wealth is generated purely by investment compounding!).',
            'Timing Sensitivity: If contributions are deposited at the beginning of each month (annuity due), required monthly savings drops to $621.81 ($625.43 ÷ (1 + 0.07 ÷ 12)).'
          ]
        }
      },
      {
        heading: 'The power of annual contribution step-ups',
        paragraphs: [
          'Committing to a high flat monthly savings rate can be difficult early in a career. An annual step-up strategy allows savers to begin with a modest monthly deposit (such as $350/mo) and increase that contribution by 2% to 4% each year as their salary expands.',
          'Annual step-ups smooth out the savings burden while harnessing the exponential acceleration of compound interest. Explore long-term compounding dynamics using our <a href="/compound-interest-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Compound Interest Calculator</a> and review the <a href="/learn/how-long-will-retirement-savings-last/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Retirement Longevity Guide</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is the 25x rule for retirement savings?',
        answer: 'The 25x rule states that you should save 25 times your expected annual living expenses in retirement. Based on the 4% safe withdrawal rate, a portfolio 25 times larger than your annual withdrawal needs has historically provided a high probability of lasting 30 years.'
      },
      {
        question: 'How do I factor Social Security or pensions into my retirement goal?',
        answer: 'Subtract your expected annual Social Security or pension income from your total annual living expenses. Only the remaining net shortfall needs to be funded by your investment portfolio and multiplied by 25.'
      },
      {
        question: 'Does this retirement calculation include taxes on withdrawals?',
        answer: 'No. Taxes depend heavily on account type: Traditional 401(k)/IRAs are taxed as ordinary income upon withdrawal, whereas Roth 401(k)/IRAs offer tax-free withdrawals, and taxable accounts incur capital gains tax. Always account for expected tax liabilities when setting your target number.'
      },
      {
        question: 'What is the difference between beginning-of-period and end-of-period contributions?',
        answer: 'Beginning-of-period deposits (annuity due) give your money one extra compounding cycle to grow, resulting in slightly lower required monthly payments compared to end-of-period deposits (ordinary annuity).'
      },
      {
        question: 'How much does increasing my savings by 3% annually help?',
        answer: 'An annual 3% step-up substantially lowers your required starting contribution while keeping pace with typical wage inflation, allowing you to reach your savings goal without imposing severe financial strain early in your career.'
      },
      {
        question: 'What expected rate of return should I use for a 20-to-30-year horizon?',
        answer: 'Over the 98-year historical period from 1928 to 2025, large-cap US equities (S&P 500) generated a compound annual growth rate (geometric CAGR) of 10.02% nominal with dividends reinvested (where $100 grew to $1,157,598.95), or 6.78% real after CPI inflation, according to <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">NYU Stern / Damodaran historical market data</a> (compared to an 11.85% nominal arithmetic average). Because future returns are uncertain and prudent retirement planning incorporates lower-volatility fixed income to mitigate sequence risk, financial planners generally model diversified retirement accumulation portfolios using more conservative nominal assumptions between 6.0% and 7.5%.'
      }
    ],
    relatedToolSlug: 'retirement-savings-calculator'
  },
  {
    id: 'how-loan-amortization-works',
    slug: 'how-loan-amortization-works',
    path: '/learn/how-loan-amortization-works/',
    title: 'How Loan Amortization Works: Payment Formulas, Schedules & Interest Trajectories',
    metaDescription: 'Learn how fixed-rate loan amortization schedules work, master the standard monthly payment formula, understand interest trajectories, and see how extra payments save thousands.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Credit & Debt',
    summary: 'Fixed-rate installment loans maintain an identical monthly payment, but the internal division between interest charges and principal reduction shifts continuously. Learn the mathematical formula, review amortization curves, and discover how prepayments slash borrowing costs.',
    sections: [
      {
        heading: 'What is loan amortization?',
        paragraphs: [
          'Amortization is the process of retiring debt through a structured schedule of regular, equal periodic installments. Although your total monthly payment remains constant in a fixed-rate loan, the internal distribution of each payment shifts with every passing month.',
          'In the early years of an installment loan (such as a 30-year residential mortgage or 5-year auto loan), the vast majority of each payment is consumed by accrued monthly interest charges. As you chip away at the principal balance, interest charges decrease, allowing an ever-larger portion of each installment to reduce the remaining principal debt.',
          'You can model custom amortization schedules and evaluate payoff trajectories using our <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a>.'
        ]
      },
      {
        heading: 'The fixed-rate monthly payment formula',
        paragraphs: [
          'To determine the precise monthly installment $M$ required to fully amortize a loan of principal $P$ over $n$ total monthly payments at monthly periodic interest rate $r$ ($APR \div 12 \div 100$), lenders utilize the standard annuity present value formula:'
        ],
        formulaBox: 'Monthly Installment (M):\nM = P × [r(1 + r)^n ÷ ((1 + r)^n − 1)]\n\nInterest Due for Month m:\nInterest_m = Balance_{m−1} × r\n\nPrincipal Repaid for Month m:\nPrincipal_m = M − Interest_m\n\nEnding Balance for Month m:\nBalance_m = Balance_{m−1} − Principal_m'
      },
      {
        heading: 'The shifting amortization curve and the crossover point',
        paragraphs: [
          'Because interest is calculated strictly on the remaining unpaid principal, the earliest months of a loan carry the heaviest finance charges. On a 30-year mortgage at 6.50% APR, the "crossover point"—the month where the principal portion finally exceeds the interest portion of your monthly payment—does not occur until Month 233 (Year 20, Month 5).',
          'Understanding this curve is critical for home buyers: if you purchase a home and sell or refinance after 5 to 7 years, you will have paid significant interest fees while barely touching the underlying loan balance.'
        ]
      },
      {
        heading: 'Hypothetical worked example: $300,000 mortgage at 6.50% APR',
        paragraphs: [
          'To visualize the progression, consider a borrower with a $300,000 30-year fixed-rate mortgage at a 6.50% APR ($r = 0.065 \\div 12 = 0.0054167$). The required scheduled monthly payment is $1,896.20 per month (full-precision $M = \\$1,896.20407$).',
          '<strong>Rounding &amp; Currency Presentation Policy:</strong> Financial amortization engines maintain full floating-point precision internally across all 360 monthly iterations to prevent cumulative rounding drift. When displayed in tables and user interfaces, currency values are rounded to two decimal places ($0.01) and reconciled so each displayed row adds up exactly: the Total Paid column is the sum of the displayed interest, principal and extra columns, and the displayed ending balance equals the displayed starting balance minus the displayed principal and extra. Because each component is rounded independently, the displayed Total Paid may read $0.01 above the scheduled $1,896.20 installment on some months (for instance, at Month 257: $815.04 interest + $1,081.17 principal = $1,896.21), and a row\'s displayed starting balance may differ by $0.01 from the previous row\'s displayed ending balance. The final month\'s principal is adjusted by up to $0.01 so the loan amortizes to exactly zero.',
        ],
        exampleBox: {
          title: '30-Year Mortgage Amortization Progression ($300,000 at 6.50% APR)',
          details: [
            'Fixed Monthly Installment (M): $1,896.20 per month (full-precision M = $1,896.20407).',
            'First-Year Totals (Months 1–12): Principal Repaid = $3,353.18, Interest Paid = $19,401.27, Total Payments = $22,754.45, Year-End Balance = $296,646.82.',
            'Payment 1: Starting Balance = $300,000.00, Interest Charged = $1,625.00 (85.7%), Principal Reduction = $271.20 (14.3%), Cumulative Interest = $1,625.00. Ending Balance = $299,728.80.',
            'Payment 120 (Year 10): Starting Balance = $254,844.18, Interest Charged = $1,380.41 (72.8%), Principal Reduction = $515.80 (27.2%), Cumulative Interest = $181,872.87. Ending Balance = $254,328.38.',
            'Payment 204 (Year 17): Starting Balance = $200,162.67, Interest Charged = $1,084.21 (57.2%), Principal Reduction = $811.99 (42.8%), Cumulative Interest = $286,176.31. Ending Balance = $199,350.68.',
            'Payment 205 (Year 17, Month 1 - 75% Cumulative Interest Milestone): Starting Balance = $199,350.68, Interest Charged = $1,079.82, Principal Reduction = $816.39, Cumulative Interest = $287,256.12 (surpassing 75% threshold of $286,975.10). Ending Balance = $198,534.29.',
            'Payment 232 (Year 20, Month 4): Starting Balance = $175,683.65, Interest Charged = $951.62, Principal Reduction = $944.58, Cumulative Interest = $314,658.41. Ending Balance = $174,739.07.',
            'Payment 233 (Year 20, Month 5 - Crossover Point): Starting Balance = $174,739.06, Interest Charged = $946.50, Principal Repaid = $949.70 (surpassing interest for the first time), Cumulative Interest = $315,604.91. Ending Balance = $173,789.36.',
            'Payment 240 (Year 20, Month 12): Starting Balance = $167,982.15, Interest Charged = $909.90 (48.0%), Principal Reduction = $986.30 (52.0%), Cumulative Interest = $322,084.82. Ending Balance = $166,995.85.',
            'Payment 256 (Year 21, Month 4): Starting Balance = $151,543.75, Interest Charged = $820.86, Principal Reduction = $1,075.34, Cumulative Interest = $335,896.65. Ending Balance = $150,468.41 (above 50% principal threshold).',
            'Payment 257 (Year 21, Month 5 - 50% Principal Milestone): Starting Balance = $150,468.40, Interest Charged = $815.04, Principal Reduction = $1,081.17, Cumulative Interest = $336,711.68. Ending Balance = $149,387.23, dropping below half ($150,000.00) of the initial mortgage debt for the first time.',
            'Payment 360 (Final Month): Starting Balance = $1,885.99, Interest Charged = $10.22 (0.5%), Principal Reduction = $1,885.98 (99.5%), Cumulative Interest = $382,633.47. Ending Balance = $0.00. (The final principal is adjusted by $0.01 for rounding so the displayed row adds up exactly and the loan closes at zero.)',
            'Total Lifetime Interest Paid: $382,633.47 (Borrower pays $82,633.47 MORE in interest than the initial $300,000 borrowed!).'
          ]
        }
      },
      {
        heading: 'Prepayment economics: How extra payments save thousands',
        paragraphs: [
          'Because monthly finance charges depend entirely on the outstanding principal balance, any additional money paid beyond the mandatory monthly installment goes 100% toward principal reduction (provided your loan has no prepayment penalties).',
          'In the $300,000 mortgage above, adding an extra $250.00 per month toward principal from Day 1 ($2,146.20 total monthly installment) eliminates 98 monthly payments (retiring the mortgage in 262 months / 21 years and 10 months, over 8 years early) and saves $120,336.94 in lifetime interest charges, slashing total interest from $382,633.47 to $262,296.53. You can model custom prepayment schedules with our <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a>.'
        ]
      },
      {
        heading: 'Amortizing loans vs. revolving credit vs. negative amortization',
        paragraphs: [
          'It is vital to contrast fixed installment amortization with revolving credit card debt. Fixed loans guarantee that the balance hits zero by the maturity date. In contrast, revolving credit cards calculate minimum payments as a tiny fraction of the balance, resulting in drawn-out payoff schedules as detailed in our <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a> and the <a href="/learn/apr-vs-interest-rate/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APR vs. Interest Rate Guide</a>.',
          'Be vigilant against negative amortization loans (such as payment-option ARMs), where the required monthly payment fails to cover accrued interest. In negative amortization, the unpaid interest is capitalized onto the principal balance, causing the debt to grow larger every month.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How is monthly loan interest calculated from the APR?',
        answer: 'Monthly interest is calculated by dividing the annual APR by 12 and multiplying that rate by the remaining principal balance at the beginning of the monthly billing period.'
      },
      {
        question: 'Why do early mortgage payments barely reduce the principal balance?',
        answer: 'Because the loan balance is at its highest in the first year, monthly accrued interest is at its peak. The fixed installment must cover all accrued monthly interest first, leaving only a modest remainder to pay down principal.'
      },
      {
        question: 'How does an extra principal payment shorten my loan term?',
        answer: 'Extra payments reduce the principal immediately. Because subsequent interest charges are calculated on a smaller principal balance, more of each subsequent regular payment attacks principal, creating an accelerating payoff effect.'
      },
      {
        question: 'Are extra payments automatically applied to principal reduction?',
        answer: 'Most US mortgage servicers and auto lenders apply overpayments to principal by default, but borrowers should verify their statement or account settings to confirm extra cash is designated as a "principal-only prepayment."'
      },
      {
        question: 'What is a bi-weekly mortgage payment strategy?',
        answer: 'A bi-weekly strategy divides your monthly payment in half and pays every two weeks (26 half-payments = 13 full monthly payments per year). That single extra monthly payment per year can shave 4 to 6 years off a 30-year mortgage.'
      },
      {
        question: 'What is the difference between an amortizing loan and a balloon loan?',
        answer: 'An amortizing loan gradually pays off the entire balance by maturity. A balloon loan features smaller periodic payments based on a long amortization schedule, but requires a single massive lump-sum payment of the remaining balance at the end of a shorter term.'
      }
    ],
    relatedToolSlug: 'loan-payment-calculator'
  },
  {
    id: 'debt-snowball-vs-debt-avalanche',
    slug: 'debt-snowball-vs-debt-avalanche',
    path: '/learn/debt-snowball-vs-debt-avalanche/',
    title: 'Debt Snowball vs. Debt Avalanche: Mathematical Payoff vs. Behavioral Psychology',
    metaDescription: 'Compare the Debt Snowball and Debt Avalanche methods with exact mathematical formulas, behavioral psychology insights, and a 3-account worked comparison.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Credit & Debt',
    summary: 'When tackling multiple credit cards and installment loans, choosing between the Debt Snowball (lowest balance first) and Debt Avalanche (highest APR first) dictates your timeline and interest savings. Explore the mathematical proof and behavioral trade-offs.',
    sections: [
      {
        heading: 'The multi-debt dilemma and the rollover mechanism',
        paragraphs: [
          'When managing multiple consumer obligations—such as revolving credit cards, auto loans, medical debt, and student financing—paying only the minimum required amounts across all accounts ensures you stay trapped in high-interest debt for decades.',
          'Both structured debt strategies rely on the same foundational engine: you make minimum payments on all accounts to protect your credit profile, concentrate all available extra cash on a single target account, and when that debt is extinguished, roll its entire payment into the next priority debt (the rollover or snowball effect).',
          'You can compare both strategies side-by-side using our interactive <a href="/debt-payoff-planner/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Debt Payoff Planner</a>.'
        ]
      },
      {
        heading: 'The Debt Snowball method: Behavioral psychology and quick wins',
        paragraphs: [
          'Popularized by personal finance author Dave Ramsey, the Debt Snowball method prioritizes debts strictly by outstanding balance, completely ignoring interest rates:',
          '1. List all active debts in ascending order from smallest balance to largest balance.',
          '2. Maintain mandatory minimum payments on every account except the smallest.',
          '3. Direct all extra monthly cash toward the smallest balance until it hits zero.',
          '4. Roll that paid-off account’s minimum payment plus extra cash into the next smallest balance.',
          'The core strength of the Snowball is behavioral economics: academic studies from Northwestern University and Harvard Business Review have shown that closing accounts early provides quick emotional reinforcement, reduces decision fatigue, and boosts commitment to long-term debt elimination.'
        ]
      },
      {
        heading: 'How to choose your Debt Snowball order',
        paragraphs: [
          'The Snowball order itself is simple — smallest balance first — but three decisions come up in practice. First, order strictly by balance, not by APR: a $400 store card goes before a $4,000 personal loan even if the loan’s rate is higher. Reordering by rate turns the plan into the Avalanche, which is a different method with different psychology.',
          'Second, use APR only as a tie-breaker. If two balances are within a few hundred dollars of each other, attack the higher-APR one first: you still get a quick win within a month or two of the same date, and you stop the faster-growing interest. The momentum cost is negligible because the payoff dates are nearly identical.',
          'Third, freeze the order and revisit it only when something material changes — a new debt, a lump sum such as a tax refund, or a balance that drops below another one after a few payments. Re-sorting the list every month invites second-guessing and stalls the plan; the order is a tool for momentum, not a ranking to perfect.'
        ]
      },
      {
        heading: 'The Debt Avalanche method: Mathematical optimization',
        paragraphs: [
          'The Debt Avalanche (also known as debt stacking) prioritizes debts strictly by Annual Percentage Rate (APR) from highest to lowest, regardless of balance size:',
          '1. List all active debts in descending order from highest APR to lowest APR.',
          '2. Maintain minimum payments on all accounts except the highest-APR debt.',
          '3. Channel all extra monthly cashflow into the account with the highest interest rate.',
          '4. Once cleared, roll the entire monthly allocation into the debt with the next highest APR.',
          'Mathematically, the Avalanche is unconditionally optimal: because it targets the fastest-growing compound interest first, it guarantees the lowest possible total interest expense and the fastest theoretical debt freedom date.'
        ]
      },
      {
        heading: 'Worked comparison: 3-debt household scenario',
        paragraphs: [
          'To see how the strategies diverge in practice, consider a household with $13,500 across three debts and a total monthly repayment budget of $540.00 ($340 in total minimums + $200 extra cash).'
        ],
        exampleBox: {
          title: '3-Account Household Repayment Comparison ($540/mo Total Budget)',
          details: [
            'Debt A: $1,500 Credit Card at 24.0% APR (Minimum Payment: $45.00).',
            'Debt B: $4,000 Personal Loan at 14.0% APR (Minimum Payment: $115.00).',
            'Debt C: $8,000 Auto Loan at 6.0% APR (Minimum Payment: $180.00).',
            'Total Budget: $540.00 per month ($340.00 mandatory minimums + $200.00 extra cash).',
            'Aligned Sequence: Because Debt A happens to have both the smallest balance ($1,500) and the highest rate (24%), both Snowball and Avalanche execute identical ordering: Debt A → Debt B → Debt C.',
            'Payoff Milestones: Debt A is retired in Month 7 ($116.63 interest). Debt B is retired in Month 18 ($533.86 interest). Debt C is cleared in Month 28 ($744.63 interest). Entire household is debt-free in 28 months with $1,395.12 total lifetime interest.',
            'Divergent Scenario Comparison: In portfolios where the highest-rate debt has a larger balance (e.g. $2k @ 8%, $5k @ 22%, $9k @ 5% with $250 extra/mo), Avalanche eliminates the 22% balance first, finishing in 29 months and paying $1,700.42 interest, whereas Snowball takes 30 months and pays $2,006.64 interest (Avalanche saves $306.22 and 1 full month).'
          ]
        }
      },
      {
        heading: 'The hybrid strategy: Balancing psychology with mathematics',
        paragraphs: [
          'Many financial planners recommend a pragmatic hybrid approach: if you have one or two small nuisance debts (such as a $300 store credit card or a $500 medical bill), pay them off first using the Snowball method to claim immediate psychological wins and simplify your monthly budgeting.',
          'Once those minor debts are cleared, immediately switch to the Debt Avalanche to tackle high-rate credit card balances (20%+) with ruthless mathematical efficiency. You can evaluate high-APR finance charges with our <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a>, and see how those charges are built up step by step in our guide on <a href="/learn/how-to-calculate-apr-on-a-credit-card/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">how to calculate APR on a credit card</a>.'
        ]
      },
      {
        heading: 'Essential execution rules: Buffers and avoiding new debt',
        paragraphs: [
          'Regardless of whether you choose the Snowball or Avalanche, two behavioral guardrails are required for success:',
          '1. Establish a Starter Emergency Buffer: Maintain a liquid emergency reserve of $1,000 to $2,500 in a high-yield savings account before aggressively accelerating debt payoff. Without a cash buffer, an unexpected car repair or medical co-pay will force you back into high-APR credit card debt.',
          '2. Freeze New Charges: Pause all new credit card spending on active repayment accounts to preserve your interest calculation roadmap and restore your interest-free grace period.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Which method saves more money: Debt Snowball or Debt Avalanche?',
        answer: 'The Debt Avalanche always saves more money. By attacking the highest Annual Percentage Rate (APR) first, you eliminate the fastest-growing compound finance charges, minimizing the total dollars paid over your repayment journey.'
      },
      {
        question: 'Why do so many people succeed with the Debt Snowball?',
        answer: 'Debt repayment is fundamentally behavioral. The Snowball delivers rapid psychological wins by completely eliminating accounts early on. This creates emotional momentum, reduces financial stress, and helps borrowers stay disciplined.'
      },
      {
        question: 'What is the debt rollover effect (the snowball effect)?',
        answer: 'When an account is paid off, you do not absorb that freed-up money back into your lifestyle. Instead, you roll that debt’s full payment into the next target debt, creating an ever-expanding monthly payoff force.'
      },
      {
        question: 'Can I switch from Debt Snowball to Debt Avalanche midway through?',
        answer: 'Yes. Many people start with the Snowball to eliminate 1 or 2 small nagging debts for quick psychological momentum, then switch to the Avalanche to attack larger high-interest credit card balances.'
      },
      {
        question: 'Should I prioritize 0% promotional balance transfer debt first?',
        answer: 'If you have debt on a 0% promotional APR card, verify when the promotional window expires. If the rate jumps to 24%+ upon expiration or carries deferred interest rules, prioritize paying it off before the promotional deadline.'
      },
      {
        question: 'What happens if my monthly payment does not cover the interest charged?',
        answer: 'If your payment is lower than the monthly interest charge, the loan enters negative amortization. Unpaid interest is added to your principal balance, causing your debt to grow despite making payments.'
      }
    ],
    relatedToolSlug: 'debt-payoff-planner'
  },
  {
    id: 'how-to-calculate-break-even-point',
    slug: 'how-to-calculate-break-even-point',
    path: '/learn/how-to-calculate-break-even-point/',
    title: 'How to Calculate Break-Even Point: Formulas, Margin & Business Examples',
    seoTitle: 'How to Calculate Break-Even Point',
    metaDescription: 'Learn how to calculate your break-even point in units and revenue, find your contribution margin, and work out target profit and margin of safety.',
    readTime: '7 min read',
    lastReviewed: 'November 2026',
    category: 'Business Finance',
    summary: 'Knowing exactly when your business transitions from operating at a loss to generating pure profit is foundational for pricing, budgeting, and risk mitigation. Master Cost-Volume-Profit (CVP) analysis and break-even calculations.',
    sections: [
      {
        heading: 'What is the break-even point in business?',
        paragraphs: [
          'The break-even point is the critical milestone where total business revenue exactly equals total operational costs. At break-even, your net operating income is exactly $0.00: your enterprise is neither losing money nor generating profit.',
          'Understanding break-even analysis—often called Cost-Volume-Profit (CVP) analysis—allows business owners, startups, and product managers to determine whether a pricing model is viable, how many units must be sold to cover overhead, and how much sales can drop before the business begins hemorrhaging cash.',
          'You can run live scenarios and sensitivity tests using our <a href="/break-even-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Business Break-Even Calculator</a>.'
        ]
      },
      {
        heading: 'Categorizing expenses: Fixed vs. variable costs',
        paragraphs: [
          'The foundation of break-even analysis requires separating all company expenditures into two distinct categories based on how they behave relative to production and sales volume:',
          '1. <strong class="text-[#0F172A]">Fixed Costs (Overhead):</strong> Expenditures that remain constant over a specific operating period regardless of whether you sell zero units or 10,000 units. Examples include commercial lease rent, executive and salaried payroll, general liability insurance, software subscriptions, and equipment depreciation.',
          '2. <strong class="text-[#0F172A]">Variable Costs (Per-Unit):</strong> Expenses that scale directly and proportionally with each unit manufactured or service rendered. Examples include raw materials, packaging, direct assembly labor, merchant payment processing fees (e.g., 2.9% + $0.30 per swipe), customer shipping, and sales commission payouts (which you can model with our <a href="/commission-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Commission Calculator</a>).'
        ]
      },
      {
        heading: 'Fixed vs. variable costs: The hoodie example side by side',
        paragraphs: [
          'The split only works if every cost lands in the right bucket. Here is the same hoodie business from the worked example below, with each cost classified:',
          'Fixed costs do not move when you sell one more hoodie; variable costs do. That is the whole reason the break-even formula divides fixed costs by the per-unit margin: each sale contributes its margin toward the fixed pile, and the business breaks even the moment the pile is covered.'
        ],
        tableHtml: '<table class="w-full text-sm text-left border border-[#E4E9F0] rounded-xl overflow-hidden"><thead><tr class="bg-[#F7F9FC] text-[#172033]"><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Cost</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Type</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Amount</th></tr></thead><tbody class="text-[#667085]"><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">Warehouse rent, marketing software, team salaries</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Fixed</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$26,000 / month</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">Manufacturing</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Variable</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$18.00 / hoodie</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">Packaging</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Variable</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$3.00 / hoodie</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">Shipping</td><td class="px-4 py-2 border-b border-[#E4E9F0]">Variable</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$5.00 / hoodie</td></tr><tr><td class="px-4 py-2">Merchant fee</td><td class="px-4 py-2">Variable</td><td class="px-4 py-2 text-right">$2.00 / hoodie</td></tr></tbody></table>'
      },
      {
        heading: 'Unit contribution margin and contribution margin ratio',
        paragraphs: [
          'The <strong class="text-[#0F172A]">Unit Contribution Margin (CM)</strong> is the dollar amount that remains from each sale after deducting its individual variable cost. This remaining capital "contributes" directly toward paying off your fixed overhead expenses.',
          'Once total fixed overhead is 100% paid off, every subsequent dollar of contribution margin flows directly into operating net profit.',
          'The <strong class="text-[#0F172A]">Contribution Margin Ratio (CMR)</strong> expresses this margin as a percentage of the selling price, showing what percentage of every gross dollar received is available to service fixed costs and generate profit.'
        ],
        formulaBox: 'Unit Contribution Margin (CM) = Selling Price (P) − Variable Cost Per Unit (V)\nContribution Margin Ratio (CMR) = CM ÷ Selling Price (P)'
      },
      {
        heading: 'The break-even formulas: Units and dollar revenue',
        paragraphs: [
          'To calculate how many physical units or service packages you must sell to break even, divide your total fixed overhead expenses by your unit contribution margin.',
          'To calculate the dollar sales volume required to break even, divide your total fixed expenses by your Contribution Margin Ratio (CMR), or multiply break-even units by your selling price:'
        ],
        formulaBox: 'Break-Even Units (Q) = Total Fixed Overhead ÷ Unit Contribution Margin\nBreak-Even Sales Revenue ($) = Total Fixed Overhead ÷ Contribution Margin Ratio (CMR)'
      },
      {
        heading: 'Beyond break-even: Target profit and margin of safety',
        paragraphs: [
          'Most businesses operate to produce an attractive return on capital, not merely to break even. You can modify the break-even formula to calculate the exact sales volume needed to generate a specific dollar profit target:',
          'Furthermore, calculating your <strong class="text-[#0F172A]">Margin of Safety</strong> reveals your risk buffer. It measures the percentage by which your actual or expected sales can plummet before your company slips into operating losses:',
          'Once sales pass break-even, every extra unit adds its full contribution margin to profit. To judge whether the whole venture was worth the capital it tied up, work out its <a href="/learn/how-to-calculate-roi/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">return on investment (ROI)</a>.'
        ],
        formulaBox: 'Required Units for Target Profit = (Fixed Costs + Target Profit) ÷ Unit Contribution Margin\nMargin of Safety ($) = Expected Sales Revenue − Break-Even Revenue\nMargin of Safety (%) = (Margin of Safety in Dollars ÷ Expected Sales Revenue) × 100'
      },
      {
        heading: 'Comprehensive worked example: Direct-to-Consumer e-commerce',
        paragraphs: [
          'Let us review an illustrative direct-to-consumer apparel brand manufacturing organic cotton hoodies:'
        ],
        exampleBox: {
          title: 'E-Commerce Apparel Break-Even Walkthrough',
          details: [
            'Retail Selling Price (P): $80.00 per hoodie.',
            'Variable Cost (V): $28.00 per hoodie ($18 manufacturing + $3 packaging + $5 shipping + $2 merchant fee).',
            'Unit Contribution Margin = $80.00 − $28.00 = $52.00 per hoodie.',
            'Contribution Margin Ratio (CMR) = $52.00 ÷ $80.00 = 65.0%.',
            'Monthly Fixed Overhead (warehouse rent, marketing software, team salaries): $26,000.00.',
            'Break-Even Units = $26,000 ÷ $52.00 = 500 hoodies per month.',
            'Break-Even Revenue = 500 hoodies × $80.00 = $40,000.00 per month.',
            'Target Profit of $13,000/mo: Required Units = ($26,000 + $13,000) ÷ $52.00 = 750 hoodies ($60,000 revenue).',
            'If projected sales are 800 hoodies ($64,000), Margin of Safety = 300 hoodies ($24,000 or 37.5%). Sales can drop 37.5% before losing money.'
          ]
        }
      },
      {
        heading: 'Worked example: A service business',
        paragraphs: [
          'Break-even analysis works exactly the same way for services — the "unit" is simply a billable hour instead of a physical product. Consider a freelance consultant:'
        ],
        exampleBox: {
          title: 'Consulting Break-Even Walkthrough',
          details: [
            'Hourly Rate (P): $120.00 per billable hour.',
            'Variable Cost (V): $30.00 per hour (subcontracted research support and per-project software licences).',
            'Unit Contribution Margin = $120.00 − $30.00 = $90.00 per hour.',
            'Contribution Margin Ratio (CMR) = $90.00 ÷ $120.00 = 75.0%.',
            'Monthly Fixed Overhead (office rent, insurance, subscriptions): $4,800.00.',
            'Break-Even Hours = $4,800 ÷ $90.00 = 53.33 hours, rounded up to 54 billable hours per month.',
            'Break-Even Revenue = 54 hours × $120.00 = $6,480.00 per month.',
            'Target Profit of $2,700/mo: Required Hours = ($4,800 + $2,700) ÷ $90.00 = 83.33, rounded up to 84 hours ($10,080 revenue).',
            'If 100 hours are billed ($12,000), expected profit = (100 × $90.00) − $4,800 = $4,200.00. Margin of Safety = 46 hours ($5,520 or 46.0%).'
          ]
        }
      },
      {
        heading: 'Reading the break-even chart',
        paragraphs: [
          'The chart below plots the hoodie example: the revenue line rises $80 for every hoodie sold, while the total-cost line starts at $26,000 (fixed costs, before a single sale) and rises only $28 per hoodie. The two lines cross at 500 hoodies and $40,000 — the break-even point.',
          'Left of the crossing, total cost sits above revenue and the business loses money. Right of it, revenue pulls ahead and each additional hoodie adds its full $52 contribution margin to profit: at 800 hoodies the monthly profit is $15,600.'
        ],
        chart: 'break-even-hoodie'
      },
      {
        heading: 'Limitations: What break-even analysis assumes',
        paragraphs: [
          'Break-even analysis is a planning model, not a promise. It assumes a single product (or a stable sales mix that never changes), a constant selling price, and a constant variable cost per unit no matter how many units you sell.',
          'It also assumes fixed costs stay flat over the relevant range. In reality, fixed costs move in steps: hiring another salaried employee or renting a second warehouse jumps the fixed pile overnight, and the old break-even point stops applying the moment it does.',
          'Finally, it assumes everything produced is sold (no inventory build-up) and it ignores taxes, financing costs, and the fact that cutting prices to sell more usually changes demand. Treat the break-even point as the minimum viable target, then stress-test it: what happens if the price drops 10%, or variable costs rise 10%? Our <a href="/break-even-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Business Break-Even Calculator</a> runs those scenarios in seconds.'
        ]
      },
      {
        heading: 'Break-even in Excel or Google Sheets',
        paragraphs: [
          'You can build the same model in a spreadsheet in under a minute. Put fixed costs in cell A1, selling price in B1, variable cost in C1, target profit in D1, and expected units in E1, then use these formulas:',
          'Break-even units: =A1/(B1-C1). Break-even revenue: =A1/((B1-C1)/B1). Required units for a target profit: =(A1+D1)/(B1-C1). Margin of safety: =(E1-A1/(B1-C1))/E1, formatted as a percentage. Because physical units cannot be fractional, round the break-even units up with =CEILING(A1/(B1-C1),1).'
        ]
      },
    ],
    faqs: [
      {
        question: 'Why must break-even units be rounded up for physical products?',
        answer: 'You cannot manufacture or retail a fraction of a physical product. If a calculation yields 412.3 units, selling only 412 leaves 0.3 units of contribution margin unpaid — at the $52 margin in the hoodie example in this guide, that is 0.3 × $52 = $15.60 of fixed costs still uncovered. In general, the shortfall equals the fractional part of the break-even quantity multiplied by your unit contribution margin. You must sell 413 full units to achieve true zero-loss profitability.'
      },
      {
        question: 'What happens if variable costs exceed the selling price?',
        answer: 'If variable cost per unit is greater than selling price, your contribution margin is negative. In this situation, every additional unit sold increases your operational loss, and breaking even is mathematically impossible without raising prices or drastically reducing direct production costs.'
      },
      {
        question: 'How do price discounts or sales promotions affect break-even?',
        answer: 'Discounts reduce your selling price without reducing variable costs, which shrinks your unit contribution margin. Consequently, a small discount often requires a disproportionately massive surge in sales volume just to maintain the same total dollar profit.'
      },
      {
        question: 'What is a healthy Margin of Safety for a small business?',
        answer: 'While acceptable safety margins vary by industry, a margin of safety between 20% and 30% is widely considered healthy for small businesses. A margin below 10% signals severe vulnerability to unexpected demand shocks, supplier price increases, or macroeconomic downturns.'
      },
      {
        question: 'How does break-even analysis assist in setting prices?',
        answer: 'By testing multiple hypothetical price points against fixed overhead and variable costs, business owners can determine whether the required sales volume at each price is realistically achievable given market size and customer demand.'
      },
      {
        question: 'What is the relationship between break-even and Return on Investment (ROI)?',
        answer: 'Break-even marks the threshold where net profit equals zero (ROI = 0%). Once sales surpass break-even, cumulative net profits begin accumulating, allowing you to calculate your venture’s overall return on capital using our <a href="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">ROI Calculator</a>.'
      }
    ],
    relatedToolSlug: 'break-even-calculator'
  },
  {
    id: 'how-to-calculate-apr-on-a-credit-card',
    slug: 'how-to-calculate-apr-on-a-credit-card',
    path: '/learn/how-to-calculate-apr-on-a-credit-card/',
    title: 'How to Calculate APR on a Credit Card: Daily Rate & Monthly Interest',
    seoTitle: 'How to Calculate APR on a Credit Card',
    metaDescription: 'Learn how to calculate APR on a credit card: convert APR to a daily rate, work out monthly interest from your average daily balance, and model your payoff.',
    readTime: '8 min read',
    lastReviewed: 'November 2026',
    category: 'Credit & Debt',
    summary: 'Credit card interest is charged a little at a time, every day — not once a year. Here is how to turn your card’s APR into a daily rate, work out exactly what one month of interest costs, and see how long a balance takes to pay off.',
    sections: [
      {
        heading: 'What APR means on a credit card',
        paragraphs: [
          'The Annual Percentage Rate (APR) on a credit card is the yearly cost of borrowing, expressed as a percentage of the balance you carry. If your card’s purchase APR is 24%, carrying a $4,000 balance for a full year at that rate would cost roughly $960 in interest — but issuers never charge it as one annual lump sum. Instead, they slice it into a small daily charge applied to your balance every day of the billing cycle.',
          'APR only bites on a balance you carry past the due date. If you pay your full statement balance by the due date every month, the card’s grace period (typically 21 to 25 days) means new purchases accrue no interest at all — your APR is irrelevant that month. The moment you carry even $1 past the due date, interest starts accruing daily on the unpaid balance.',
          'You can model any balance, APR and payment with our free <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a>.'
        ]
      },
      {
        heading: 'Step 1: Convert APR to a daily periodic rate',
        paragraphs: [
          'Card issuers divide your APR by the number of days in the year to get the daily periodic rate — the percentage charged on your balance each day. Most issuers use 365 days; some cardholder agreements use 360.',
          'At 24% APR the daily rate is only 0.0658% per day, which sounds tiny — but on a $4,000 balance it is $2.63 of interest every single day, and it keeps charging until the balance is gone.'
        ],
        formulaBox: 'Daily Periodic Rate (DPR) = APR ÷ 365\nAt 24% APR: DPR = 24% ÷ 365 = 0.0658% per day\nDaily interest on a $4,000 balance = $4,000 × 0.0658% = $2.63 per day'
      },
      {
        heading: 'Step 2: Work out one month’s interest from your average daily balance',
        paragraphs: [
          'Issuers multiply your average daily balance by the daily periodic rate and by the number of days in the billing cycle. If your balance barely moves during the month, the shortcut is to divide the APR by 12: one month’s interest on a steady $4,000 balance at 24% APR is $80.00.',
          'The two methods differ slightly because a calendar month is not exactly one-twelfth of a year: the daily-rate method on a 30-day cycle gives $2.63 × 30 = $78.90, while the APR ÷ 12 shortcut (which treats a month as 365 ÷ 12 ≈ 30.42 days) gives $80.00. The calculator on this site uses the APR ÷ 12 monthly approximation, and your statement will show the exact daily-balance figure.'
        ],
        formulaBox: 'Monthly Interest = Average Daily Balance × (APR ÷ 365) × Days in Billing Cycle\nSteady-balance shortcut: Monthly Interest = Balance × (APR ÷ 12)\nAt $4,000 and 24% APR: $4,000 × (24% ÷ 12) = $80.00 for one month'
      },
      {
        heading: 'How to calculate the daily interest rate from APR',
        paragraphs: [
          'Two conversions cover almost every APR calculation. The daily interest rate is the APR divided by 365, and the monthly interest rate is the APR divided by 12. On a card charging 24% APR, that is a daily rate of 24% ÷ 365 = 0.0658% per day and a monthly rate of 24% ÷ 12 = 2% per month.',
          'The conversions also run backwards. If you know the monthly rate, the nominal APR is the monthly rate multiplied by 12: a card charging 2% per month carries a 24% nominal APR. If interest compounds monthly, the effective annual rate is higher, because each month’s interest itself earns interest: (1 + 2%)^12 − 1 = 26.82%. That gap is why a balance left untouched for a year grows by more than the APR alone suggests.'
        ],
        formulaBox: 'Daily interest rate = APR ÷ 365\nMonthly interest rate = APR ÷ 12\nNominal APR = monthly interest rate × 12\nEffective annual rate = (1 + monthly rate)^12 − 1\nAt 24% APR: daily 0.0658%, monthly 2%; 2% monthly = 24% nominal APR, 26.82% effective'
      },
      {
        heading: 'Worked example: Paying off $4,000 at 24% APR',
        paragraphs: [
          'Here is the full picture for a $4,000 balance at 24% APR with a fixed $200 payment every month:'
        ],
        exampleBox: {
          title: '$4,000 Balance at 24% APR, $200 per Month',
          details: [
            'Daily periodic rate: 24% ÷ 365 = 0.0658% per day — $2.63 of interest per day on the starting balance.',
            'First month’s interest: $4,000 × (24% ÷ 12) = $80.00, so $120.00 of the first $200 payment reduces the balance and $80.00 goes to interest.',
            'Payoff time: 26 months (2 years and 2 months) of $200 payments.',
            'Total interest paid: $1,159.49 — on top of the $4,000 borrowed, for a total of $5,159.49.',
            'The balance falls slowly at first because $80 of every early $200 payment is interest. Raising the payment is the fastest way to cut the total: model your own numbers with our <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a>.'
          ]
        }
      },
      {
        heading: 'How to find your APR',
        paragraphs: [
          'Your APR is printed on every monthly statement, usually in a box labelled “Interest Charge Calculation” or “Annual Percentage Rate”, and in your issuer’s website or app under account details, rates, or pricing. Check the cardholder agreement if you cannot find it there.',
          'Look for three different APRs, not one: the purchase APR (what this guide covers), the cash advance APR (usually higher, with no grace period — interest starts the day you withdraw cash), and the penalty APR (a much higher rate the issuer can apply after a late payment). Balance-transfer and introductory 0% APR offers are separate promotional rates with an expiry date — know when yours ends, because the balance reverts to the standard purchase APR overnight.'
        ]
      },
      {
        heading: 'How to calculate APR interest in Excel or Google Sheets',
        paragraphs: [
          'Put the APR as a percentage in cell A1 (for example 24%) and the balance in B1 ($4,000). The daily periodic rate is =A1/365, which gives 0.0658%. One month’s interest is =B1*A1/12, which gives $80.00. For a 30-day cycle using the daily rate, use =B1*(A1/365)*30, which gives $78.90.',
          'To model a full payoff in a spreadsheet, repeat the monthly step down the rows: each month’s interest is the remaining balance × APR ÷ 12, and the balance falls by the payment minus that interest. Our <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a> runs that whole schedule for you.'
        ]
      },
      {
        heading: 'APR vs. interest rate: the one-line difference',
        paragraphs: [
          'On a credit card with no upfront fees, the APR is the interest rate — there is nothing else to fold in. On a mortgage or auto loan, the APR is higher than the interest rate because it also spreads origination fees, points and other lender charges over the life of the loan. The full comparison, including why mortgage APR almost always exceeds the stated rate, is in our <a href="/learn/apr-vs-interest-rate/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APR vs. Interest Rate guide</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How do I calculate APR on a credit card balance?',
        answer: 'Multiply your average daily balance by the daily periodic rate (your APR divided by 365) and by the number of days in the billing cycle. For a steady balance, the shortcut is balance × APR ÷ 12: a $4,000 balance at 24% APR costs $80.00 of interest for one month.'
      },
      {
        question: 'How do I find my APR?',
        answer: 'Check your monthly statement (the APR is shown in the interest-charge section), your issuer’s website or app under account details or rates, or your cardholder agreement. Remember to check the purchase APR separately from the cash advance APR and any penalty APR.'
      },
      {
        question: 'How do I convert APR to a daily rate?',
        answer: 'Divide the APR by 365 (some cardholder agreements use 360). At 24% APR the daily periodic rate is 24% ÷ 365 = 0.0658% per day. On a $4,000 balance that is $2.63 of interest per day.'
      },
      {
        question: 'How do I calculate my monthly APR payment?',
        answer: 'First work out the interest part: balance × APR ÷ 12. On $4,000 at 24% APR that is $80.00 a month. Your payment must be larger than the monthly interest or the balance will grow instead of shrinking. A fixed $200 payment on that balance pays it off in 26 months with $1,159.49 of total interest.'
      },
      {
        question: 'Is the APR on my credit card the same as the interest rate?',
        answer: 'For card purchases, yes — with no upfront fees to fold in, the APR is the interest rate. The two diverge on instalment loans such as mortgages, where the APR is higher because it includes origination fees and points. See our <a href="/learn/apr-vs-interest-rate/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APR vs. Interest Rate guide</a> for the full comparison.'
      },
      {
        question: 'What is the purchase rate on a credit card, and how is it different from APR?',
        answer: 'The purchase rate — usually called the purchase APR — is the interest rate your card charges on new purchases. A card can carry several APRs at once: one for purchases, a different one for balance transfers, another for cash advances, and a penalty APR if you pay late. The APR is the broader cost measure: for purchases it is the purchase interest rate plus any mandatory fees folded in, so on a card with an annual fee the APR sits above the purchase rate, while on a no-fee card the two are the same number for purchases.'
      },
      {
        question: 'How can I avoid paying credit card APR interest?',
        answer: 'Pay your full statement balance by the due date every month. That keeps you inside the interest-free grace period (typically 21 to 25 days) on new purchases, so no interest accrues at all. Paying only the minimum keeps the grace period off and lets daily interest compound on the remaining balance.'
      }
    ],
    relatedToolSlug: 'credit-card-apr-calculator'
  },
  {
    id: 'how-to-calculate-a-loan-payment',
    slug: 'how-to-calculate-a-loan-payment',
    path: '/learn/how-to-calculate-a-loan-payment/',
    title: 'How to Calculate a Loan Payment: Formula, By-Hand Example & Excel PMT',
    seoTitle: 'How to Calculate a Loan Payment',
    metaDescription: 'Learn how to calculate a loan payment by hand with the monthly payment formula, a worked $20,000 example, a mortgage schedule, and the Excel PMT function.',
    readTime: '6 min read',
    lastReviewed: 'November 2026',
    category: 'Credit & Debt',
    summary: 'Every fixed-rate loan payment — auto loan, personal loan or mortgage — comes from one formula. Here it is in plain words, worked by hand on a $20,000 loan, checked against a $300,000 mortgage schedule, and repeated in Excel.',
    sections: [
      {
        heading: 'The monthly loan payment formula, in plain words',
        paragraphs: [
          'A fixed-rate loan payment has to do two jobs at once: cover the interest that accrues each month and retire the principal by the final payment. The standard formula finds the single fixed amount that does both exactly. It needs just three inputs: the principal you borrow (P), the monthly interest rate (r — your APR divided by 12), and the number of monthly payments (n).',
          'The (1 + r)^n term is the compound growth factor: it measures how much $1 would grow if it compounded monthly for the whole term. The formula uses it to spread the principal evenly across all payments while accounting for interest compounding along the way.',
          'You can skip the arithmetic and model any loan instantly with our free <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a>.'
        ],
        formulaBox: 'M = P × [r(1 + r)^n ÷ ((1 + r)^n − 1)]\nwhere r = APR ÷ 12 ÷ 100 and n = number of monthly payments\nM = monthly payment, P = principal borrowed'
      },
      {
        heading: 'Worked example: $20,000 at 6% for 5 years, by hand',
        paragraphs: [
          'Follow the formula one step at a time for a $20,000 loan at 6% APR over 5 years:'
        ],
        exampleBox: {
          title: '$20,000 Loan at 6% APR, 5 Years — Step by Step',
          details: [
            'Principal P = $20,000.00; APR 6%; term 5 years = 60 monthly payments (n = 60).',
            'Monthly rate r = 6% ÷ 12 = 0.5% = 0.005.',
            'Growth factor (1 + r)^n = (1.005)^60 = 1.34885.',
            'Numerator: r × (1 + r)^n = 0.005 × 1.34885 = 0.00674425.',
            'Denominator: (1 + r)^n − 1 = 1.34885 − 1 = 0.34885.',
            'Monthly payment M = $20,000 × (0.00674425 ÷ 0.34885) = $386.66 per month.',
            'Total paid over 5 years: $23,199.36, of which $3,199.36 is interest (60 payments; the exact payment is $386.6560, shown rounded as $386.66).'
          ]
        }
      },
      {
        heading: 'Worked example: $300,000 mortgage at 6.5% for 30 years',
        paragraphs: [
          'The same formula prices a mortgage. A $300,000 loan at 6.50% APR over 30 years (360 payments, r = 0.065 ÷ 12 = 0.0054167) needs a fixed payment of $1,896.20 per month. Watch how little of the first payments touches the principal — and how the split shifts:',
          'Month 3’s displayed starting balance reads $299,456.12, one cent below Month 2’s displayed ending balance of $299,456.13: each row’s figures are rounded to cents independently, and the engine keeps full precision underneath, so the schedule still reconciles to the cent.'
        ],
        tableHtml: '<table class="w-full text-sm text-left border border-[#E4E9F0] rounded-xl overflow-hidden"><thead><tr class="bg-[#F7F9FC] text-[#172033]"><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0]">Month</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Starting balance</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Interest</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Principal</th><th class="px-4 py-2.5 font-bold border-b border-[#E4E9F0] text-right">Ending balance</th></tr></thead><tbody class="text-[#667085]"><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">1</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$300,000.00</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$1,625.00</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$271.20</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$299,728.80</td></tr><tr><td class="px-4 py-2 border-b border-[#E4E9F0]">2</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$299,728.80</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$1,623.53</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$272.67</td><td class="px-4 py-2 border-b border-[#E4E9F0] text-right">$299,456.13</td></tr><tr><td class="px-4 py-2">3</td><td class="px-4 py-2 text-right">$299,456.12</td><td class="px-4 py-2 text-right">$1,622.05</td><td class="px-4 py-2 text-right">$274.15</td><td class="px-4 py-2 text-right">$299,181.97</td></tr></tbody></table>'
      },
      {
        heading: 'What extra payments do to your loan',
        paragraphs: [
          'Because each month’s interest is charged on the remaining balance, every extra dollar you pay goes straight to principal — and a smaller balance means less interest next month, so more of the following payment attacks principal too. The effect compounds.',
          'On the $300,000 mortgage above, adding an extra $250.00 per month toward principal from day one ($2,146.20 total per month) retires the loan in 262 months — 21 years and 10 months, over 8 years early — and saves $120,336.94 in lifetime interest, cutting total interest from $382,633.47 to $262,296.53. See the full trajectory, including the month principal finally overtakes interest, in our <a href="/learn/how-loan-amortization-works/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">loan amortization guide</a>.'
        ]
      },
      {
        heading: 'How to calculate a loan payment in Excel or Google Sheets',
        paragraphs: [
          'The PMT function is the same formula in one cell: =PMT(rate, nper, pv). For the mortgage above, =PMT(6.5%/12,360,-300000) returns $1,896.20. For the $20,000 example, =PMT(6%/12,60,-20000) returns $386.66. Enter the principal as a negative number so the result comes out positive.',
          'The three arguments are the monthly rate (APR ÷ 12), the number of payments, and the principal. Change any one of them to see the payment move — a longer term lowers the payment but raises total interest, which is why the cheapest monthly payment is rarely the cheapest loan.'
        ]
      },
      {
        heading: 'What will my loan payment be? The three levers',
        paragraphs: [
          'Your payment moves with three levers. A bigger principal raises the payment roughly in proportion. A higher rate raises the payment and, more importantly, raises the total interest far faster than the payment itself. A longer term lowers the monthly payment — stretching the $20,000 loan above from 5 years to a longer term would cut the $386.66 payment — but you pay interest for more months, so the total cost climbs steeply.',
          'Before signing, run all three levers through our <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a> and compare the total interest, not just the monthly figure. And check <a href="/learn/how-loan-amortization-works/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">how loan amortization works</a> to see why early payments barely dent the balance.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is the formula to calculate a monthly loan payment?',
        answer: 'M = P × [r(1 + r)^n ÷ ((1 + r)^n − 1)], where P is the principal, r is the monthly interest rate (APR ÷ 12 ÷ 100) and n is the number of monthly payments. In Excel or Google Sheets the same calculation is =PMT(APR/12, n, -P).'
      },
      {
        question: 'How do I calculate a loan payment by hand?',
        answer: 'Divide the APR by 12 to get the monthly rate r, multiply the term in years by 12 to get n, work out (1 + r)^n, then apply M = P × [r(1 + r)^n ÷ ((1 + r)^n − 1)]. For $20,000 at 6% over 5 years: r = 0.005, n = 60, (1.005)^60 = 1.34885, and M = $20,000 × (0.00674425 ÷ 0.34885) = $386.66 per month.'
      },
      {
        question: 'What will my loan payment be on $20,000?',
        answer: 'At 6% APR over 5 years (60 payments) it is $386.66 per month, with $3,199.36 of total interest on top of the $20,000 borrowed. Your payment will differ if your rate or term differs — run your own figures through our <a href="/loan-payment-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Loan Payment Calculator</a>.'
      },
      {
        question: 'How do I calculate a loan payment in Excel?',
        answer: 'Use =PMT(rate, nper, pv) with the monthly rate first: =PMT(6.5%/12,360,-300000) returns $1,896.20 for a $300,000 mortgage at 6.5% over 30 years, and =PMT(6%/12,60,-20000) returns $386.66 for a $20,000 loan at 6% over 5 years. Enter the principal as a negative number so the payment comes out positive.'
      },
      {
        question: 'Does a longer loan term lower my monthly payment?',
        answer: 'Yes — spreading the same principal over more payments shrinks each one. But you pay interest for more months, so the total interest rises steeply. Always compare total interest, not just the monthly payment, before choosing a longer term.'
      },
      {
        question: 'How much does paying extra each month save?',
        answer: 'On a $300,000 mortgage at 6.5% over 30 years, an extra $250 per month retires the loan in 262 months instead of 360 — over 8 years early — and saves $120,336.94 in lifetime interest. Extra payments go 100% to principal (on loans with no prepayment penalty), so the saving compounds month after month.'
      }
    ],
    relatedToolSlug: 'loan-payment-calculator'
  },
  {
    id: 'how-to-calculate-average-stock-price-after-selling',
    slug: 'how-to-calculate-average-stock-price-after-selling',
    path: '/learn/how-to-calculate-average-stock-price-after-selling/',
    title: 'How to Calculate Average Stock Price After Selling Shares',
    seoTitle: 'Average Stock Price After Selling',
    metaDescription: 'Learn how to calculate your average stock price after selling shares: selling does not change the average cost of the shares you still own.',
    readTime: '5 min read',
    lastReviewed: 'November 2026',
    category: 'Investing',
    summary: 'You bought shares at two different prices, then sold some. What is your average price now? The answer surprises most investors: selling changes nothing — the shares you still own keep exactly the average they had before the sale.',
    sections: [
      {
        heading: 'The short answer: selling does not change your average',
        paragraphs: [
          'Your average stock price is computed from your purchases only: total cash spent buying shares divided by the number of shares bought. A sale does not add a purchase, so it cannot enter that calculation. Selling removes shares from your position, but the shares that remain were bought at the same prices as before — so their average is unchanged.',
          'Think of it this way: the average describes what you paid for the shares you hold. Selling some of them does not rewrite what you paid for the rest. What the sale does change is your remaining cost basis in dollars (fewer shares × the same average) and your realised gain or loss on the shares you sold.',
          'You can see this in your brokerage app: sell part of a position and the average cost per share shown for the remaining shares does not move. It only moves when you buy more shares — a new purchase blends into the average at its own price, which is exactly what our <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</a> models.'
        ]
      },
      {
        heading: 'Worked example: Buy 100 at $50, 50 at $40, sell 50',
        paragraphs: [
          'Walk through the numbers once and the rule sticks:'
        ],
        exampleBox: {
          title: 'Average Price Before and After Selling 50 Shares',
          details: [
            'Lot 1: 100 shares at $50.00 = $5,000.00.',
            'Lot 2: 50 shares at $40.00 = $2,000.00.',
            'Total cost $7,000.00 for 150 shares; average stock price = $7,000.00 ÷ 150 = $46.67 per share.',
            'Sell 50 shares: the 100 shares you still own still average $46.67 per share — the sale does not move it.',
            'Remaining cost basis: 100 shares × $46.67 = $4,666.67.',
            'The 50 shares you sold carried $2,333.33 of cost basis with them (50 × $46.67). $4,666.67 + $2,333.33 = $7,000.00 — the full original cost, split between the shares kept and the shares sold.'
          ]
        }
      },
      {
        heading: 'The common mistake: averaging the sale price in',
        paragraphs: [
          'The error most investors make is treating the sale price as if it were another purchase. Suppose you sell those 50 shares at $55.00. Averaging the $2,750.00 of sale proceeds in as though you had bought more shares gives ($7,000.00 + $2,750.00) ÷ 200 = $48.75 — a meaningless number. The sale price is money coming in, not money spent buying shares, so it has no place in an average cost.',
          'Done correctly, the sale is a gain calculation, not an averaging calculation: you received $2,750.00 for shares that cost you $2,333.33 (50 × $46.67), for a gain of $416.67. Your remaining 100 shares still average $46.67, and $55.00 is now simply the price to beat if you buy more. To work out your average before any sale, use our <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</a> or read <a href="/learn/how-to-calculate-average-stock-cost/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">how to calculate average stock cost</a>.'
        ]
      },
      {
        heading: 'Sale fees and taxes: what actually changes',
        paragraphs: [
          'Broker fees on the sale reduce your net proceeds — and therefore your gain — but they do not change the average price of the shares you still own. A $5.00 sale fee on the example above would cut the gain from $416.67 to $411.67; the remaining average stays $46.67.',
          'Tax is a separate question from average cost. In the US, the default tax method for individual stocks is FIFO (first-in, first-out), not average cost — the shares treated as sold are your earliest lot, which can give a different realised gain from the $416.67 average-basis figure. Average-cost pooling is generally permitted only for mutual funds and dividend reinvestment plans. Your brokerage tax statement (Form 1099-B) shows the lots actually used, and the rules are explained in our <a href="/learn/how-to-calculate-average-stock-cost/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">average stock cost guide</a>. To estimate the tax on the gain itself, use our <a href="/capital-gains-tax-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">capital gains tax calculator</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does selling change my average stock price?',
        answer: 'No. Your average stock price is computed from purchases only, so selling shares cannot move it. If you bought 100 shares at $50 and 50 at $40, your average is $46.67 — and it stays $46.67 on the shares you still own after selling any number of them.'
      },
      {
        question: 'What is my average price on the shares I still own after selling some?',
        answer: 'Exactly the average you had before the sale. In the worked example in this guide, 100 shares at $50 plus 50 at $40 average $46.67; after selling 50 shares, the remaining 100 shares still average $46.67, with a remaining cost basis of $4,666.67.'
      },
      {
        question: 'How do I calculate my average stock price after selling?',
        answer: 'Recompute from your purchases only: total cash spent buying shares divided by total shares bought. Then subtract the shares sold: remaining cost basis = remaining shares × that average. Do not put the sale price anywhere in the calculation.'
      },
      {
        question: 'Should I include the sale price in my average cost?',
        answer: 'No. The sale price is proceeds coming in, not money spent buying shares. Averaging it in as a purchase would wrongly lift the example average from $46.67 to $48.75. Use the sale price only to work out your gain: proceeds minus the cost basis of the shares sold.'
      },
      {
        question: 'Do fees on a sale change my average price?',
        answer: 'No. Sale fees reduce your net proceeds and your realised gain, but the average cost of the shares you still own is untouched. A $5.00 fee on the example sale cuts the gain from $416.67 to $411.67 while the remaining average stays $46.67.'
      },
      {
        question: 'Does selling change my tax cost basis?',
        answer: 'Your internal average cost does not change, but your tax basis follows your jurisdiction’s lot rules. In the US, individual stocks default to FIFO, so the shares treated as sold are your earliest lot — a different figure from the average-basis gain. Average-cost pooling is generally allowed only for mutual funds and dividend reinvestment plans. Check your Form 1099-B and the <a href="/learn/how-to-calculate-average-stock-cost/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">average stock cost guide</a>.'
      }
    ],
    relatedToolSlug: 'stock-average-calculator'
  },
  {
    id: 'how-to-calculate-capital-gains-tax-on-a-stock-sale',
    slug: 'how-to-calculate-capital-gains-tax-on-a-stock-sale',
    path: '/learn/how-to-calculate-capital-gains-tax-on-a-stock-sale/',
    title: 'How to Calculate Capital Gains Tax on a Stock Sale',
    seoTitle: 'How to Calculate Capital Gains Tax',
    metaDescription: 'Learn how to calculate capital gains tax on a stock sale: cost basis with fees, short-term vs long-term rates, the 0% bracket and loss offsets.',
    readTime: '7 min read',
    lastReviewed: 'December 2026',
    category: 'Investing',
    summary: 'Selling shares at a profit triggers capital gains tax, but the bill depends on your cost basis including fees, how long you held the shares, and how the gain stacks on your other income.',
    sections: [
      {
        heading: 'The calculation in one line',
        paragraphs: [
          'Capital gains tax starts from a simple subtraction. Your <strong class="text-[#0F172A]">cost basis</strong> is what you paid for the shares, including buy fees. Your <strong class="text-[#0F172A]">proceeds</strong> are what you received, minus sell fees. The difference is your capital gain (or loss), and the tax rate applied to it depends on your holding period and your other taxable income.',
          'Run the whole calculation — 2025, 2026 and 2027 IRS thresholds, filing status, loss offsets and the 3.8% Net Investment Income Tax — with our free <a href="/capital-gains-tax-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">capital gains tax calculator</a>. The steps below show what it is doing, so you can check any figure by hand.'
        ],
        formulaBox: 'Cost Basis = (Purchase Price × Shares) + Buy Fees\nProceeds = (Sale Price × Shares) − Sell Fees\nCapital Gain = Proceeds − Cost Basis'
      },
      {
        heading: 'Step 1: Work out your cost basis, fees included',
        paragraphs: [
          'Fees shrink your taxable gain on both sides of the trade: commissions you paid when buying are added to your cost basis, and commissions when selling are subtracted from your proceeds. Ignoring them overstates the gain and overstates the tax.',
          'If you bought at several prices, your basis is the total cash spent across all lots. Our <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</a> works out the weighted average cost, and the <a href="/learn/how-to-calculate-average-stock-cost/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">average stock cost guide</a> explains how tax lots (FIFO by default in the US) can make the official basis differ.'
        ],
        exampleBox: {
          title: 'Worked Example: 100 Shares With Fees on Both Sides',
          details: [
            'Buy 100 shares at $50.00 = $5,000.00, plus a $10.00 buy fee: cost basis $5,010.00.',
            'Sell 100 shares at $80.00 = $8,000.00, minus a $10.00 sell fee: proceeds $7,990.00.',
            'Capital gain = $7,990.00 − $5,010.00 = $2,980.00.',
            'Single filer, 2026, $60,000 other taxable income, held more than one year: the whole gain sits in the 15% band, so federal tax = $2,980.00 × 15% = $447.00.',
            'Without the fees the gain would have been $3,000.00 and the tax $450.00 — the $20.00 of fees saved $3.00 of tax.'
          ]
        }
      },
      {
        heading: 'Step 2: Short-term or long-term?',
        paragraphs: [
          'The holding period decides which rate system applies. Hold the shares for <strong class="text-[#0F172A]">more than one year</strong> and the gain is long-term, taxed at the preferential federal rates of 0%, 15% or 20%. Hold for <strong class="text-[#0F172A]">one year or less</strong> and the gain is short-term, taxed as ordinary income at your marginal bracket — anywhere from 10% to 37%. The full rules are in <a href="https://www.irs.gov/taxtopics/tc409" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">IRS Topic No. 409</a>.',
          'The difference is often hundreds of dollars. Take 200 shares bought at $50 and sold at $90 — an $8,000 gain — for a single filer with $60,000 of other income in 2026. Long-term tax at 15%: <strong class="text-[#0F172A]">$1,200</strong>. Short-term, stacked into the 22% bracket: <strong class="text-[#0F172A]">$1,760</strong>. Waiting past one year saves <strong class="text-[#0F172A]">$560</strong> on the same sale; the calculator always shows both figures.'
        ]
      },
      {
        heading: 'Step 3: Stack the gain on your other income',
        paragraphs: [
          'Long-term gains are not taxed at one flat rate. Your other taxable income fills the bands first, and the gain stacks on top: the part below the 0% ceiling for your filing status is taxed at 0%, the part up to the 15% ceiling at 15%, and anything above that at 20%. For 2026 the ceilings are:'
        ],
        tableHtml: '<table class="w-full text-sm text-left border border-gray-200"><thead><tr class="bg-gray-50"><th class="px-4 py-2.5 font-bold">Filing status (2026)</th><th class="px-4 py-2.5 font-bold">0% up to</th><th class="px-4 py-2.5 font-bold">15% up to</th><th class="px-4 py-2.5 font-bold">20% above</th></tr></thead><tbody><tr class="border-t border-gray-200"><td class="px-4 py-2.5 font-semibold">Single</td><td class="px-4 py-2.5">$49,450</td><td class="px-4 py-2.5">$545,500</td><td class="px-4 py-2.5">$545,500</td></tr><tr class="border-t border-gray-200"><td class="px-4 py-2.5 font-semibold">Married filing jointly</td><td class="px-4 py-2.5">$98,900</td><td class="px-4 py-2.5">$613,700</td><td class="px-4 py-2.5">$613,700</td></tr><tr class="border-t border-gray-200"><td class="px-4 py-2.5 font-semibold">Head of household</td><td class="px-4 py-2.5">$66,200</td><td class="px-4 py-2.5">$579,600</td><td class="px-4 py-2.5">$579,600</td></tr><tr class="border-t border-gray-200"><td class="px-4 py-2.5 font-semibold">Married filing separately</td><td class="px-4 py-2.5">$49,450</td><td class="px-4 py-2.5">$306,850</td><td class="px-4 py-2.5">$306,850</td></tr></tbody></table>'
      },
      {
        heading: 'The 0% band in practice',
        paragraphs: [
          'Because the bands stack, a gain can be split across two rates. A single filer in 2026 with $40,000 of other taxable income has $9,450 of headroom under the $49,450 ceiling, so an $8,000 long-term gain is taxed entirely at 0% — <strong class="text-[#0F172A]">$0</strong> of federal tax. With $45,000 of other income and a $10,000 gain, only $4,450 fits under the ceiling; the remaining $5,550 is taxed at 15%, for a total of <strong class="text-[#0F172A]">$832.50</strong> — an effective rate of 8.33%, not 15%.',
          'This is why some investors deliberately realize gains in low-income years — between jobs or in early retirement — sometimes called 0% gain harvesting: the gain is realized at a 0% federal rate and the cost basis resets higher. Treat it as a planning idea to discuss with a tax professional, not a rule.'
        ]
      },
      {
        heading: 'Offsetting gains with capital losses',
        paragraphs: [
          'Capital losses offset gains dollar for dollar: an $8,000 gain with $3,000 of losses is taxed on $5,000 — $750 at 15% instead of $1,200. If losses exceed gains, up to <strong class="text-[#0F172A]">$3,000</strong> of the remaining net loss (<strong class="text-[#0F172A]">$1,500</strong> married filing separately) can offset ordinary income each year; the excess carries forward.',
          'One trap: the wash-sale rule. Repurchasing substantially identical shares within 30 days disallows the loss for now and adds it to the new shares\' basis. The calculator does not model wash sales.'
        ]
      },
      {
        heading: 'Crypto, real estate, NIIT and state tax',
        paragraphs: [
          'The same federal bands apply beyond stocks. Cryptocurrency is property for tax purposes, so crypto sales are capital gains or losses under the same short-term and long-term rules. Real estate gains use the same rate bands, although a main home can exclude up to $250,000 of gain for single filers and $500,000 for joint filers under <a href="https://www.irs.gov/taxtopics/tc701" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">IRS Topic No. 701</a> — an exclusion the calculator does not apply.',
          'Two extra layers can apply. Higher-income taxpayers may owe the 3.8% Net Investment Income Tax (IRC §1411) above MAGI thresholds of $200,000 (single), $250,000 (joint) or $125,000 (separate), and most states tax capital gains by their own rules — the calculator can include both. Confirm final figures against your Form 1099-B and a qualified tax professional; this guide is educational, not tax advice.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How do I calculate capital gains tax on a stock sale?',
        answer: 'Subtract cost basis (purchase price × shares, plus buy fees) from proceeds (sale price × shares, minus sell fees). Held more than one year, apply the long-term 0%, 15% or 20% bands stacked on your other income; one year or less, the gain is ordinary income. Example: buy 100 at $50 plus a $10 fee, sell at $80 minus a $10 fee — gain $2,980, tax at 15% is $447.00.'
      },
      {
        question: 'Do broker fees reduce capital gains tax?',
        answer: 'Yes. Buy fees are added to your cost basis and sell fees are subtracted from your proceeds, so both reduce the taxable gain. In the worked example, $20.00 of combined fees cut the gain from $3,000.00 to $2,980.00 and the tax at 15% from $450.00 to $447.00.'
      },
      {
        question: 'How long do I need to hold shares for long-term capital gains rates?',
        answer: 'More than one year. A holding period of exactly one year or less is short-term and taxed as ordinary income. On an $8,000 gain for a single filer with $60,000 of other income in 2026, long-term tax is $1,200 at 15% versus $1,760 short-term at 22% — a $560 difference for crossing the one-year mark.'
      },
      {
        question: 'Can I really pay 0% tax on a capital gain?',
        answer: 'Yes, if your taxable income including the gain stays under the 0% ceiling — $49,450 for single filers in 2026 ($98,900 joint). With $40,000 of other income, an $8,000 long-term gain is taxed at 0%. Only the part above the ceiling moves into the 15% band.'
      },
      {
        question: 'What happens if I sell shares at a loss?',
        answer: 'The loss offsets capital gains dollar for dollar. If losses exceed gains, up to $3,000 of the remaining net loss ($1,500 married filing separately) can offset ordinary income each year, with the excess carried forward. Beware the wash-sale rule: repurchasing substantially identical shares within 30 days disallows the loss for now.'
      },
      {
        question: 'Does the same calculation apply to crypto?',
        answer: 'Yes. The IRS treats cryptocurrency as property, so selling or trading it realizes a capital gain or loss under the same short-term and long-term rules and the same 0%, 15% and 20% long-term bands as stocks. Enter your purchase price, sale price and fees in the calculator.'
      }
    ],
    relatedToolSlug: 'capital-gains-tax-calculator'
  },
  {
    id: 'how-to-calculate-cagr',
    slug: 'how-to-calculate-cagr',
    path: '/learn/how-to-calculate-cagr/',
    title: 'How to Calculate CAGR (Compound Annual Growth Rate)',
    seoTitle: 'How to Calculate CAGR',
    metaDescription: 'Learn how to calculate CAGR step by step: the compound annual growth rate formula, worked examples, CAGR vs average return and CAGR vs ROI.',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    category: 'Investing',
    summary: 'CAGR turns any beginning value, ending value and holding period into one equivalent yearly growth rate. Here is the formula, three worked examples, and the two traps that make average returns and total ROI mislead.',
    sections: [
      {
        heading: 'What CAGR means',
        paragraphs: [
          'The <strong class="text-[#0F172A]">compound annual growth rate (CAGR)</strong> is the single yearly rate that would carry an investment from its beginning value to its ending value over a set number of years if growth had been perfectly smooth, compounding once a year. Real investments lurch up and down; CAGR deliberately irons out that path so investments held for different lengths of time can be compared on the same yearly scale.',
          'You need only three inputs: the beginning value, the ending value, and the number of years between them (fractional years, such as 2.5, work fine). Run any set of figures instantly with our free <a href="/cagr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">CAGR calculator</a> — the steps below show what it is doing so you can check the result by hand.'
        ],
        formulaBox: 'CAGR = (Ending Value ÷ Beginning Value)^(1 ÷ Years) − 1\nFuture Value = Beginning Value × (1 + CAGR)^Years'
      },
      {
        heading: 'Step by step: $10,000 to $16,105.10 in 5 years',
        paragraphs: [
          'Start with the cleanest possible case. Divide the ending value by the beginning value to get the total growth multiple, take the years-th root of that multiple, and subtract 1. The root is the step most people skip — dividing the total growth by the number of years is not CAGR, because growth compounds on itself.'
        ],
        exampleBox: {
          title: 'Worked Example: A 10.00% CAGR',
          details: [
            'Beginning value $10,000.00; ending value $16,105.10; holding period 5 years.',
            'Growth multiple = $16,105.10 ÷ $10,000.00 = 1.61051 (a total growth of 61.05%).',
            'CAGR = 1.61051^(1/5) − 1 = 1.10 − 1 = 10.00% per year, because 1.1 multiplied by itself five times is exactly 1.61051.',
            'At 10.00% a year, money doubles in ln(2) ÷ ln(1.1) = 7.27 years. The Rule of 72 shortcut estimates 72 ÷ 10 = 7.2 years — close, but an approximation.'
          ]
        }
      },
      {
        heading: 'Two more examples: a fund and the long run',
        paragraphs: [
          'Suppose a fund grows from <strong class="text-[#0F172A]">$5,000 to $9,000 over 7 years</strong>. The total growth is 80.00%, but the CAGR is (9,000 ÷ 5,000)^(1/7) − 1 = <strong class="text-[#0F172A]">8.76% per year</strong> — the figure to set against any other seven-year investment. Quoting the 80% alone, without the seven years, would flatter it next to a fund that gained 80% in three.',
          'At the other extreme of horizon, US broad equities with dividends reinvested turned $100 at the beginning of 1928 into $1,157,598.95 by year-end 2025. Over 98 years that is a CAGR of <strong class="text-[#0F172A]">10.02% a year</strong> nominal, according to the <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">NYU Stern / Damodaran historical returns data</a>. Treat it as historical context for what a diversified equity index has done across crashes and booms — not as a promise for any future decade or any single stock.'
        ]
      },
      {
        heading: 'The average-return trap',
        paragraphs: [
          'The most common CAGR mistake is averaging the yearly returns instead. Take a <strong class="text-[#0F172A]">+50%</strong> year followed by a <strong class="text-[#0F172A]">−50%</strong> year. The simple average is 0%, which sounds like breaking even — but $1,000 grows to $1,500, then falls to $750. You lost a quarter of your money at a “0% average return.”',
          'CAGR captures the compounding the average ignores: (750 ÷ 1,000)^(1/2) − 1 = <strong class="text-[#0F172A]">−13.40% per year</strong>. Losses hurt more than equal-sized gains help, because each percentage applies to a different base. The wider the year-to-year swings, the larger the gap between the average return and the CAGR — which is why performance figures worth trusting are geometric (CAGR-style), not arithmetic averages.'
        ]
      },
      {
        heading: 'CAGR vs. ROI: total versus yearly',
        paragraphs: [
          'ROI and CAGR answer different questions about the same journey. ROI is the total percentage gain and ignores time: $10,000 to $16,105.10 is a 61.05% ROI whether it took 5 years or 15. CAGR adds the clock: 10.00% a year over 5 years, but only about 3.23% a year stretched over 15. Neither number is wrong; quoting the ROI without the holding period is what misleads.',
          'Our guide <a href="/learn/how-to-calculate-roi/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">How to Calculate ROI</a> sets ROI, CAGR and IRR side by side, and the <a href="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">ROI Calculator</a> shows the total. A useful habit: report both — the total return, and the CAGR that annualises it. If you built the position through several purchases, find the weighted beginning cost with the <a href="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</a> first, and model adding regular contributions with the <a href="/compound-interest-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Compound Interest Calculator</a>.'
        ]
      },
      {
        heading: 'Projecting forward, and when CAGR misleads',
        paragraphs: [
          'Run the formula backwards to project: future value = beginning value × (1 + CAGR)^years. At an assumed 8% for 10 years, $10,000 becomes $10,000 × 1.08^10 = <strong class="text-[#0F172A]">$21,589.25</strong>. The calculator\'s “Project Future Value” mode does this — but remember the output is only as honest as the rate you assume. Feeding a past CAGR into a projection assumes the future repeats it exactly.',
          'Three limits to keep in mind. First, CAGR smooths volatility: two investments with the same CAGR can have had very different worst years, and the smoother one was easier to hold. Second, it assumes no money was added or withdrawn along the way; regular contributions or withdrawals need a money-weighted measure such as IRR or XIRR. Third, it is nominal and pre-tax unless your values already reflect fees, inflation and tax — when you sell, estimate the tax bill with the <a href="/capital-gains-tax-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Capital Gains Tax Calculator</a>.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How do I calculate CAGR?',
        answer: 'Divide the ending value by the beginning value, raise the result to the power of 1 divided by the number of years, then subtract 1: CAGR = (Ending ÷ Beginning)^(1 ÷ Years) − 1. For example, $5,000 growing to $9,000 over 7 years gives (9000 ÷ 5000)^(1/7) − 1 = 8.76% per year. Our CAGR calculator does the exponent for you, including fractional years.'
      },
      {
        question: 'What is a good CAGR?',
        answer: 'Judge it against the risk taken and the asset class — there is no universal benchmark. As historical context, US broad equities (S&P 500, dividends reinvested) compounded at 10.02% a year nominal from 1928 to year-end 2025, when $100 grew to $1,157,598.95, according to the NYU Stern / Damodaran historical returns data. That 98-year record is not a promise about any future period or single stock.'
      },
      {
        question: 'Why is CAGR lower than the average annual return?',
        answer: 'Because compounding punishes swings. A +50% year followed by a −50% year averages 0%, yet $1,000 becomes $750 — a 25% loss. CAGR reflects that: (750 ÷ 1000)^(1/2) − 1 = −13.40% per year. The more volatile the yearly returns, the bigger the gap between the simple average and the CAGR.'
      },
      {
        question: 'What is the difference between CAGR and ROI?',
        answer: 'ROI is the total percentage gain over the whole period and ignores time; CAGR converts it into an equivalent yearly rate. Growing $10,000 to $16,105.10 is a 61.05% ROI either way — a 10.00% CAGR over 5 years, but only about 3.23% a year over 15 years. Use ROI for the total and CAGR to compare different holding periods.'
      },
      {
        question: 'Can CAGR be negative?',
        answer: 'Yes. If the ending value is below the beginning value, CAGR is negative: $10,000 falling to $8,000 over 4 years is −5.43% a year, and an ending value of zero is −100%, a total loss. A negative CAGR has no doubling time, because at that rate the value never doubles.'
      },
      {
        question: 'How long does money take to double at a given CAGR?',
        answer: 'Exactly ln(2) ÷ ln(1 + CAGR): at 10% a year that is 7.27 years. The Rule of 72 shortcut — 72 divided by the percentage rate — estimates 7.2 years at 10%, close enough for a mental check at moderate rates. The calculator shows the exact doubling time for any positive CAGR.'
      }
    ],
    relatedToolSlug: 'cagr-calculator'
  },
  {
    id: 'how-to-calculate-apy',
    slug: 'how-to-calculate-apy',
    path: '/learn/how-to-calculate-apy/',
    title: 'How to Calculate APY (Annual Percentage Yield)',
    seoTitle: 'How to Calculate APY',
    metaDescription: 'Learn how to calculate APY step by step: the annual percentage yield formula, compounding frequency table, APY vs APR, and worked examples.',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    category: 'Investing',
    summary: 'APY is the rate you actually earn on a deposit once compounding is included. Here is the formula, a frequency-by-frequency comparison at 5%, and why APY — not the nominal rate — is the number to compare between savings accounts.',
    sections: [
      {
        heading: 'What APY means',
        paragraphs: [
          'The <strong class="text-[#0F172A]">annual percentage yield (APY)</strong> is the effective yearly rate you earn on a deposit after compounding is taken into account. A bank may state a nominal interest rate of 5%, but if interest is credited monthly, each month’s interest starts earning interest of its own — so over a year you earn slightly more than 5% of your deposit. APY captures that extra amount in a single percentage.',
          'You need two inputs: the nominal (stated) annual rate, and how often interest compounds — annually, semi-annually, quarterly, monthly, daily, or continuously. Run any combination instantly with our free <a href="/apy-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APY calculator</a>; the steps below show what it is doing so you can check a bank’s quoted yield by hand.'
        ],
        formulaBox: 'APY = (1 + Nominal Rate ÷ n)^n − 1, where n = compounding periods per year\nContinuous compounding: APY = e^(Nominal Rate) − 1\nEnding Balance = Deposit × (1 + APY)^Years'
      },
      {
        heading: 'Step by step: 5% compounded monthly',
        paragraphs: [
          'Take a $10,000 deposit at a 5% nominal rate, compounded monthly. Divide the nominal rate by 12 to get the monthly rate, add 1, raise it to the power of 12, and subtract 1. The exponent is the step that does the work — simply dividing 5% by 12 and multiplying by 12 again just gives back 5%, because it pretends interest never earns interest.'
        ],
        exampleBox: {
          title: 'Worked Example: A 5.12% APY',
          details: [
            'Nominal rate 5%; compounding monthly, so n = 12; deposit $10,000.00.',
            'Monthly rate = 5% ÷ 12 = 0.4167% per month.',
            'APY = (1 + 0.05 ÷ 12)^12 − 1 = 5.1162%, which rounds to 5.12%.',
            'Interest after one year = $10,000.00 × 5.1162% = $511.62, for an ending balance of $10,511.62 — $11.62 more than the $500.00 the nominal rate alone suggests.'
          ]
        }
      },
      {
        heading: 'Compounding frequency: how much does it matter?',
        paragraphs: [
          'Hold the nominal rate at 5% and vary only the frequency. Compounded annually, the APY is exactly <strong class="text-[#0F172A]">5.00%</strong> ($500.00 on $10,000 in a year). Semi-annually it is <strong class="text-[#0F172A]">5.06%</strong> ($506.25), quarterly <strong class="text-[#0F172A]">5.09%</strong> ($509.45), monthly <strong class="text-[#0F172A]">5.12%</strong> ($511.62), and daily <strong class="text-[#0F172A]">5.13%</strong> ($512.67). Even the theoretical limit, continuous compounding, reaches only <strong class="text-[#0F172A]">5.13%</strong> ($512.71).',
          'Two lessons follow. First, more frequent compounding always helps, but with sharply diminishing returns: moving from annual to monthly adds $11.62 a year on $10,000, while moving from monthly to daily adds roughly a dollar. Second, because APY already folds frequency in, you never need to adjust for it yourself — compare the APYs and the frequency question is settled. To model a deposit growing over many years, with or without regular contributions, use the <a href="/compound-interest-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Compound Interest Calculator</a>.'
        ]
      },
      {
        heading: 'Longer horizons and simple interest',
        paragraphs: [
          'Leave that $10,000 at 5% compounded monthly for five years and it becomes $10,000 × (1 + 0.05 ÷ 12)^60 = <strong class="text-[#0F172A]">$12,833.59</strong>, earning $2,833.59 of interest. Simple interest at the same 5% — interest paid only on the original deposit, never on past interest — would end at $12,500.00. Compounding adds <strong class="text-[#0F172A]">$333.59</strong> over the five years, and the gap widens every year because the balance the interest applies to keeps growing.',
          'The calculator also runs the formula backwards: given a quoted APY, it finds the nominal rate behind it. An APY of 5.12% compounded monthly corresponds to a nominal rate of about <strong class="text-[#0F172A]">5.00%</strong> — useful when a bank advertises the yield but you want the stated rate, or when you are checking that a quoted APY matches the rate and frequency in the account terms.'
        ]
      },
      {
        heading: 'APY vs. APR: earning versus borrowing',
        paragraphs: [
          'APY and APR sound alike but sit on opposite sides of your finances. <strong class="text-[#0F172A]">APY is what you earn</strong> on savings, with compounding included, so it is always at or above the nominal rate. <strong class="text-[#0F172A]">APR is what you pay</strong> to borrow, quoted as a nominal annual rate with compounding left out — on a credit card, interest charged on an unpaid balance can itself attract interest, making the effective cost higher than the APR suggests.',
          'Our guide <a href="/learn/apr-vs-interest-rate/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">APR vs. Interest Rate</a> covers the borrowing side, including how fees push a mortgage APR above its stated rate, and the <a href="/credit-card-apr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Credit Card APR Calculator</a> models what a card balance actually costs to clear. The rule of thumb: compare savings accounts by APY, compare loans and cards by APR, and never compare one against the other directly.'
        ]
      },
      {
        heading: 'Comparing savings accounts by APY',
        paragraphs: [
          'Because APY standardises compounding, it is the right headline number for ranking deposit accounts — but it is not the whole story. Check whether the rate is fixed or variable (a variable APY can be cut at any time), what minimum balance earns the quoted yield, whether withdrawals are limited, and what fees apply. A slightly lower APY with no conditions can leave you ahead of a headline rate that requires a large balance or penalises access to your money.',
          'Finally, APY is a nominal, pre-tax figure: it does not subtract inflation or the tax due on interest. For long-term goals, set the yield you earn against the growth you need — the <a href="/retirement-savings-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Retirement Savings Calculator</a> works out the contributions required, and the <a href="/cagr-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">CAGR Calculator</a> annualises investment growth the same way APY annualises deposit interest.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How do I calculate APY?',
        answer: 'Divide the nominal rate by the number of compounding periods per year, add 1, raise to the power of that number of periods, then subtract 1: APY = (1 + r ÷ n)^n − 1. For 5% compounded monthly, (1 + 0.05 ÷ 12)^12 − 1 = 5.12%. Use n = 365 for daily compounding, and APY = e^r − 1 for continuous compounding. Our APY calculator does the exponent for you.'
      },
      {
        question: 'What is the difference between APY and APR?',
        answer: 'APY is what you earn on savings, with compounding included; APR is what you pay to borrow, quoted as a nominal annual rate without compounding folded in. Compare savings accounts by APY and loans or credit cards by APR — never one against the other. See our APR vs. Interest Rate guide for the borrowing side.'
      },
      {
        question: 'How much difference does daily vs. monthly compounding make?',
        answer: 'Very little. At a 5% nominal rate, monthly compounding gives an APY of 5.1162% and daily compounding 5.1267%. On $10,000 for one year that is $512.67 of interest instead of $511.62 — roughly a dollar more. The rate itself matters far more than the frequency behind it.'
      },
      {
        question: 'What is a good APY?',
        answer: 'There is no fixed benchmark — savings APYs move with market interest rates. Compare accounts by APY rather than nominal rate, since APY already includes compounding, and check the conditions: minimum balances, withdrawal limits, fees, and whether the rate is fixed or variable. A slightly lower APY with no restrictions can beat a headline rate you cannot actually keep.'
      },
      {
        question: 'Is APY the same as the interest rate?',
        answer: 'No. The nominal interest rate is the stated yearly rate before compounding; APY is the effective rate after compounding within the year. They match only with annual compounding. At 5% nominal, the APY is 5.00% annually, 5.06% semi-annually, 5.09% quarterly, 5.12% monthly and 5.13% daily.'
      },
      {
        question: 'How do I find the nominal rate from an APY?',
        answer: 'Reverse the formula: nominal rate = n × [(1 + APY)^(1 ÷ n) − 1], where n is the compounding periods per year (or ln(1 + APY) for continuous compounding). An APY of 5.12% compounded monthly comes from a nominal rate of about 5.00%. The calculator’s “Find the Nominal Rate” mode does this for any frequency.'
      }
    ],
    relatedToolSlug: 'apy-calculator'
  }
]
