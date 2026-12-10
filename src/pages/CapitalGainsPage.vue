<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { updatePageSeo } from '@/utils/seo'
import { generateCalculatorSchema } from '@/utils/structuredData'
import { formatCurrency, formatPercent, copyToClipboard } from '@/utils/formatters'
import {
  calculateCapitalGains,
  CAPITAL_GAINS_TAX_DATA,
  type FilingStatus,
  type HoldingPeriod,
  type TaxYear
} from '@/calculations/capitalGains'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import FAQAccordion from '@/components/ui/FAQAccordion.vue'
import RelatedTools from '@/components/ui/RelatedTools.vue'
import DisclaimerNotice from '@/components/ui/DisclaimerNotice.vue'
import { RouterLink } from 'vue-router'
import { tools } from '@/data/tools'
import {
  Landmark,
  RotateCcw,
  Copy,
  Check,
  AlertCircle,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Sliders,
  ArrowRight,
  Scale
} from '@lucide/vue'

const currentTool = tools.find(t => t.slug === 'capital-gains-tax-calculator')!

onMounted(() => {
  updatePageSeo({
    title: currentTool.title,
    description: currentTool.fullDescription,
    path: currentTool.path,
    jsonLd: generateCalculatorSchema(currentTool)
  })
})

// Amounts are always USD — no currency selector (it would only relabel the
// symbol without converting values; US federal tax is computed in USD).
const currency = 'USD'
const copied = ref(false)

// Input fields (defaults: 200 shares bought at $50, sold at $90, long-term,
// single, $60,000 other taxable income, 2026)
const purchasePricePerShare = ref<number | null>(50)
const shares = ref<number | null>(200)
const buyFees = ref<number | null>(0)
const salePricePerShare = ref<number | null>(90)
const sellFees = ref<number | null>(0)
const holdingPeriod = ref<HoldingPeriod>('long')
const filingStatus = ref<FilingStatus>('single')
const otherTaxableIncome = ref<number | null>(60000)
const taxYear = ref<TaxYear>(2026)
const capitalLosses = ref<number | null>(0)
const stateRatePercent = ref<number | null>(0)
const includeNiit = ref(false)

function resetForm() {
  purchasePricePerShare.value = 50
  shares.value = 200
  buyFees.value = 0
  salePricePerShare.value = 90
  sellFees.value = 0
  holdingPeriod.value = 'long'
  filingStatus.value = 'single'
  otherTaxableIncome.value = 60000
  taxYear.value = 2026
  capitalLosses.value = 0
  stateRatePercent.value = 0
  includeNiit.value = false
}

const result = computed(() =>
  calculateCapitalGains({
    purchasePricePerShare: purchasePricePerShare.value ?? 0,
    shares: shares.value ?? 0,
    buyFees: buyFees.value ?? 0,
    salePricePerShare: salePricePerShare.value ?? 0,
    sellFees: sellFees.value ?? 0,
    holdingPeriod: holdingPeriod.value,
    filingStatus: filingStatus.value,
    otherTaxableIncome: otherTaxableIncome.value ?? 0,
    taxYear: taxYear.value,
    capitalLosses: capitalLosses.value ?? 0,
    stateRatePercent: stateRatePercent.value ?? 0,
    includeNiit: includeNiit.value
  })
)

const classification = computed(() =>
  holdingPeriod.value === 'long' ? 'Long-term (held more than 1 year)' : 'Short-term (held 1 year or less)'
)

// 2026 long-term threshold table (static content; 2025/2027 are in the calculator)
const thresholds2026 = CAPITAL_GAINS_TAX_DATA[2026].longTermCeilings
const filingStatusLabels: { key: FilingStatus; label: string }[] = [
  { key: 'single', label: 'Single' },
  { key: 'mfj', label: 'Married filing jointly' },
  { key: 'hoh', label: 'Head of household' },
  { key: 'mfs', label: 'Married filing separately' }
]

async function handleCopy() {
  const r = result.value
  const lines = [
    'Capital Gains Tax Summary',
    '-------------------------------------',
    `Cost Basis: ${formatCurrency(r.basis, currency)}`,
    `Proceeds: ${formatCurrency(r.proceeds, currency)}`,
    `Net ${r.isGain ? 'Gain' : 'Loss'}: ${formatCurrency(r.netGain, currency)} (${classification.value})`,
    r.isGain ? `Federal Tax: ${formatCurrency(r.federalTax, currency)} (${formatPercent(r.effectiveFederalRatePercent)} effective)` : '',
    r.isGain ? `Long-Term Tax: ${formatCurrency(r.longTermFederalTax, currency)} | Short-Term Tax: ${formatCurrency(r.shortTermFederalTax, currency)}` : '',
    r.niit > 0 ? `Net Investment Income Tax: ${formatCurrency(r.niit, currency)}` : '',
    r.stateTax > 0 ? `State Tax: ${formatCurrency(r.stateTax, currency)}` : '',
    `After-Tax Proceeds: ${formatCurrency(r.afterTaxProceeds, currency)}`
  ].filter(Boolean)

  const ok = await copyToClipboard(lines.join('\n'))
  if (ok) {
    copied.value = true
    setTimeout(() => { copied.value = false }, 2500)
  }
}
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
    <Breadcrumbs :items="[
      { name: 'Investing', path: '/tools/investing/' },
      { name: 'Capital Gains Tax Calculator' }
    ]" />

    <!-- Tool Instrument Header -->
    <div class="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] bg-[#E7F4F1] px-3 py-1 rounded-full mb-2.5">
          <Landmark class="w-3.5 h-3.5" />
          <span>US Federal Tax Instrument</span>
        </div>
        <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2">
          {{ currentTool.name }}
        </h1>
        <p class="text-sm sm:text-base text-[#64748B] max-w-2xl leading-relaxed">
          {{ currentTool.fullDescription }}
        </p>
      </div>

      <div class="flex items-center gap-2.5 self-start md:self-end">
        <button
          type="button"
          @click="resetForm"
          class="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-[#CBD5E1] px-3 py-2 rounded-xl text-[#64748B] hover:text-[#0F766E] hover:border-[#0F766E] transition-all shadow-2xs"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>

    <!-- Main Instrument Console Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
      <!-- Left Panel: Interactive Console Controls -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
        <div class="flex items-center justify-between pb-4 mb-6 border-b border-[#F1F5F9]">
          <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#475569]">
            <Sliders class="w-4 h-4 text-[#0F766E]" />
            <span>Sale &amp; Tax Controls</span>
          </div>
          <span class="text-[11px] text-[#94A3B8] font-medium">Enter values to update instantly</span>
        </div>

        <form @submit.prevent class="space-y-6">
          <!-- Purchase / Sale -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="purchase-price" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Purchase Price per Share
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="purchase-price"
                  v-model.number="purchasePricePerShare"
                  type="number"
                  min="0"
                  step="0.01"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="sale-price" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Sale Price per Share
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="sale-price"
                  v-model.number="salePricePerShare"
                  type="number"
                  min="0"
                  step="0.01"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="shares" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Number of Shares
              </label>
              <input
                id="shares"
                v-model.number="shares"
                type="number"
                min="0"
                step="1"
                class="w-full px-3 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="other-income" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Other Taxable Income
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="other-income"
                  v-model.number="otherTaxableIncome"
                  type="number"
                  min="0"
                  step="1000"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
              <p class="text-[11px] text-[#64748B] mt-1">Taxable income before this gain — it fills the 0% band first.</p>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="buy-fees" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Buy Fees / Commission
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="buy-fees"
                  v-model.number="buyFees"
                  type="number"
                  min="0"
                  step="0.01"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="sell-fees" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Sell Fees / Commission
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="sell-fees"
                  v-model.number="sellFees"
                  type="number"
                  min="0"
                  step="0.01"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
          </div>

          <!-- Holding Period Toggle -->
          <div class="bg-[#F8FAFC] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0]">
            <span class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-2">Holding Period</span>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                @click="holdingPeriod = 'long'"
                :class="holdingPeriod === 'long' ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'"
                class="text-xs font-bold px-3 py-2.5 rounded-xl border transition-colors"
              >
                Long-Term (more than 1 year)
              </button>
              <button
                type="button"
                @click="holdingPeriod = 'short'"
                :class="holdingPeriod === 'short' ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'"
                class="text-xs font-bold px-3 py-2.5 rounded-xl border transition-colors"
              >
                Short-Term (1 year or less)
              </button>
            </div>
          </div>

          <!-- Filing Status / Tax Year -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="filing-status" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Filing Status
              </label>
              <select
                id="filing-status"
                v-model="filingStatus"
                class="w-full px-3 py-2 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              >
                <option value="single">Single</option>
                <option value="mfj">Married filing jointly</option>
                <option value="hoh">Head of household</option>
                <option value="mfs">Married filing separately</option>
              </select>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="tax-year" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Tax Year
              </label>
              <select
                id="tax-year"
                v-model.number="taxYear"
                class="w-full px-3 py-2 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              >
                <option :value="2025">2025</option>
                <option :value="2026">2026</option>
                <option :value="2027">2027</option>
              </select>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="capital-losses" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Capital Losses to Offset
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="capital-losses"
                  v-model.number="capitalLosses"
                  type="number"
                  min="0"
                  step="100"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="state-rate" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                State Tax Rate (%)
              </label>
              <input
                id="state-rate"
                v-model.number="stateRatePercent"
                type="number"
                min="0"
                step="0.1"
                class="w-full px-3 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              <p class="text-[11px] text-[#64748B] mt-1">Optional flat rate on the net gain. Leave at 0 to exclude state tax.</p>
            </div>
          </div>

          <!-- NIIT Toggle -->
          <label class="flex items-start gap-3 bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] cursor-pointer">
            <input
              v-model="includeNiit"
              type="checkbox"
              class="mt-0.5 w-4 h-4 accent-[#0F766E]"
            />
            <span>
              <span class="block text-xs font-bold uppercase tracking-wider text-[#334155]">Include 3.8% Net Investment Income Tax</span>
              <span class="block text-[11px] text-[#64748B] mt-0.5">
                Applies above MAGI thresholds of $200,000 (single / head of household), $250,000 (joint) or $125,000 (separate). MAGI is approximated as other taxable income plus the net gain.
              </span>
            </span>
          </label>
        </form>

        <!-- Validation Errors -->
        <div v-if="!result.isValid && result.validationErrors.length > 0" class="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div class="flex items-start gap-2.5">
            <AlertCircle class="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div class="text-xs text-amber-900 space-y-1">
              <p class="font-bold">Check your inputs:</p>
              <ul class="list-disc pl-4 space-y-0.5">
                <li v-for="(err, i) in result.validationErrors" :key="i">{{ err }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Panel: Result Console -->
      <div class="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-[#0B3B39] via-[#0F766E] to-[#115E59] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div class="relative z-10">
          <div class="flex items-center justify-between pb-4 mb-6 border-b border-white/15">
            <div class="flex items-center gap-2">
              <Landmark class="w-4 h-4 text-[#99F6E4]" />
              <span class="text-xs font-bold uppercase tracking-wider text-[#99F6E4]">Federal Tax Estimate</span>
            </div>
            <button
              type="button"
              @click="handleCopy"
              class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all active:scale-95 border border-white/10"
            >
              <component :is="copied ? Check : Copy" class="w-3.5 h-3.5 text-[#99F6E4]" />
              <span>{{ copied ? 'Copied' : 'Copy Summary' }}</span>
            </button>
          </div>

          <!-- Gain state -->
          <div v-if="result.isGain" class="mb-6">
            <span class="text-xs uppercase tracking-wider text-white/70 font-semibold block mb-1">
              {{ classification }} — Net Gain {{ formatCurrency(result.netGain, currency) }}
            </span>
            <div class="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {{ formatCurrency(result.federalTax, currency) }}
            </div>
            <p class="text-xs text-[#99F6E4] mt-2">
              Federal tax at an effective rate of <strong>{{ formatPercent(result.effectiveFederalRatePercent) }}</strong> on the gain.
              After-tax proceeds: <strong>{{ formatCurrency(result.afterTaxProceeds, currency) }}</strong>.
            </p>
          </div>

          <!-- Loss state -->
          <div v-else class="mb-6">
            <span class="text-xs uppercase tracking-wider text-white/70 font-semibold block mb-1">
              {{ classification }} — Net Loss {{ formatCurrency(Math.abs(result.netGain), currency) }}
            </span>
            <div class="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {{ formatCurrency(0, currency) }}
            </div>
            <p class="text-xs text-[#99F6E4] mt-2 leading-relaxed">
              No federal tax on a loss. You can deduct <strong>{{ formatCurrency(result.deductibleLoss, currency) }}</strong> against
              ordinary income this year<template v-if="result.lossCarryforward > 0"> and carry forward <strong>{{ formatCurrency(result.lossCarryforward, currency) }}</strong> to future years</template>.
            </p>
          </div>

          <!-- Long-term band breakdown -->
          <div v-if="result.isGain" class="mb-6 bg-black/20 p-4 rounded-2xl border border-white/10">
            <div class="flex items-center gap-1.5 text-xs font-bold text-white mb-2.5">
              <Scale class="w-3.5 h-3.5 text-[#99F6E4]" />
              <span>Long-Term Band Breakdown</span>
            </div>
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between">
                <span class="text-white/70">Taxed at 0%</span>
                <span class="font-bold">{{ formatCurrency(result.band0Amount, currency) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/70">Taxed at 15%</span>
                <span class="font-bold">{{ formatCurrency(result.band15Amount, currency) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/70">Taxed at 20%</span>
                <span class="font-bold">{{ formatCurrency(result.band20Amount, currency) }}</span>
              </div>
              <div class="flex justify-between pt-1.5 border-t border-white/10">
                <span class="text-white/70">0% ceiling / 15% ceiling ({{ taxYear }})</span>
                <span class="font-bold">{{ formatCurrency(result.zeroRateCeiling, currency) }} / {{ formatCurrency(result.fifteenRateCeiling, currency) }}</span>
              </div>
            </div>
          </div>

          <!-- Short vs long comparison -->
          <div v-if="result.isGain" class="mb-6 bg-black/25 p-4 rounded-2xl border border-white/10">
            <div class="flex items-center gap-1.5 text-xs font-bold text-[#99F6E4] uppercase tracking-wider mb-2.5">
              <ShieldCheck class="w-4 h-4 text-emerald-300" />
              <span>Short-Term vs. Long-Term</span>
            </div>
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between">
                <span class="text-white/70">If held 1 year or less (short-term)</span>
                <span class="font-bold">{{ formatCurrency(result.shortTermFederalTax, currency) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white/70">If held more than 1 year (long-term)</span>
                <span class="font-bold">{{ formatCurrency(result.longTermFederalTax, currency) }}</span>
              </div>
              <div v-if="result.holdingPeriodSaving > 0" class="mt-2.5 pt-2 border-t border-white/10 flex justify-between">
                <span class="text-emerald-200 font-semibold">Holding over a year saves</span>
                <span class="text-emerald-300 font-black text-sm">{{ formatCurrency(result.holdingPeriodSaving, currency) }}</span>
              </div>
            </div>
          </div>

          <!-- Secondary metrics -->
          <div class="grid grid-cols-2 gap-3 mb-6">
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <DollarSign class="w-3.5 h-3.5" />
                <span>Cost Basis</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.basis, currency) }}</div>
              <span class="text-[10px] text-white/60">Purchase + buy fees</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <TrendingUp class="w-3.5 h-3.5" />
                <span>Proceeds</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.proceeds, currency) }}</div>
              <span class="text-[10px] text-white/60">Sale − sell fees</span>
            </div>
            <div v-if="result.niit > 0" class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <Landmark class="w-3.5 h-3.5" />
                <span>NIIT (3.8%)</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.niit, currency) }}</div>
              <span class="text-[10px] text-white/60">Above {{ formatCurrency(result.niitThreshold, currency) }} MAGI</span>
            </div>
            <div v-if="result.stateTax > 0" class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <Landmark class="w-3.5 h-3.5" />
                <span>State Tax</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.stateTax, currency) }}</div>
              <span class="text-[10px] text-white/60">At your entered rate</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <DollarSign class="w-3.5 h-3.5" />
                <span>Total Tax</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.totalTax, currency) }}</div>
              <span class="text-[10px] text-white/60">Federal + NIIT + state</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <ShieldCheck class="w-3.5 h-3.5" />
                <span>After-Tax Proceeds</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.afterTaxProceeds, currency) }}</div>
              <span class="text-[10px] text-white/60">What you keep</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Educational Content -->
    <div class="space-y-6 mb-12">
      <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
        <h2 class="text-xl font-bold text-[#0F172A] mb-3">How Capital Gains Tax Works</h2>
        <p class="text-sm text-[#64748B] leading-relaxed mb-3">
          When you sell an asset for more than you paid, the profit is a capital gain. How it is taxed depends first on how long you held it. Hold for <strong class="text-[#0F172A]">more than one year</strong> and the gain is long-term, taxed at the preferential federal rates of <strong class="text-[#0F172A]">0%, 15% or 20%</strong>. Hold for <strong class="text-[#0F172A]">one year or less</strong> and the gain is short-term, taxed as ordinary income at your marginal bracket. The rules are set out in
          <a href="https://www.irs.gov/taxtopics/tc409" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">IRS Topic No. 409</a>.
        </p>
        <p class="text-sm text-[#64748B] leading-relaxed mb-3">
          The long-term rate is not chosen by the size of the gain alone. Your other taxable income fills the bands first: gain that lands below the 0% ceiling for your filing status is taxed at 0%, the part up to the 15% ceiling at 15%, and anything above that at 20%. That stacking is why the calculator asks for your other taxable income — the same $8,000 gain can be taxed at $0, $1,200 or more depending on where it lands.
        </p>
        <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#CBD5E1] font-mono text-xs text-[#1E293B] overflow-x-auto space-y-1">
          <div>Cost Basis = (Purchase Price × Shares) + Buy Fees</div>
          <div>Proceeds = (Sale Price × Shares) − Sell Fees</div>
          <div>Capital Gain = Proceeds − Cost Basis − Capital Losses</div>
          <div>Long-Term Tax = 0% / 15% / 20% bands stacked on other taxable income</div>
        </div>
        <p class="text-sm text-[#64748B] leading-relaxed mt-3">
          Fees matter on both sides: buy fees raise your cost basis and sell fees reduce your proceeds, so both shrink the taxable gain. If you accumulated shares at several prices, work out your weighted cost first with our
          <RouterLink to="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</RouterLink>,
          and see the pre-tax return with the
          <RouterLink to="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">ROI Calculator</RouterLink>.
          Broker commissions on the trade itself can be estimated with the
          <RouterLink to="/commission-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Commission Calculator</RouterLink>.
        </p>
      </section>

      <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
        <h2 class="text-xl font-bold text-[#0F172A] mb-3">2026 Long-Term Capital Gains Thresholds</h2>
        <p class="text-sm text-[#64748B] leading-relaxed mb-4">
          For tax year 2026 (IRS Rev. Proc. 2025-32), long-term gain is taxed at 0% while your taxable income stays at or below the first ceiling, at 15% up to the second ceiling, and at 20% above it. The calculator also carries the 2025 (Rev. Proc. 2024-40) and 2027 (Rev. Proc. 2026-35) tables — switch the tax year above to use them.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left border border-[#E2E8F0] rounded-xl overflow-hidden">
            <thead>
              <tr class="bg-[#F8FAFC] text-[#334155]">
                <th class="px-4 py-2.5 font-bold">Filing status</th>
                <th class="px-4 py-2.5 font-bold">0% up to</th>
                <th class="px-4 py-2.5 font-bold">15% up to</th>
                <th class="px-4 py-2.5 font-bold">20% above</th>
              </tr>
            </thead>
            <tbody class="text-[#475569]">
              <tr v-for="row in filingStatusLabels" :key="row.key" class="border-t border-[#E2E8F0]">
                <td class="px-4 py-2.5 font-semibold text-[#0F172A]">{{ row.label }}</td>
                <td class="px-4 py-2.5">{{ formatCurrency(thresholds2026[row.key].zero, currency) }}</td>
                <td class="px-4 py-2.5">{{ formatCurrency(thresholds2026[row.key].fifteen, currency) }}</td>
                <td class="px-4 py-2.5">{{ formatCurrency(thresholds2026[row.key].fifteen, currency) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-xs text-[#94A3B8] mt-3">Ceilings are taxable income (after deductions), not gross income. Your other income counts toward them before the gain is stacked on top.</p>
      </section>

      <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
        <h2 class="text-xl font-bold text-[#0F172A] mb-3">Short-Term vs. Long-Term: Worked Examples</h2>
        <p class="text-sm text-[#64748B] leading-relaxed mb-4">
          All three examples are single filers in 2026, computed by the same engine as the calculator above.
        </p>
        <div class="space-y-4 text-sm text-[#64748B] leading-relaxed">
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 1 — the calculator defaults: $8,000 gain, $60,000 other income</p>
            <p>Buy 200 shares at $50 ($10,000 basis), sell at $90 ($18,000 proceeds): an $8,000 gain. Other income of $60,000 already exceeds the $49,450 zero-rate ceiling, so the whole long-term gain is taxed at 15% — <strong class="text-[#0F172A]">$1,200</strong>. Sold within a year, the gain stacks into the 22% ordinary bracket — <strong class="text-[#0F172A]">$1,760</strong>. Holding past one year saves <strong class="text-[#0F172A]">$560</strong>.</p>
          </div>
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 2 — the 0% band: $8,000 gain, $40,000 other income</p>
            <p>With $40,000 of other taxable income there is $9,450 of headroom under the $49,450 ceiling, so the entire $8,000 long-term gain is taxed at 0% — <strong class="text-[#0F172A]">$0</strong> of federal tax. This is why lower-income years (between jobs, early retirement) are often used to realize gains deliberately.</p>
          </div>
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 3 — straddling the ceiling: $10,000 gain, $45,000 other income</p>
            <p>Only $4,450 of the gain fits under the ceiling ($49,450 − $45,000) and is taxed at 0%; the remaining $5,550 is taxed at 15%. Total federal tax: <strong class="text-[#0F172A]">$832.50</strong> — an effective rate of 8.33% on the gain, not a flat 15%.</p>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">Capital Losses</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            Losses are valuable: they offset gains dollar for dollar, which is why the calculator accepts a capital-losses input. If your losses exceed your gains, up to <strong class="text-[#0F172A]">$3,000</strong> of the remaining net loss (<strong class="text-[#0F172A]">$1,500</strong> if married filing separately) can offset ordinary income each year, and the excess carries forward to future years. Selling a losing position before year-end to bank the offset is known as tax-loss harvesting — but mind the wash-sale rule, which this calculator does not model.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">The 3.8% Net Investment Income Tax</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            Higher-income taxpayers can owe an extra <strong class="text-[#0F172A]">3.8%</strong> Net Investment Income Tax (IRC §1411) on the lesser of their net investment income or the amount their modified adjusted gross income exceeds <strong class="text-[#0F172A]">$200,000</strong> (single / head of household), <strong class="text-[#0F172A]">$250,000</strong> (married filing jointly) or <strong class="text-[#0F172A]">$125,000</strong> (married filing separately). Tick the NIIT box above to include it; the calculator approximates MAGI as other taxable income plus the net gain, so treat that figure as an estimate.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">Crypto and Real Estate</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            Cryptocurrency is treated as property by the IRS, so crypto sales follow the same short-term and long-term capital gains rules as stocks — enter the purchase and sale prices above. Real estate gains use the same federal rate bands, but a main home can qualify for the exclusion of up to <strong class="text-[#0F172A]">$250,000</strong> of gain for single filers and <strong class="text-[#0F172A]">$500,000</strong> for joint filers (IRS Topic No. 701), which this calculator does not apply. Unrecaptured depreciation on rental property (§1250) is also excluded.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">Assumptions &amp; Limitations</h2>
          <ul class="text-sm text-[#64748B] space-y-2 list-disc pl-4 leading-relaxed">
            <li v-for="(assumption, idx) in currentTool.assumptions" :key="idx">
              {{ assumption }}
            </li>
          </ul>
        </section>
      </div>
    </div>

    <!-- Learn More -->
    <div class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs mb-12">
      <h2 class="text-xl font-bold text-[#0F172A] mb-2">Learn More About Capital Gains Tax</h2>
      <p class="text-sm text-[#64748B] leading-relaxed mb-4">
        Read our step-by-step guide to calculating capital gains tax on a stock sale — cost basis with fees, the 0% band, short-term vs. long-term, and how losses offset gains.
      </p>
      <RouterLink
        to="/learn/how-to-calculate-capital-gains-tax-on-a-stock-sale/"
        class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
      >
        <span>Read How to Calculate Capital Gains Tax on a Stock Sale</span>
        <ArrowRight class="w-3.5 h-3.5" />
      </RouterLink>
    </div>

    <!-- FAQ Accordion -->
    <div class="mb-12">
      <h2 class="text-xl font-bold text-[#0F172A] mb-4">Frequently Asked Questions</h2>
      <FAQAccordion :items="currentTool.faqs" />
    </div>

    <!-- Related Tools & Guides -->
    <RelatedTools
      :current-slug="currentTool.slug"
      :tool-slugs="currentTool.relatedToolSlugs"
      :article-slugs="currentTool.relatedArticleSlugs"
      class="mb-12"
    />

    <!-- Disclaimer -->
    <DisclaimerNotice />
  </div>
</template>
