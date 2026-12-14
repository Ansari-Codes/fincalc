import { describe, it, expect } from 'vitest'
import { calculateApy, type CompoundingFrequency } from '../apy'

// Regression tests for the APY Calculator (kitaaab.org).
// Every expected value is computed by hand in the test comments.
// APY = (1 + r ÷ n)^n − 1; continuous APY = e^r − 1.

const r2 = (n: number) => Math.round(n * 100) / 100
const r4 = (n: number) => Math.round(n * 10000) / 10000

describe('APY — calculator defaults ($10,000 at 5% nominal, monthly, 1 year)', () => {
  it('APY 5.12%, interest $511.62, ending balance $10,511.62', () => {
    // (1 + 0.05 ÷ 12)^12 − 1 = 0.05116189… → 5.1162% → 5.12%.
    // Interest = $10,000 × 0.05116189… = $511.6189… → $511.62.
    // Ending balance = $10,000 + $511.62 = $10,511.62.
    const r = calculateApy({
      mode: 'apy',
      deposit: 10000,
      nominalRatePercent: 5,
      compoundingPerYear: 12,
      years: 1
    })
    expect(r.isValid).toBe(true)
    expect(r4(r.apyPercent)).toBe(5.1162)
    expect(r2(r.apyPercent)).toBe(5.12)
    expect(r2(r.interestEarned)).toBe(511.62)
    expect(r2(r.endingBalance)).toBe(10511.62)
  })
})

describe('APY — compounding frequency table at 5% nominal', () => {
  // Annual:      (1.05)^1 − 1               = 5.0000% → interest $500.00
  // Semi-annual: (1.025)^2 − 1 = 1.050625−1 = 5.0625% → interest $506.25
  // Quarterly:   (1.0125)^4 − 1             = 5.0945% → interest $509.45
  // Monthly:     (1 + 0.05/12)^12 − 1       = 5.1162% → interest $511.62
  // Daily:       (1 + 0.05/365)^365 − 1     = 5.1267% → interest $512.67
  // Continuous:  e^0.05 − 1                 = 5.1271% → interest $512.71
  const cases: [string, CompoundingFrequency, number, number][] = [
    ['annually', 1, 5.0, 500.0],
    ['semi-annually', 2, 5.0625, 506.25],
    ['quarterly', 4, 5.0945, 509.45],
    ['monthly', 12, 5.1162, 511.62],
    ['daily', 365, 5.1267, 512.67],
    ['continuously', 0, 5.1271, 512.71]
  ]

  for (const [label, n, apy, interest] of cases) {
    it(`5% compounded ${label} is ${apy}% APY`, () => {
      const r = calculateApy({
        mode: 'apy',
        deposit: 10000,
        nominalRatePercent: 5,
        compoundingPerYear: n,
        years: 1
      })
      expect(r.isValid).toBe(true)
      expect(r4(r.apyPercent)).toBe(apy)
      expect(r2(r.interestEarned)).toBe(interest)
    })
  }

  it('daily vs monthly on $10,000 for 1 year differs by about a dollar', () => {
    // Daily interest $512.67 vs monthly $511.62 (both rounded); the exact
    // difference is $10,000 × (0.05126749… − 0.05116189…) = $1.0559… → $1.06.
    const daily = calculateApy({
      mode: 'apy', deposit: 10000, nominalRatePercent: 5, compoundingPerYear: 365, years: 1
    })
    const monthly = calculateApy({
      mode: 'apy', deposit: 10000, nominalRatePercent: 5, compoundingPerYear: 12, years: 1
    })
    expect(r2(daily.interestEarned)).toBe(512.67)
    expect(r2(monthly.interestEarned)).toBe(511.62)
    expect(r2(daily.interestEarned - monthly.interestEarned)).toBe(1.06)
  })
})

describe('APY — worked examples', () => {
  it('$10,000 at 5% nominal monthly for 5 years ends at $12,833.59', () => {
    // $10,000 × (1 + 0.05 ÷ 12)^60 = $10,000 × 1.28335868…
    // = $12,833.5868… → $12,833.59; interest $2,833.59.
    const r = calculateApy({
      mode: 'apy',
      deposit: 10000,
      nominalRatePercent: 5,
      compoundingPerYear: 12,
      years: 5
    })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingBalance)).toBe(12833.59)
    expect(r2(r.interestEarned)).toBe(2833.59)
  })

  it('simple interest contrast: $12,500.00 vs $12,833.59 compounded', () => {
    // Simple: $10,000 × (1 + 0.05 × 5) = $12,500.00 (interest $2,500.00).
    // Monthly compounding adds $12,833.59 − $12,500.00 = $333.59 more.
    const r = calculateApy({
      mode: 'apy',
      deposit: 10000,
      nominalRatePercent: 5,
      compoundingPerYear: 12,
      years: 5
    })
    const simpleEnding = 10000 * (1 + 0.05 * 5)
    expect(simpleEnding).toBe(12500)
    expect(r2(r.endingBalance - simpleEnding)).toBe(333.59)
  })

  it('fractional years: $10,000 at 5% monthly for 2.5 years', () => {
    // $10,000 × (1 + 0.05 ÷ 12)^30 = $10,000 × 1.13285410…
    // = $11,328.5410… → $11,328.54.
    const r = calculateApy({
      mode: 'apy',
      deposit: 10000,
      nominalRatePercent: 5,
      compoundingPerYear: 12,
      years: 2.5
    })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingBalance)).toBe(11328.54)
    expect(r2(r.apyPercent)).toBe(5.12)
  })
})

describe('APY — nominal rate mode (reverse)', () => {
  it('APY 5.12% compounded monthly comes from a 5.00% nominal rate', () => {
    // r = 12 × [(1.0512)^(1/12) − 1] = 0.050036… → 5.0036% → 5.00%.
    // (The unrounded APY 5.1162% round-trips to exactly 5.0000%.)
    const r = calculateApy({ mode: 'nominal-rate', apyPercent: 5.12, compoundingPerYear: 12 })
    expect(r.isValid).toBe(true)
    expect(r4(r.nominalRatePercent)).toBe(5.0036)
    expect(r2(r.nominalRatePercent)).toBe(5)

    const exact = calculateApy({
      mode: 'nominal-rate',
      apyPercent: 5.1161897881732976,
      compoundingPerYear: 12
    })
    expect(r4(exact.nominalRatePercent)).toBe(5)
  })

  it('continuous: APY 5.1271% comes from a 5.00% nominal rate', () => {
    // r = ln(1.051271) = 0.0499996… → 5.0000%.
    const r = calculateApy({ mode: 'nominal-rate', apyPercent: 5.1271, compoundingPerYear: 0 })
    expect(r.isValid).toBe(true)
    expect(r4(r.nominalRatePercent)).toBe(5)
  })

  it('annual compounding: nominal rate equals APY', () => {
    // r = 1 × [(1 + APY)^1 − 1] = APY.
    const r = calculateApy({ mode: 'nominal-rate', apyPercent: 5, compoundingPerYear: 1 })
    expect(r.isValid).toBe(true)
    expect(r2(r.nominalRatePercent)).toBe(5)
  })
})

describe('APY — edge cases', () => {
  it('0% rate is valid: APY 0%, no interest', () => {
    const r = calculateApy({
      mode: 'apy', deposit: 10000, nominalRatePercent: 0, compoundingPerYear: 12, years: 5
    })
    expect(r.isValid).toBe(true)
    expect(r.apyPercent).toBe(0)
    expect(r.interestEarned).toBe(0)
    expect(r.endingBalance).toBe(10000)
  })

  it('$0 deposit is valid: APY still computed, interest $0', () => {
    const r = calculateApy({
      mode: 'apy', deposit: 0, nominalRatePercent: 5, compoundingPerYear: 12, years: 1
    })
    expect(r.isValid).toBe(true)
    expect(r2(r.apyPercent)).toBe(5.12)
    expect(r.interestEarned).toBe(0)
    expect(r.endingBalance).toBe(0)
  })

  it('negative deposit, rate or APY is invalid', () => {
    const a = calculateApy({
      mode: 'apy', deposit: -1000, nominalRatePercent: 5, compoundingPerYear: 12, years: 1
    })
    const b = calculateApy({
      mode: 'apy', deposit: 10000, nominalRatePercent: -5, compoundingPerYear: 12, years: 1
    })
    const c = calculateApy({ mode: 'nominal-rate', apyPercent: -5, compoundingPerYear: 12 })
    for (const r of [a, b, c]) {
      expect(r.isValid).toBe(false)
      expect(r.validationErrors.length).toBeGreaterThan(0)
      expect(isFinite(r.apyPercent)).toBe(true)
      expect(isFinite(r.endingBalance)).toBe(true)
    }
  })

  it('years of zero or negative is invalid', () => {
    for (const years of [0, -3]) {
      const r = calculateApy({
        mode: 'apy', deposit: 10000, nominalRatePercent: 5, compoundingPerYear: 12, years
      })
      expect(r.isValid).toBe(false)
    }
  })

  it('missing inputs are invalid, never NaN', () => {
    const a = calculateApy({ mode: 'apy', compoundingPerYear: 12 })
    const b = calculateApy({ mode: 'nominal-rate', compoundingPerYear: 12 })
    expect(a.isValid).toBe(false)
    expect(b.isValid).toBe(false)
    for (const r of [a, b]) {
      expect(isFinite(r.apyPercent)).toBe(true)
      expect(isFinite(r.nominalRatePercent)).toBe(true)
      expect(isFinite(r.interestEarned)).toBe(true)
    }
  })
})
