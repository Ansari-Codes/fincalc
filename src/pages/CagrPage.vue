<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { updatePageSeo } from '@/utils/seo'
import { generateCalculatorSchema } from '@/utils/structuredData'
import { formatCurrency, formatPercent, copyToClipboard } from '@/utils/formatters'
import { calculateCagr, type CagrMode } from '@/calculations/cagr'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import FAQAccordion from '@/components/ui/FAQAccordion.vue'
import RelatedTools from '@/components/ui/RelatedTools.vue'
import DisclaimerNotice from '@/components/ui/DisclaimerNotice.vue'
import { RouterLink } from 'vue-router'
import { tools } from '@/data/tools'
import {
  LineChart,
  RotateCcw,
  Copy,
  Check,
  AlertCircle,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Sliders,
  ArrowRight,
  Scale,
  Clock
} from '@lucide/vue'

const currentTool = tools.find(t => t.slug === 'cagr-calculator')!

onMounted(() => {
  updatePageSeo({
    title: currentTool.title,
    description: currentTool.fullDescription,
    path: currentTool.path,
    jsonLd: generateCalculatorSchema(currentTool)
  })
})

// Amounts are always USD — no currency selector (it would only relabel the
// symbol without converting values).
const currency = 'USD'
const copied = ref(false)

// Input fields (defaults: $10,000 growing to $16,105.10 over 5 years, which
// is a CAGR of exactly 10.00% because 1.1^5 = 1.61051)
const mode = ref<CagrMode>('cagr')
const beginningValue = ref<number | null>(10000)
const endingValue = ref<number | null>(16105.1)
const cagrPercentInput = ref<number | null>(8)
const years = ref<number | null>(5)

function resetForm() {
  mode.value = 'cagr'
  beginningValue.value = 10000
  endingValue.value = 16105.1
  cagrPercentInput.value = 8
  years.value = 5
}

const result = computed(() =>
  calculateCagr({
    mode: mode.value,
    beginningValue: beginningValue.value ?? NaN,
    endingValue: endingValue.value ?? undefined,
    cagrPercent: cagrPercentInput.value ?? undefined,
    years: years.value ?? NaN
  })
)

async function handleCopy() {
  const r = result.value
  if (!r.isValid) return
  const lines = [
    'CAGR Summary',
    '-------------------------------------',
    `Beginning Value: ${formatCurrency(r.beginningValue, currency)}`,
    `Ending Value: ${formatCurrency(r.endingValue, currency)}`,
    `Years: ${r.years}`,
    `CAGR: ${formatPercent(r.cagrPercent)} per year`,
    `Total Growth: ${formatPercent(r.totalGrowthPercent)} (${formatCurrency(r.gain, currency)})`,
    r.doublingTimeYears !== null
      ? `Doubling Time: ${r.doublingTimeYears.toFixed(2)} years`
      : 'Doubling Time: — (CAGR is not positive)'
  ]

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
      { name: 'CAGR Calculator' }
    ]" />

    <!-- Tool Instrument Header -->
    <div class="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] bg-[#E7F4F1] px-3 py-1 rounded-full mb-2.5">
          <LineChart class="w-3.5 h-3.5" />
          <span>Investing Instrument</span>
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
            <span>Growth Controls</span>
          </div>
          <span class="text-[11px] text-[#94A3B8] font-medium">Enter values to update instantly</span>
        </div>

        <form @submit.prevent class="space-y-6">
          <!-- Mode Toggle -->
          <div class="bg-[#F8FAFC] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0]">
            <span class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-2">What do you want to find?</span>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                @click="mode = 'cagr'"
                :class="mode === 'cagr' ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'"
                class="text-xs font-bold px-3 py-2.5 rounded-xl border transition-colors"
              >
                Find the CAGR
              </button>
              <button
                type="button"
                @click="mode = 'future-value'"
                :class="mode === 'future-value' ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'"
                class="text-xs font-bold px-3 py-2.5 rounded-xl border transition-colors"
              >
                Project Future Value
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="beginning-value" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Beginning Value
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="beginning-value"
                  v-model.number="beginningValue"
                  type="number"
                  min="0"
                  step="100"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div v-if="mode === 'cagr'" class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="ending-value" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Ending Value
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">$</span>
                <input
                  id="ending-value"
                  v-model.number="endingValue"
                  type="number"
                  min="0"
                  step="100"
                  class="w-full pl-6 pr-2.5 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>
            <div v-else class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="cagr-percent" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Assumed CAGR (% per year)
              </label>
              <input
                id="cagr-percent"
                v-model.number="cagrPercentInput"
                type="number"
                step="0.1"
                class="w-full px-3 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>
            <div class="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0]">
              <label for="years" class="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5">
                Number of Years
              </label>
              <input
                id="years"
                v-model.number="years"
                type="number"
                min="0"
                step="0.5"
                class="w-full px-3 py-1.5 text-sm font-bold bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              <p class="text-[11px] text-[#64748B] mt-1">Fractional years work too — 2.5 years is two and a half years.</p>
            </div>
          </div>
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
              <LineChart class="w-4 h-4 text-[#99F6E4]" />
              <span class="text-xs font-bold uppercase tracking-wider text-[#99F6E4]">
                {{ mode === 'cagr' ? 'Compound Annual Growth Rate' : 'Projected Future Value' }}
              </span>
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

          <div v-if="result.isValid" class="mb-6">
            <span class="text-xs uppercase tracking-wider text-white/70 font-semibold block mb-1">
              {{ formatCurrency(result.beginningValue, currency) }} over {{ result.years }} years
            </span>
            <div v-if="mode === 'cagr'" class="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {{ formatPercent(result.cagrPercent) }}
            </div>
            <div v-else class="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {{ formatCurrency(result.endingValue, currency) }}
            </div>
            <p class="text-xs text-[#99F6E4] mt-2 leading-relaxed">
              <template v-if="mode === 'cagr'">
                Equivalent compound growth of <strong>{{ formatPercent(result.cagrPercent) }} per year</strong> —
                a total of <strong>{{ formatPercent(result.totalGrowthPercent) }}</strong>
                ({{ formatCurrency(result.gain, currency) }}) over {{ result.years }} years.
              </template>
              <template v-else>
                Growing at <strong>{{ formatPercent(result.cagrPercent) }} per year</strong> for {{ result.years }} years —
                a total of <strong>{{ formatPercent(result.totalGrowthPercent) }}</strong>
                ({{ formatCurrency(result.gain, currency) }}).
              </template>
            </p>
          </div>
          <div v-else class="mb-6">
            <span class="text-xs uppercase tracking-wider text-white/70 font-semibold block mb-1">No result yet</span>
            <div class="text-4xl sm:text-5xl font-black tracking-tight text-white">—</div>
            <p class="text-xs text-[#99F6E4] mt-2">Fix the inputs on the left and the result appears here.</p>
          </div>

          <!-- Secondary metrics -->
          <div v-if="result.isValid" class="grid grid-cols-2 gap-3 mb-6">
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <TrendingUp class="w-3.5 h-3.5" />
                <span>{{ mode === 'cagr' ? 'Ending Value' : 'CAGR' }}</span>
              </div>
              <div class="text-lg sm:text-xl font-black">
                {{ mode === 'cagr' ? formatCurrency(result.endingValue, currency) : formatPercent(result.cagrPercent) }}
              </div>
              <span class="text-[10px] text-white/60">{{ mode === 'cagr' ? 'Value at the end' : 'Assumed yearly rate' }}</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <Scale class="w-3.5 h-3.5" />
                <span>Total Growth</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatPercent(result.totalGrowthPercent) }}</div>
              <span class="text-[10px] text-white/60">Over the whole period</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <DollarSign class="w-3.5 h-3.5" />
                <span>Gain</span>
              </div>
              <div class="text-lg sm:text-xl font-black">{{ formatCurrency(result.gain, currency) }}</div>
              <span class="text-[10px] text-white/60">Ending − beginning</span>
            </div>
            <div class="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10">
              <div class="flex items-center gap-1.5 text-xs text-[#99F6E4] mb-1">
                <Clock class="w-3.5 h-3.5" />
                <span>Doubling Time</span>
              </div>
              <div class="text-lg sm:text-xl font-black">
                {{ result.doublingTimeYears !== null ? `${result.doublingTimeYears.toFixed(2)} years` : '—' }}
              </div>
              <span class="text-[10px] text-white/60">
                {{ result.doublingTimeYears !== null ? 'At this CAGR' : 'CAGR is not positive' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Educational Content -->
    <div class="space-y-6 mb-12">
      <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
        <h2 class="text-xl font-bold text-[#0F172A] mb-3">What Is CAGR?</h2>
        <p class="text-sm text-[#64748B] leading-relaxed mb-3">
          The <strong class="text-[#0F172A]">compound annual growth rate (CAGR)</strong> is the single yearly rate that connects a beginning value to an ending value over a number of years, as if the growth had been perfectly smooth and compounded once a year. Real investments never grow smoothly — CAGR deliberately irons out the ups and downs so that two investments held for different lengths of time can be compared on the same yearly scale.
        </p>
        <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#CBD5E1] font-mono text-xs text-[#1E293B] overflow-x-auto space-y-1">
          <div>CAGR = (Ending Value ÷ Beginning Value)^(1 ÷ Years) − 1</div>
          <div>Future Value = Beginning Value × (1 + CAGR)^Years</div>
          <div>Doubling Time = ln(2) ÷ ln(1 + CAGR)</div>
        </div>
        <p class="text-sm text-[#64748B] leading-relaxed mt-3">
          The defaults above show the cleanest possible case: $10,000 growing to $16,105.10 in 5 years is a CAGR of exactly <strong class="text-[#0F172A]">10.00%</strong>, because 1.1 multiplied by itself five times is 1.61051. The total growth is 61.05% — that total is the ROI, which you can work out with our
          <RouterLink to="/roi-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">ROI Calculator</RouterLink>;
          CAGR is what that total means per year. To model regular contributions on top of growth, use the
          <RouterLink to="/compound-interest-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Compound Interest Calculator</RouterLink>,
          and to estimate the tax when you eventually sell, the
          <RouterLink to="/capital-gains-tax-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Capital Gains Tax Calculator</RouterLink>.
        </p>
      </section>

      <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
        <h2 class="text-xl font-bold text-[#0F172A] mb-3">Worked Examples</h2>
        <div class="space-y-4 text-sm text-[#64748B] leading-relaxed">
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 1 — $5,000 to $9,000 in 7 years</p>
            <p>(9,000 ÷ 5,000)^(1/7) − 1 = <strong class="text-[#0F172A]">8.76% per year</strong>. The total growth is 80.00% ($4,000), but spread over seven years of compounding it is an 8.76% yearly rate — the figure to compare against other investments.</p>
          </div>
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 2 — projecting forward: $10,000 at 8% for 10 years</p>
            <p>Switch the calculator to “Project Future Value”: $10,000 × 1.08^10 = <strong class="text-[#0F172A]">$21,589.25</strong>, a gain of $11,589.25 (115.89% in total). The same formula run backwards — $10,000 to $21,589.25 over 10 years — returns the 8.00% CAGR.</p>
          </div>
          <div class="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <p class="font-bold text-[#0F172A] mb-1">Example 3 — the long run: US equities since 1928</p>
            <p>With dividends reinvested, $100 invested in US broad equities at the beginning of 1928 grew to $1,157,598.95 by year-end 2025 — a CAGR of <strong class="text-[#0F172A]">10.02% a year</strong> over 98 years, according to the NYU Stern / Damodaran historical returns data. That is historical context, not a forecast: the path included crashes, and no single stock is the index.</p>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">CAGR vs. Average Annual Return</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            Averaging yearly returns is the classic trap. A <strong class="text-[#0F172A]">+50%</strong> year followed by a <strong class="text-[#0F172A]">−50%</strong> year averages 0% — yet $1,000 becomes $1,500, then $750. You lost 25% of your money at a “0% average return.” CAGR tells the truth: (750 ÷ 1,000)^(1/2) − 1 = <strong class="text-[#0F172A]">−13.40% per year</strong>. The wider the swings, the more a simple average overstates the real compound growth, which is why funds quote CAGR-style (geometric) returns.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">CAGR vs. ROI</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            ROI is the total percentage gain and ignores time: $10,000 to $16,105.10 is a 61.05% ROI whether it took 5 years or 15. CAGR adds the clock — 10.00% a year over 5 years, but only about 3.23% a year if the same growth took 15. Our guide
            <RouterLink to="/learn/how-to-calculate-roi/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">How to Calculate ROI</RouterLink>
            compares ROI, CAGR and IRR side by side; use ROI for the total, CAGR for the yearly rate. If you built the position in several purchases, the
            <RouterLink to="/stock-average-calculator/" class="text-[#0F766E] font-semibold underline hover:text-[#115E59]">Stock Average Calculator</RouterLink>
            finds your weighted beginning cost first.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">The Rule of 72</h2>
          <p class="text-sm text-[#64748B] leading-relaxed">
            For a quick mental check, divide 72 by the CAGR percentage to estimate the doubling time. At 10%, that gives 72 ÷ 10 = <strong class="text-[#0F172A]">7.2 years</strong>, close to the exact ln(2) ÷ ln(1.1) = <strong class="text-[#0F172A]">7.27 years</strong> the calculator shows. The rule is an approximation that works best at moderate rates; the calculator always uses the exact formula.
          </p>
        </section>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs">
          <h2 class="text-xl font-bold text-[#0F172A] mb-3">Assumptions &amp; Limitations</h2>
          <ul class="text-sm text-[#64748B] space-y-2 list-disc pl-4 leading-relaxed">
            <li v-for="(assumption, idx) in currentTool.assumptions" :key="idx">
              {{ assumption }}
            </li>
          </ul>
          <p class="text-sm text-[#64748B] leading-relaxed mt-3 flex items-start gap-2">
            <ShieldCheck class="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
            <span>Past CAGR does not predict future returns. A high historical CAGR earned with heavy swings is a different risk from the same CAGR earned steadily.</span>
          </p>
        </section>
      </div>
    </div>

    <!-- Learn More -->
    <div class="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs mb-12">
      <h2 class="text-xl font-bold text-[#0F172A] mb-2">Learn More About CAGR</h2>
      <p class="text-sm text-[#64748B] leading-relaxed mb-4">
        Read our step-by-step guide to calculating CAGR — the formula, worked examples, the average-return trap, and when CAGR misleads.
      </p>
      <RouterLink
        to="/learn/how-to-calculate-cagr/"
        class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
      >
        <span>Read How to Calculate CAGR (Compound Annual Growth Rate)</span>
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
