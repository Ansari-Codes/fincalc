export type CagrMode = 'cagr' | 'future-value'

export interface CagrInput {
  mode: CagrMode
  beginningValue: number
  /** Mode 1 (find CAGR): the value at the end of the period. */
  endingValue?: number
  /** Mode 2 (project future value): annual growth rate, in percent. */
  cagrPercent?: number
  /** Holding period in years; fractional years (e.g. 2.5) are allowed. */
  years: number
}

export interface CagrResult {
  mode: CagrMode
  beginningValue: number
  endingValue: number
  years: number
  /** Compound annual growth rate, in percent (negative when value fell). */
  cagrPercent: number
  /** Total growth over the whole period, in percent. */
  totalGrowthPercent: number
  /** endingValue − beginningValue (negative when value fell). */
  gain: number
  /**
   * Years to double at this CAGR: ln(2) / ln(1 + CAGR).
   * Null when CAGR ≤ 0 (the value never doubles at that rate).
   */
  doublingTimeYears: number | null
  isValid: boolean
  validationErrors: string[]
}

/**
 * ============================================================================
 * CAGR (Compound Annual Growth Rate) Calculator Engine
 * ============================================================================
 *
 * Mode 1 — find the CAGR from a beginning value, an ending value and a
 * holding period:
 *   CAGR = (Ending Value ÷ Beginning Value)^(1 ÷ Years) − 1
 *
 * Mode 2 — project a future value from a beginning value, an assumed CAGR
 * and a holding period:
 *   Ending Value = Beginning Value × (1 + CAGR)^Years
 *
 * Both modes also return the total growth over the period, the dollar gain,
 * and the doubling time ln(2) / ln(1 + CAGR) when the CAGR is positive.
 *
 * Edge cases:
 * - Beginning value ≤ 0 or years ≤ 0 is invalid (the formula is undefined);
 *   the page shows the validation message instead of a result.
 * - Ending value of 0 gives a CAGR of exactly −100% (total loss).
 * - Ending value below the beginning value gives a negative CAGR, which is
 *   valid and shown as-is; there is no doubling time at a negative rate.
 * - Mode 2 with CAGR ≤ −100% would imply a zero or negative ending value
 *   from compounding, which is not meaningful, so it is invalid.
 *
 * CAGR smooths the whole period into one equivalent yearly rate. It says
 * nothing about volatility along the way and assumes no cash was added or
 * withdrawn during the period (that needs IRR/XIRR, which this engine does
 * not compute).
 */

export function calculateCagr(input: CagrInput): CagrResult {
  const errors: string[] = []

  const num = (v: number | undefined) => (typeof v === 'number' && isFinite(v) ? v : NaN)
  const mode: CagrMode = input?.mode === 'future-value' ? 'future-value' : 'cagr'
  const beginningValue = num(input?.beginningValue)
  const years = num(input?.years)

  if (!(beginningValue > 0)) errors.push('Beginning value must be greater than zero.')
  if (!(years > 0)) errors.push('Number of years must be greater than zero.')

  let endingValue = NaN
  let cagrPercent = NaN

  if (mode === 'cagr') {
    endingValue = num(input?.endingValue)
    if (!(endingValue >= 0)) errors.push('Ending value cannot be negative.')
    if (errors.length === 0) {
      cagrPercent =
        endingValue === 0
          ? -100
          : (Math.pow(endingValue / beginningValue, 1 / years) - 1) * 100
    }
  } else {
    cagrPercent = num(input?.cagrPercent)
    if (!isFinite(cagrPercent)) errors.push('Enter a CAGR percentage.')
    else if (cagrPercent <= -100)
      errors.push('CAGR must be greater than −100% to project a future value.')
    if (errors.length === 0) {
      endingValue = beginningValue * Math.pow(1 + cagrPercent / 100, years)
    }
  }

  const isValid = errors.length === 0
  const gain = isValid ? endingValue - beginningValue : 0
  const totalGrowthPercent = isValid ? (endingValue / beginningValue - 1) * 100 : 0
  const doublingTimeYears =
    isValid && cagrPercent > 0 ? Math.log(2) / Math.log(1 + cagrPercent / 100) : null

  return {
    mode,
    beginningValue: isValid ? beginningValue : 0,
    endingValue: isValid ? endingValue : 0,
    years: isValid ? years : 0,
    cagrPercent: isValid ? cagrPercent : 0,
    totalGrowthPercent,
    gain,
    doublingTimeYears,
    isValid,
    validationErrors: errors
  }
}
