/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Initial states
  const [interestRate, setInterestRate] = useState(1.0); // 1.0%
  const [loanAmount, setLoanAmount] = useState(3000); // 3000万円
  const [periodYears, setPeriodYears] = useState(30); // 30年

  // Constants
  const MIN_RATE = 0.1;
  const MAX_RATE = 10.0;
  const RATE_STEP = 0.1;

  const MIN_AMOUNT = 100; // 100万円
  const MAX_AMOUNT = 30000; // 3億円
  const AMOUNT_STEP = 100; // 100万円単位

  const MIN_PERIOD = 5;
  const MAX_PERIOD = 50;
  const PERIOD_STEP = 5;

  // Calculation Logic
  const results = useMemo(() => {
    const principal = loanAmount * 10000;
    const annualRate = interestRate / 100;
    const monthlyRate = annualRate / 12;
    const totalMonths = periodYears * 12;

    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = principal / totalMonths;
    } else {
      monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPayment = monthlyPayment * totalMonths;
    const totalInterest = totalPayment - principal;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
    };
  }, [interestRate, loanAmount, periodYears]);

  const formatYen = (amount: number) => {
    if (amount >= 10000) {
      const oku = Math.floor(amount / 100000000);
      const man = Math.floor((amount % 100000000) / 10000);
      const yen = amount % 10000;
      
      let res = '';
      if (oku > 0) res += `${oku}億`;
      if (man > 0) res += `${man.toLocaleString()}万`;
      if (yen > 0 || (oku === 0 && man === 0)) res += `${yen}円`;
      else res += '円';
      return res;
    }
    return `${amount.toLocaleString()}円`;
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020617] flex items-center justify-center p-4 overflow-hidden text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 z-0 bg-slate-950 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/30 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-emerald-500/20 blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-rose-500/20 blur-[110px]"></div>
      </div>

      {/* Frosted Glass Card */}
      <div className="relative z-10 w-full max-w-[380px] min-h-[720px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[48px] shadow-2xl flex flex-col overflow-hidden">
        {/* Header / Results Area */}
        <div className="pt-12 pb-8 px-8 text-center border-b border-white/10 transition-colors">
          <h1 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">住宅ローン計算機</h1>
          
          <div className="mb-2">
            <span className="text-xs text-slate-400 block mb-1">毎月の返済額</span>
            <motion.div 
              key={results.monthlyPayment}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-light tracking-tight tabular-nums"
            >
              ¥{results.monthlyPayment.toLocaleString()}
            </motion.div>
          </div>
          
          <div className="mt-4">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
              返済総額: {formatYen(results.totalPayment)}
            </span>
            <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1 block">
              (利息分: {formatYen(results.totalInterest)})
            </span>
          </div>
        </div>

        {/* Input Controls */}
        <div className="flex-1 p-8 space-y-10">
          {/* Interest Rate */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-xs font-medium text-slate-300">金利 (年利)</label>
              <span className="text-2xl font-semibold text-emerald-400">
                {interestRate.toFixed(1)}<small className="text-sm ml-1">%</small>
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={() => setInterestRate(prev => Math.max(MIN_RATE, Number((prev - RATE_STEP).toFixed(1))))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-1 bg-white/10 h-6 rounded-full"></div>
              <button 
                onClick={() => setInterestRate(prev => Math.min(MAX_RATE, Number((prev + RATE_STEP).toFixed(1))))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-tighter">刻み: 0.1%</div>
          </div>

          {/* Loan Amount */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-xs font-medium text-slate-300">借入金額</label>
              <span className="text-2xl font-semibold text-white">
                {(loanAmount).toLocaleString()}<small className="text-sm ml-1">万円</small>
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={() => setLoanAmount(prev => Math.max(MIN_AMOUNT, prev - AMOUNT_STEP))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-1 bg-white/10 h-6 rounded-full"></div>
              <button 
                onClick={() => setLoanAmount(prev => Math.min(MAX_AMOUNT, prev + AMOUNT_STEP))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-tighter">刻み: 100万円</div>
          </div>

          {/* Loan Period */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-xs font-medium text-slate-300">返済期間</label>
              <span className="text-2xl font-semibold text-white">
                {periodYears}<small className="text-sm ml-1">年</small>
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={() => setPeriodYears(prev => Math.max(MIN_PERIOD, prev - PERIOD_STEP))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-1 bg-white/10 h-6 rounded-full"></div>
              <button 
                onClick={() => setPeriodYears(prev => Math.min(MAX_PERIOD, prev + PERIOD_STEP))}
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 text-2xl transition-all hover:bg-white/10"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-tighter">刻み: 5年</div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-black/20 text-center">
          <div className="text-[11px] text-slate-400 leading-relaxed">元利均等返済方式による概算です</div>
          <div className="h-1 w-12 bg-white/20 rounded-full mx-auto mt-4"></div>
        </div>
      </div>
    </div>
  );
}


