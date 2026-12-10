import { describe, it, expect } from 'vitest'
import {
  calculateCapitalGains,
  CAPITAL_GAINS_TAX_DATA,
  NIIT_THRESHOLDS,
  CAPITAL_LOSS_DEDUCTION_LIMIT,
  type CapitalGainsInput
} from '../capitalGains'

// Regression tests for the Capital Gains Tax Calculator (kitaaab.org).
// Thresholds/brackets are the IRS figures supplied for this build
// (Rev. Proc. 2024-40 for 2025, Rev. Proc. 2025-32 for 2026,
// Rev. Proc. 2026-35 for 2027; NIIT IRC §1411). Every expected value
// below is computed by hand from those tables in the test comments.

const r2 = (n: number) => Math.round(n * 100) / 100

const defaults: CapitalGainsInput = {
  purchasePricePerShare: 50,
  shares: 200,
  buyFees: 0,
  salePricePerShare: 90,
  sellFees: 0,
  holdingPeriod: 'long',
  filingStatus: 'single',
  otherTaxableIncome: 60000,
  taxYear: 2026,
  capitalLosses: 0,
  stateRatePercent: 0,
  includeNiit: false
}

describe('capital gains — calculator defaults (200 shares, $50 → $90, single, 2026, $60,000 other income)', () => {
  it('gain $8,000; LT tax $1,200 (all 15%); ST tax $1,760 (22%); saving $560', () => {
    // Basis 200×$50 = $10,000; proceeds 200×$90 = $18,000; gain $8,000.
    // 2026 single 0% ceiling is $49,450 < $60,000 other income, so the whole
    // gain stacks in the 15% band: $8,000 × 15% = $1,200.
    // Short-term: $60,000→$68,000 both sit in the 22% ordinary bracket
    // ($50,400–$105,700): $8,000 × 22% = $1,760. Difference $560.
    const r = calculateCapitalGains(defaults)
    expect(r.isValid).toBe(true)
    expect(r.basis).toBe(10000)
    expect(r.proceeds).toBe(18000)
    expect(r.grossGain).toBe(8000)
    expect(r.netGain).toBe(8000)
    expect(r.band0Amount).toBe(0)
    expect(r.band15Amount).toBe(8000)
    expect(r.band20Amount).toBe(0)
    expect(r.longTermFederalTax).toBe(1200)
    expect(r.shortTermFederalTax).toBe(1760)
    expect(r.federalTax).toBe(1200)
    expect(r.holdingPeriodSaving).toBe(560)
    expect(r.effectiveFederalRatePercent).toBe(15)
    expect(r.afterTaxProceeds).toBe(16800) // $18,000 − $1,200
  })

  it('short-term toggle selects the short-term tax but both are still computed', () => {
    const r = calculateCapitalGains({ ...defaults, holdingPeriod: 'short' })
    expect(r.federalTax).toBe(1760)
    expect(r.longTermFederalTax).toBe(1200)
    expect(r.effectiveFederalRatePercent).toBe(22)
    expect(r.afterTaxProceeds).toBe(16240)
  })
})

describe('capital gains — 0% band and straddle (single, 2026)', () => {
  it('other income $40,000, gain $8,000 → LT tax $0 (headroom $9,450 covers the gain)', () => {
    // 0% ceiling $49,450 − $40,000 = $9,450 of 0% headroom ≥ $8,000 gain.
    const r = calculateCapitalGains({ ...defaults, otherTaxableIncome: 40000 })
    expect(r.band0Amount).toBe(8000)
    expect(r.band15Amount).toBe(0)
    expect(r.longTermFederalTax).toBe(0)
    expect(r.federalTax).toBe(0)
    // Short-term for comparison: $40,000→$48,000 inside the 12% bracket
    // ($12,400–$50,400): $8,000 × 12% = $960.
    expect(r.shortTermFederalTax).toBe(960)
  })

  it('straddle: other income $45,000, gain $10,000 → $4,450 at 0% + $5,550 at 15% = $832.50', () => {
    // Buy 200 @ $50, sell @ $100 → gain $10,000.
    // 0% headroom: $49,450 − $45,000 = $4,450. Remainder $5,550 × 15% = $832.50.
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 100,
      otherTaxableIncome: 45000
    })
    expect(r.netGain).toBe(10000)
    expect(r.band0Amount).toBe(4450)
    expect(r.band15Amount).toBe(5550)
    expect(r.band20Amount).toBe(0)
    expect(r.longTermFederalTax).toBe(832.5)
  })
})

describe('capital gains — 20% band and MFS', () => {
  it('single 2026, other income $540,000, gain $20,000 → $5,500 at 15% + $14,500 at 20% = $3,725', () => {
    // Buy 200 @ $50, sell @ $150 → gain $20,000. 15% ceiling $545,500:
    // headroom $545,500 − $540,000 = $5,500 at 15% ($825), rest $14,500 at 20% ($2,900).
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 150,
      otherTaxableIncome: 540000
    })
    expect(r.band0Amount).toBe(0)
    expect(r.band15Amount).toBe(5500)
    expect(r.band20Amount).toBe(14500)
    expect(r.longTermFederalTax).toBe(3725)
  })

  it('MFS 2026, other income $300,000, gain $20,000 → $6,850 at 15% + $13,150 at 20% = $3,657.50', () => {
    // MFS 15% ceiling is $306,850 (half the MFJ ceiling): headroom $6,850
    // at 15% ($1,027.50), remainder $13,150 at 20% ($2,630).
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 150,
      filingStatus: 'mfs',
      otherTaxableIncome: 300000
    })
    expect(r.fifteenRateCeiling).toBe(306850)
    expect(r.band15Amount).toBe(6850)
    expect(r.band20Amount).toBe(13150)
    expect(r.longTermFederalTax).toBe(3657.5)
  })
})

describe('capital gains — losses, offsets, NIIT, state tax', () => {
  it('loss: buy 200 @ $90, sell @ $50 → −$8,000; deductible $3,000, carryforward $5,000', () => {
    const r = calculateCapitalGains({
      ...defaults,
      purchasePricePerShare: 90,
      salePricePerShare: 50
    })
    expect(r.netGain).toBe(-8000)
    expect(r.isGain).toBe(false)
    expect(r.federalTax).toBe(0)
    expect(r.longTermFederalTax).toBe(0)
    expect(r.shortTermFederalTax).toBe(0)
    expect(r.deductibleLoss).toBe(3000)
    expect(r.lossCarryforward).toBe(5000)
    expect(r.afterTaxProceeds).toBe(10000)
  })

  it('MFS loss limit is $1,500: deductible $1,500, carryforward $6,500', () => {
    const r = calculateCapitalGains({
      ...defaults,
      purchasePricePerShare: 90,
      salePricePerShare: 50,
      filingStatus: 'mfs'
    })
    expect(r.deductibleLoss).toBe(1500)
    expect(r.lossCarryforward).toBe(6500)
  })

  it('capital losses offset the gain: $8,000 gain − $3,000 losses = $5,000 net, LT tax $750', () => {
    const r = calculateCapitalGains({ ...defaults, capitalLosses: 3000 })
    expect(r.netGain).toBe(5000)
    expect(r.longTermFederalTax).toBe(750) // $5,000 × 15%
  })

  it('NIIT on, single other income $250,000, gain $8,000 → NIIT $304 (3.8% of full gain)', () => {
    // MAGI approx $258,000; excess over $200,000 = $58,000; lesser of
    // ($8,000, $58,000) = $8,000 × 3.8% = $304.
    const r = calculateCapitalGains({ ...defaults, otherTaxableIncome: 250000, includeNiit: true })
    expect(r.niit).toBe(304)
    expect(r.totalTax).toBe(1200 + 304)
  })

  it('NIIT partial: other income $195,000, gain $8,000 → NIIT $114 (3.8% of $3,000 excess)', () => {
    // MAGI approx $203,000; excess $3,000 < gain $8,000 → $3,000 × 3.8% = $114.
    const r = calculateCapitalGains({ ...defaults, otherTaxableIncome: 195000, includeNiit: true })
    expect(r.niit).toBe(114)
  })

  it('NIIT off by default and zero below the threshold', () => {
    expect(calculateCapitalGains({ ...defaults, otherTaxableIncome: 250000 }).niit).toBe(0)
    expect(calculateCapitalGains({ ...defaults, includeNiit: true }).niit).toBe(0)
  })

  it('state tax: 5% on the $8,000 gain = $400; after-tax proceeds $16,400', () => {
    const r = calculateCapitalGains({ ...defaults, stateRatePercent: 5 })
    expect(r.stateTax).toBe(400)
    expect(r.totalTax).toBe(1600)
    expect(r.afterTaxProceeds).toBe(16400)
  })
})

describe('capital gains — article worked example (fees in basis and proceeds)', () => {
  it('buy 100 @ $50 + $10 fee, sell 100 @ $80 − $10 fee → gain $2,980, LT tax $447.00', () => {
    // Basis $5,000 + $10 = $5,010. Proceeds $8,000 − $10 = $7,990.
    // Gain $2,980. Single 2026, other income $60,000 > $49,450 ceiling,
    // so all at 15%: $2,980 × 15% = $447.00.
    const r = calculateCapitalGains({
      ...defaults,
      purchasePricePerShare: 50,
      shares: 100,
      buyFees: 10,
      salePricePerShare: 80,
      sellFees: 10
    })
    expect(r.basis).toBe(5010)
    expect(r.proceeds).toBe(7990)
    expect(r.netGain).toBe(2980)
    expect(r.longTermFederalTax).toBe(447)
  })

  it('FAQ figure: $10,000 long-term gain at 15% = $1,500; short-term at 22% = $2,200', () => {
    const r = calculateCapitalGains({ ...defaults, salePricePerShare: 100 })
    expect(r.netGain).toBe(10000)
    expect(r.longTermFederalTax).toBe(1500)
    expect(r.shortTermFederalTax).toBe(2200)
  })
})

describe('capital gains — other years and statuses', () => {
  it('MFJ 2025, other income $90,000, gain $10,000 → $6,700 at 0% + $3,300 at 15% = $495', () => {
    // 2025 MFJ 0% ceiling $96,700; headroom $6,700; $3,300 × 15% = $495.
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 100,
      filingStatus: 'mfj',
      otherTaxableIncome: 90000,
      taxYear: 2025
    })
    expect(r.band0Amount).toBe(6700)
    expect(r.band15Amount).toBe(3300)
    expect(r.longTermFederalTax).toBe(495)
  })

  it('HoH 2027, other income $60,000, gain $10,000 → $8,350 at 0% + $1,650 at 15% = $247.50', () => {
    // 2027 HoH 0% ceiling $68,350; headroom $8,350; $1,650 × 15% = $247.50.
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 100,
      filingStatus: 'hoh',
      otherTaxableIncome: 60000,
      taxYear: 2027
    })
    expect(r.band0Amount).toBe(8350)
    expect(r.band15Amount).toBe(1650)
    expect(r.longTermFederalTax).toBe(247.5)
  })

  it('short-term bracket crossing: single 2026, other income $50,000, gain $10,000 → $2,160', () => {
    // $400 fills the 12% bracket (up to $50,400): $48. Remaining $9,600 at
    // 22%: $2,112. Total $2,160.
    const r = calculateCapitalGains({
      ...defaults,
      salePricePerShare: 100,
      holdingPeriod: 'short',
      otherTaxableIncome: 50000
    })
    expect(r.shortTermFederalTax).toBe(2160)
    expect(r.federalTax).toBe(2160)
  })
})

describe('capital gains — bracket/threshold tables pinned to the IRS figures', () => {
  it('long-term ceilings for all three years', () => {
    expect(CAPITAL_GAINS_TAX_DATA[2025].longTermCeilings).toEqual({
      single: { zero: 48350, fifteen: 533400 },
      mfj: { zero: 96700, fifteen: 600050 },
      hoh: { zero: 64750, fifteen: 566700 },
      mfs: { zero: 48350, fifteen: 300000 }
    })
    expect(CAPITAL_GAINS_TAX_DATA[2026].longTermCeilings).toEqual({
      single: { zero: 49450, fifteen: 545500 },
      mfj: { zero: 98900, fifteen: 613700 },
      hoh: { zero: 66200, fifteen: 579600 },
      mfs: { zero: 49450, fifteen: 306850 }
    })
    expect(CAPITAL_GAINS_TAX_DATA[2027].longTermCeilings).toEqual({
      single: { zero: 51050, fifteen: 563200 },
      mfj: { zero: 102100, fifteen: 633600 },
      hoh: { zero: 68350, fifteen: 598400 },
      mfs: { zero: 51050, fifteen: 316800 }
    })
  })

  it('ordinary bracket ceilings spot-checks (all years, all statuses)', () => {
    expect(CAPITAL_GAINS_TAX_DATA[2025].ordinaryCeilings.single).toEqual([11925, 48475, 103350, 197300, 250525, 626350])
    expect(CAPITAL_GAINS_TAX_DATA[2025].ordinaryCeilings.mfj).toEqual([23850, 96950, 206700, 394600, 501050, 751600])
    expect(CAPITAL_GAINS_TAX_DATA[2025].ordinaryCeilings.hoh).toEqual([17000, 64850, 103350, 197300, 250500, 626350])
    expect(CAPITAL_GAINS_TAX_DATA[2025].ordinaryCeilings.mfs).toEqual([11925, 48475, 103350, 197300, 250525, 375800])
    expect(CAPITAL_GAINS_TAX_DATA[2026].ordinaryCeilings.single).toEqual([12400, 50400, 105700, 201775, 256225, 640600])
    expect(CAPITAL_GAINS_TAX_DATA[2026].ordinaryCeilings.mfj).toEqual([24800, 100800, 211400, 403550, 512450, 768700])
    expect(CAPITAL_GAINS_TAX_DATA[2026].ordinaryCeilings.hoh).toEqual([17700, 67450, 105700, 201750, 256200, 640600])
    expect(CAPITAL_GAINS_TAX_DATA[2026].ordinaryCeilings.mfs).toEqual([12400, 50400, 105700, 201775, 256225, 384350])
    expect(CAPITAL_GAINS_TAX_DATA[2027].ordinaryCeilings.single).toEqual([12800, 52025, 109125, 208325, 264550, 661375])
    expect(CAPITAL_GAINS_TAX_DATA[2027].ordinaryCeilings.mfj).toEqual([25600, 104050, 218250, 416650, 529100, 793650])
    expect(CAPITAL_GAINS_TAX_DATA[2027].ordinaryCeilings.hoh).toEqual([18250, 69650, 109100, 208300, 264550, 661350])
    expect(CAPITAL_GAINS_TAX_DATA[2027].ordinaryCeilings.mfs).toEqual([12800, 52025, 109125, 208325, 264550, 396825])
  })

  it('NIIT thresholds and loss limits', () => {
    expect(NIIT_THRESHOLDS).toEqual({ single: 200000, mfj: 250000, hoh: 200000, mfs: 125000 })
    expect(CAPITAL_LOSS_DEDUCTION_LIMIT).toEqual({ single: 3000, mfj: 3000, hoh: 3000, mfs: 1500 })
  })

  it('effective rate rounds to the cent on the straddle example (8.33%)', () => {
    const r = calculateCapitalGains({ ...defaults, salePricePerShare: 100, otherTaxableIncome: 45000 })
    expect(r2(r.effectiveFederalRatePercent)).toBe(8.33) // $832.50 / $10,000
  })
})
