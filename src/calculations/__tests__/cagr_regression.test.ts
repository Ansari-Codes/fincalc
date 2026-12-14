import { describe, it, expect } from 'vitest'
import { calculateCagr } from '../cagr'

// Regression tests for the CAGR Calculator (kitaaab.org).
// Every expected value is computed by hand in the test comments.
// The S&P 500 example uses the figure already cited on the site's ROI
// article: $100 at the beginning of 1928 → $1,157,598.95 at year-end 2025
// with dividends reinvested (NYU Stern / Damodaran), quoted there as a
// 10.02% nominal CAGR over 98 years.

const r2 = (n: number) => Math.round(n * 100) / 100

describe('CAGR — calculator defaults ($10,000 → $16,105.10 in 5 years)', () => {
  it('CAGR exactly 10.00%, total growth 61.05%, gain $6,105.10, doubling 7.27 years', () => {
    // 1.1^5 = 1.61051, so $10,000 × 1.61051 = $16,105.10 and
    // (16105.10 ÷ 10000)^(1/5) − 1 = 0.10 exactly.
    // Total growth = 1.61051 − 1 = 61.051% → 61.05%.
    // Doubling time = ln(2) ÷ ln(1.1) = 0.693147 ÷ 0.095310 = 7.2725… → 7.27.
    const r = calculateCagr({ mode: 'cagr', beginningValue: 10000, endingValue: 16105.1, years: 5 })
    expect(r.isValid).toBe(true)
    expect(r2(r.cagrPercent)).toBe(10)
    expect(r2(r.totalGrowthPercent)).toBe(61.05)
    expect(r2(r.gain)).toBe(6105.1)
    expect(r.doublingTimeYears).not.toBeNull()
    expect(r2(r.doublingTimeYears!)).toBe(7.27)
  })
})

describe('CAGR — worked examples', () => {
  it('$5,000 → $9,000 in 7 years is 8.76%', () => {
    // (9000 ÷ 5000)^(1/7) − 1 = 1.8^(1/7) − 1 = 0.0875957… → 8.76%.
    // Total growth = 80.00%; gain = $4,000.
    const r = calculateCagr({ mode: 'cagr', beginningValue: 5000, endingValue: 9000, years: 7 })
    expect(r.isValid).toBe(true)
    expect(r2(r.cagrPercent)).toBe(8.76)
    expect(r2(r.totalGrowthPercent)).toBe(80)
    expect(r2(r.gain)).toBe(4000)
  })

  it('average-return trap: +50% then −50% over 2 years is −13.40%, not 0%', () => {
    // $1,000 → $1,500 (+50%) → $750 (−50%). Arithmetic average of +50% and
    // −50% is 0%, but the money fell 25% in total.
    // CAGR = (750 ÷ 1000)^(1/2) − 1 = sqrt(0.75) − 1 = −0.133974… → −13.40%.
    const r = calculateCagr({ mode: 'cagr', beginningValue: 1000, endingValue: 750, years: 2 })
    expect(r.isValid).toBe(true)
    expect(r2(r.cagrPercent)).toBe(-13.4)
    expect(r2(r.totalGrowthPercent)).toBe(-25)
    expect(r.doublingTimeYears).toBeNull()
  })

  it('negative CAGR: $10,000 → $8,000 in 4 years is −5.43%', () => {
    // (8000 ÷ 10000)^(1/4) − 1 = 0.8^0.25 − 1 = −0.054258… → −5.43%.
    const r = calculateCagr({ mode: 'cagr', beginningValue: 10000, endingValue: 8000, years: 4 })
    expect(r.isValid).toBe(true)
    expect(r2(r.cagrPercent)).toBe(-5.43)
    expect(r2(r.totalGrowthPercent)).toBe(-20)
    expect(r2(r.gain)).toBe(-2000)
    expect(r.doublingTimeYears).toBeNull()
  })

  it('S&P 500 long run reconciles with the cited 10.02% (98 years)', () => {
    // (1157598.95 ÷ 100)^(1/98) − 1 = 11575.9895^(1/98) − 1
    // = 0.10018287… → 10.02%, matching the NYU Stern / Damodaran figure
    // quoted on the ROI article.
    const r = calculateCagr({ mode: 'cagr', beginningValue: 100, endingValue: 1157598.95, years: 98 })
    expect(r.isValid).toBe(true)
    expect(r2(r.cagrPercent)).toBe(10.02)
  })

  it('fractional years: $10,000 → $12,100 in 2 years and in 2.5 years', () => {
    // (12100 ÷ 10000)^(1/2) − 1 = sqrt(1.21) − 1 = 10.00%.
    // Over 2.5 years: 1.21^(1/2.5) − 1 = 1.21^0.4 − 1 = 0.079230… → 7.92%.
    const two = calculateCagr({ mode: 'cagr', beginningValue: 10000, endingValue: 12100, years: 2 })
    const twoHalf = calculateCagr({ mode: 'cagr', beginningValue: 10000, endingValue: 12100, years: 2.5 })
    expect(r2(two.cagrPercent)).toBe(10)
    expect(r2(twoHalf.cagrPercent)).toBe(7.92)
  })
})

describe('CAGR — future value mode', () => {
  it('$10,000 at 8% for 10 years is $21,589.25', () => {
    // 1.08^10 = 2.158924997…; $10,000 × 2.158925 = $21,589.25 (rounded).
    // Gain = $11,589.25; total growth = 115.89%.
    const r = calculateCagr({ mode: 'future-value', beginningValue: 10000, cagrPercent: 8, years: 10 })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingValue)).toBe(21589.25)
    expect(r2(r.gain)).toBe(11589.25)
    expect(r2(r.totalGrowthPercent)).toBe(115.89)
    expect(r2(r.cagrPercent)).toBe(8)
  })

  it('round-trips with mode 1: 10% for 5 years rebuilds the defaults', () => {
    // $10,000 × 1.1^5 = $10,000 × 1.61051 = $16,105.10.
    const r = calculateCagr({ mode: 'future-value', beginningValue: 10000, cagrPercent: 10, years: 5 })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingValue)).toBe(16105.1)
    expect(r2(r.doublingTimeYears!)).toBe(7.27)
  })

  it('negative CAGR shrinks the value and has no doubling time', () => {
    // $10,000 × 0.95^2 = $10,000 × 0.9025 = $9,025.00.
    const r = calculateCagr({ mode: 'future-value', beginningValue: 10000, cagrPercent: -5, years: 2 })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingValue)).toBe(9025)
    expect(r.doublingTimeYears).toBeNull()
  })

  it('zero CAGR leaves the value unchanged', () => {
    const r = calculateCagr({ mode: 'future-value', beginningValue: 10000, cagrPercent: 0, years: 10 })
    expect(r.isValid).toBe(true)
    expect(r2(r.endingValue)).toBe(10000)
    expect(r2(r.totalGrowthPercent)).toBe(0)
    expect(r.doublingTimeYears).toBeNull()
  })
})

describe('CAGR — edge cases', () => {
  it('ending value of zero is a −100% CAGR (total loss)', () => {
    const r = calculateCagr({ mode: 'cagr', beginningValue: 10000, endingValue: 0, years: 5 })
    expect(r.isValid).toBe(true)
    expect(r.cagrPercent).toBe(-100)
    expect(r2(r.totalGrowthPercent)).toBe(-100)
    expect(r.doublingTimeYears).toBeNull()
  })

  it('beginning value of zero or negative is invalid', () => {
    for (const beginningValue of [0, -1000]) {
      const r = calculateCagr({ mode: 'cagr', beginningValue, endingValue: 2000, years: 5 })
      expect(r.isValid).toBe(false)
      expect(r.validationErrors.length).toBeGreaterThan(0)
      expect(isFinite(r.cagrPercent)).toBe(true)
    }
  })

  it('years of zero or negative is invalid in both modes', () => {
    for (const years of [0, -3]) {
      const a = calculateCagr({ mode: 'cagr', beginningValue: 1000, endingValue: 2000, years })
      const b = calculateCagr({ mode: 'future-value', beginningValue: 1000, cagrPercent: 8, years })
      expect(a.isValid).toBe(false)
      expect(b.isValid).toBe(false)
    }
  })

  it('negative ending value is invalid', () => {
    const r = calculateCagr({ mode: 'cagr', beginningValue: 1000, endingValue: -500, years: 5 })
    expect(r.isValid).toBe(false)
  })

  it('future-value CAGR of −100% or below is invalid', () => {
    for (const cagrPercent of [-100, -150]) {
      const r = calculateCagr({ mode: 'future-value', beginningValue: 1000, cagrPercent, years: 5 })
      expect(r.isValid).toBe(false)
    }
  })

  it('missing inputs are invalid, never NaN', () => {
    const a = calculateCagr({ mode: 'cagr', beginningValue: 1000, years: 5 })
    const b = calculateCagr({ mode: 'future-value', beginningValue: 1000, years: 5 })
    expect(a.isValid).toBe(false)
    expect(b.isValid).toBe(false)
    for (const r of [a, b]) {
      expect(isFinite(r.cagrPercent)).toBe(true)
      expect(isFinite(r.endingValue)).toBe(true)
      expect(isFinite(r.totalGrowthPercent)).toBe(true)
    }
  })
})
