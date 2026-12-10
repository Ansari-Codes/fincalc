export type FilingStatus = 'single' | 'mfj' | 'hoh' | 'mfs'
export type HoldingPeriod = 'short' | 'long'
export type TaxYear = 2025 | 2026 | 2027

export interface CapitalGainsInput {
  purchasePricePerShare: number
  shares: number
  buyFees?: number
  salePricePerShare: number
  sellFees?: number
  holdingPeriod: HoldingPeriod
  filingStatus: FilingStatus
  otherTaxableIncome: number
  taxYear: TaxYear
  capitalLosses?: number // other capital losses available to offset this gain
  stateRatePercent?: number // flat state rate applied to the net gain
  includeNiit?: boolean
}

export interface CapitalGainsResult {
  basis: number
  proceeds: number
  grossGain: number
  netGain: number // grossGain − capitalLosses (negative = net loss)
  isGain: boolean
  // Long-term band split (stacking: other income fills the bands first)
  band0Amount: number
  band15Amount: number
  band20Amount: number
  longTermFederalTax: number
  shortTermFederalTax: number
  /** Federal tax under the selected holding period. */
  federalTax: number
  /** shortTermFederalTax − longTermFederalTax (positive = long-term saves). */
  holdingPeriodSaving: number
  effectiveFederalRatePercent: number
  niit: number
  stateTax: number
  totalTax: number
  afterTaxProceeds: number
  deductibleLoss: number // when netGain < 0: usable against ordinary income this year
  lossCarryforward: number
  zeroRateCeiling: number
  fifteenRateCeiling: number
  niitThreshold: number
  isValid: boolean
  validationErrors: string[]
}

/**
 * ============================================================================
 * Capital Gains Tax Calculator Engine (US federal)
 * ============================================================================
 *
 * Sources (thresholds and brackets are copied from these; update annually):
 * - 2025: IRS Rev. Proc. 2024-40
 * - 2026: IRS Rev. Proc. 2025-32
 * - 2027: IRS Rev. Proc. 2026-35
 * - Capital gains rules: IRS Topic No. 409
 * - Net Investment Income Tax: IRC §1411 (3.8%)
 *
 * Long-term gains are taxed at 0% / 15% / 20% depending on where the gain
 * stacks on top of the taxpayer's other taxable income: other income fills
 * the 0% band first, then the 15% band, and any gain above the 15% ceiling
 * is taxed at 20%.
 *
 * Short-term gains are taxed as ordinary income: the tax on the gain is
 * ordinaryTax(otherIncome + netGain) − ordinaryTax(otherIncome) using the
 * year's ordinary bracket table.
 *
 * Both short- and long-term tax are always computed so the page can show
 * what holding for more than one year would save.
 *
 * Net capital losses offset gains dollar for dollar; a remaining net loss
 * can offset up to $3,000 of ordinary income per year ($1,500 married
 * filing separately), with the excess carried forward.
 *
 * NIIT approximation: MAGI is approximated as other taxable income + net
 * gain. The real MAGI figure can differ (it is measured before some
 * deductions), so the NIIT result is an estimate.
 *
 * Excluded (disclosed on the page): collectibles 28% rate, §1202 qualified
 * small business stock, unrecaptured §1250 gain at 25%, wash-sale rules,
 * and state-specific rules (state tax is a single manual rate).
 */

interface YearTaxData {
  /** Long-term 0% ceiling / 15% ceiling (taxable income) by filing status. */
  longTermCeilings: Record<FilingStatus, { zero: number; fifteen: number }>
  /** Ordinary bracket ceilings for 10/12/22/24/32/35% (37% above the last). */
  ordinaryCeilings: Record<FilingStatus, number[]>
}

export const CAPITAL_GAINS_TAX_DATA: Record<TaxYear, YearTaxData> = {
  2025: {
    longTermCeilings: {
      single: { zero: 48350, fifteen: 533400 },
      mfj: { zero: 96700, fifteen: 600050 },
      hoh: { zero: 64750, fifteen: 566700 },
      mfs: { zero: 48350, fifteen: 300000 }
    },
    ordinaryCeilings: {
      single: [11925, 48475, 103350, 197300, 250525, 626350],
      mfj: [23850, 96950, 206700, 394600, 501050, 751600],
      hoh: [17000, 64850, 103350, 197300, 250500, 626350],
      mfs: [11925, 48475, 103350, 197300, 250525, 375800]
    }
  },
  2026: {
    longTermCeilings: {
      single: { zero: 49450, fifteen: 545500 },
      mfj: { zero: 98900, fifteen: 613700 },
      hoh: { zero: 66200, fifteen: 579600 },
      mfs: { zero: 49450, fifteen: 306850 }
    },
    ordinaryCeilings: {
      single: [12400, 50400, 105700, 201775, 256225, 640600],
      mfj: [24800, 100800, 211400, 403550, 512450, 768700],
      hoh: [17700, 67450, 105700, 201750, 256200, 640600],
      mfs: [12400, 50400, 105700, 201775, 256225, 384350]
    }
  },
  2027: {
    longTermCeilings: {
      single: { zero: 51050, fifteen: 563200 },
      mfj: { zero: 102100, fifteen: 633600 },
      hoh: { zero: 68350, fifteen: 598400 },
      mfs: { zero: 51050, fifteen: 316800 }
    },
    ordinaryCeilings: {
      single: [12800, 52025, 109125, 208325, 264550, 661375],
      mfj: [25600, 104050, 218250, 416650, 529100, 793650],
      hoh: [18250, 69650, 109100, 208300, 264550, 661350],
      mfs: [12800, 52025, 109125, 208325, 264550, 396825]
    }
  }
}

const ORDINARY_RATES = [0.1, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37]

export const NIIT_THRESHOLDS: Record<FilingStatus, number> = {
  single: 200000,
  mfj: 250000,
  hoh: 200000,
  mfs: 125000
}

export const CAPITAL_LOSS_DEDUCTION_LIMIT: Record<FilingStatus, number> = {
  single: 3000,
  mfj: 3000,
  hoh: 3000,
  mfs: 1500
}

function ordinaryTax(taxableIncome: number, ceilings: number[]): number {
  if (taxableIncome <= 0) return 0
  let tax = 0
  let lower = 0
  for (let i = 0; i < ceilings.length; i++) {
    const upper = ceilings[i]
    if (taxableIncome <= upper) {
      tax += (taxableIncome - lower) * ORDINARY_RATES[i]
      return tax
    }
    tax += (upper - lower) * ORDINARY_RATES[i]
    lower = upper
  }
  tax += (taxableIncome - lower) * ORDINARY_RATES[ORDINARY_RATES.length - 1]
  return tax
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function calculateCapitalGains(input: CapitalGainsInput): CapitalGainsResult {
  const errors: string[] = []

  const num = (v: number | undefined) => (typeof v === 'number' && isFinite(v) ? v : 0)
  const purchasePrice = num(input?.purchasePricePerShare)
  const shares = num(input?.shares)
  const buyFees = num(input?.buyFees)
  const salePrice = num(input?.salePricePerShare)
  const sellFees = num(input?.sellFees)
  const otherIncome = num(input?.otherTaxableIncome)
  const capitalLosses = num(input?.capitalLosses)
  const stateRatePercent = num(input?.stateRatePercent)
  const filingStatus: FilingStatus = input?.filingStatus ?? 'single'
  const taxYear: TaxYear = input?.taxYear ?? 2026

  if (purchasePrice < 0) errors.push('Purchase price per share cannot be negative.')
  if (shares <= 0) errors.push('Number of shares must be greater than zero.')
  if (buyFees < 0) errors.push('Buy fees cannot be negative.')
  if (salePrice < 0) errors.push('Sale price per share cannot be negative.')
  if (sellFees < 0) errors.push('Sell fees cannot be negative.')
  if (otherIncome < 0) errors.push('Other taxable income cannot be negative.')
  if (capitalLosses < 0) errors.push('Capital losses cannot be negative.')
  if (stateRatePercent < 0) errors.push('State tax rate cannot be negative.')

  const yearData = CAPITAL_GAINS_TAX_DATA[taxYear]
  const ceilings = yearData.longTermCeilings[filingStatus]
  const niitThreshold = NIIT_THRESHOLDS[filingStatus]

  const basis = purchasePrice * shares + buyFees
  const proceeds = salePrice * shares - sellFees
  const grossGain = proceeds - basis
  const netGain = grossGain - capitalLosses
  const isGain = netGain > 0

  // Long-term stacking: other income fills the 0% band first.
  let band0Amount = 0
  let band15Amount = 0
  let band20Amount = 0
  let longTermFederalTax = 0
  let shortTermFederalTax = 0

  if (isGain) {
    band0Amount = clamp(ceilings.zero - otherIncome, 0, netGain)
    band15Amount = clamp(ceilings.fifteen - otherIncome - band0Amount, 0, netGain - band0Amount)
    band20Amount = netGain - band0Amount - band15Amount
    longTermFederalTax = 0.15 * band15Amount + 0.2 * band20Amount

    const bracketCeilings = yearData.ordinaryCeilings[filingStatus]
    shortTermFederalTax =
      ordinaryTax(otherIncome + netGain, bracketCeilings) - ordinaryTax(otherIncome, bracketCeilings)
  }

  const federalTax = input?.holdingPeriod === 'short' ? shortTermFederalTax : longTermFederalTax
  const holdingPeriodSaving = shortTermFederalTax - longTermFederalTax
  const effectiveFederalRatePercent = isGain ? (federalTax / netGain) * 100 : 0

  // NIIT: 3.8% on the lesser of net investment income (here, the net gain)
  // or MAGI over the threshold. MAGI is approximated as other taxable
  // income + net gain.
  let niit = 0
  if (input?.includeNiit && isGain) {
    const magiExcess = Math.max(0, otherIncome + netGain - niitThreshold)
    niit = 0.038 * Math.min(netGain, magiExcess)
  }

  const stateTax = Math.max(netGain, 0) * (stateRatePercent / 100)
  const totalTax = federalTax + niit + stateTax
  const afterTaxProceeds = proceeds - totalTax

  let deductibleLoss = 0
  let lossCarryforward = 0
  if (netGain < 0) {
    deductibleLoss = Math.min(Math.abs(netGain), CAPITAL_LOSS_DEDUCTION_LIMIT[filingStatus])
    lossCarryforward = Math.abs(netGain) - deductibleLoss
  }

  return {
    basis,
    proceeds,
    grossGain,
    netGain,
    isGain,
    band0Amount,
    band15Amount,
    band20Amount,
    longTermFederalTax,
    shortTermFederalTax,
    federalTax,
    holdingPeriodSaving,
    effectiveFederalRatePercent,
    niit,
    stateTax,
    totalTax,
    afterTaxProceeds,
    deductibleLoss,
    lossCarryforward,
    zeroRateCeiling: ceilings.zero,
    fifteenRateCeiling: ceilings.fifteen,
    niitThreshold,
    isValid: errors.length === 0,
    validationErrors: errors
  }
}
