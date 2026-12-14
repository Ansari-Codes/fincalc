export type ApyMode = 'apy' | 'nominal-rate'

/** Compounding periods per year; 0 means continuous compounding. */
export type CompoundingFrequency = 1 | 2 | 4 | 12 | 365 | 0

export interface ApyInput {
  mode: ApyMode
  /** Mode 1: amount deposited, in dollars (0 allowed). */
  deposit?: number
  /** Mode 1: nominal (stated) annual interest rate, in percent. */
  nominalRatePercent?: number
  /** Mode 2: annual percentage yield, in percent. */
  apyPercent?: number
  /** Compounding periods per year; 0 = continuous. */
  compoundingPerYear: CompoundingFrequency
  /** Mode 1: how long the deposit is held, in years (fractions allowed). */
  years?: number
}

export interface ApyResult {
  mode: ApyMode
  deposit: number
  years: number
  compoundingPerYear: CompoundingFrequency
  /** Nominal (stated) annual rate, in percent. */
  nominalRatePercent: number
  /** Annual percentage yield, in percent — the effective yearly rate. */
  apyPercent: number
  /** Mode 1: deposit plus interest after `years`. Mode 2: 0 (not used). */
  endingBalance: number
  /** Mode 1: endingBalance − deposit. Mode 2: 0 (not used). */
  interestEarned: number
  isValid: boolean
  validationErrors: string[]
}

/**
 * ============================================================================
 * APY (Annual Percentage Yield) Calculator Engine
 * ============================================================================
 *
 * Mode 1 — find the APY from a nominal rate and a compounding frequency:
 *   APY = (1 + r ÷ n)^n − 1        (r = nominal rate, n = periods per year)
 *   APY = e^r − 1                  (continuous compounding)
 *   Ending Balance = Deposit × (1 + APY)^Years
 *                  = Deposit × (1 + r ÷ n)^(n × Years)
 *
 * Mode 2 — find the nominal rate behind a quoted APY:
 *   r = n × [(1 + APY)^(1 ÷ n) − 1]
 *   r = ln(1 + APY)                (continuous compounding)
 *
 * APY is the effective annual rate: it already includes the effect of
 * compounding within the year, which is why banks quote savings yields as
 * APY. APR is the borrowing-side counterpart and, for credit cards, is a
 * nominal rate that does not include compounding — see the site's
 * APR vs. Interest Rate guide.
 *
 * Edge cases:
 * - Negative deposit, negative rate, or years ≤ 0 is invalid; the page
 *   shows the validation message instead of a result. No NaN/Infinity
 *   is ever returned.
 * - A 0% rate is valid: APY 0%, interest $0.
 * - A $0 deposit is valid: APY is still computed, interest $0.
 *
 * The projection assumes the nominal rate stays fixed for the whole
 * period, interest is left in the account to compound, and there are no
 * fees, taxes or withdrawals.
 */

const VALID_FREQUENCIES: CompoundingFrequency[] = [1, 2, 4, 12, 365, 0]

export function calculateApy(input: ApyInput): ApyResult {
  const errors: string[] = []

  const num = (v: number | undefined) => (typeof v === 'number' && isFinite(v) ? v : NaN)
  const mode: ApyMode = input?.mode === 'nominal-rate' ? 'nominal-rate' : 'apy'
  const compoundingPerYear = input?.compoundingPerYear

  if (!VALID_FREQUENCIES.includes(compoundingPerYear)) {
    errors.push('Choose a compounding frequency.')
  }

  let deposit = 0
  let years = 0
  let nominalRatePercent = NaN
  let apyPercent = NaN
  let endingBalance = 0
  let interestEarned = 0

  if (mode === 'apy') {
    deposit = num(input?.deposit)
    nominalRatePercent = num(input?.nominalRatePercent)
    years = num(input?.years)

    if (!(deposit >= 0)) errors.push('Deposit cannot be negative.')
    if (!isFinite(nominalRatePercent)) errors.push('Enter a nominal interest rate.')
    else if (nominalRatePercent < 0) errors.push('Nominal interest rate cannot be negative.')
    if (!(years > 0)) errors.push('Number of years must be greater than zero.')

    if (errors.length === 0) {
      const r = nominalRatePercent / 100
      const apy =
        compoundingPerYear === 0
          ? Math.exp(r) - 1
          : Math.pow(1 + r / compoundingPerYear, compoundingPerYear) - 1
      apyPercent = apy * 100
      endingBalance = deposit * Math.pow(1 + apy, years)
      interestEarned = endingBalance - deposit
    }
  } else {
    apyPercent = num(input?.apyPercent)

    if (!isFinite(apyPercent)) errors.push('Enter an APY percentage.')
    else if (apyPercent < 0) errors.push('APY cannot be negative.')

    if (errors.length === 0) {
      const apy = apyPercent / 100
      const r =
        compoundingPerYear === 0
          ? Math.log(1 + apy)
          : compoundingPerYear * (Math.pow(1 + apy, 1 / compoundingPerYear) - 1)
      nominalRatePercent = r * 100
    }
  }

  const isValid = errors.length === 0

  return {
    mode,
    deposit: isValid ? deposit : 0,
    years: isValid ? years : 0,
    compoundingPerYear: VALID_FREQUENCIES.includes(compoundingPerYear)
      ? compoundingPerYear
      : 12,
    nominalRatePercent: isValid ? nominalRatePercent : 0,
    apyPercent: isValid ? apyPercent : 0,
    endingBalance: isValid ? endingBalance : 0,
    interestEarned: isValid ? interestEarned : 0,
    isValid,
    validationErrors: errors
  }
}
