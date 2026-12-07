"use client";

import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function SecurityVisualNetwork({ locale }: { locale: "bn" | "en" }) {
  const stages =
    locale === "bn"
      ? [
          {
            id: "01",
            label: "গোপন নম্বর সুরক্ষা",
            sub: "পিন / ওটিপি / এনআইডি বাদ দেওয়া হয়",
          },
          {
            id: "02",
            label: "বাংলা, বাংলিশ ও লিংক বিশ্লেষণ",
            sub: "বিকাশ/নগদ ছদ্মবেশ ও ফিশিং সংকেত",
          },
          {
            id: "03",
            label: "প্রমাণভিত্তিক ৪-ধাপের ফলাফল",
            sub: "স্পষ্ট কারণ ও করণীয় নির্দেশনা",
          },
        ]
      : [
          {
            id: "01",
            label: "Sensitive Data Protection",
            sub: "OTP, PIN & NID digits redacted",
          },
          {
            id: "02",
            label: "Bangla, Banglish & URL Signals",
            sub: "MFS impersonation & lookalike checks",
          },
          {
            id: "03",
            label: "Evidence-Backed 4-Verdict Output",
            sub: "Clear reasons & safe next actions",
          },
        ];

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#081A30]/90 p-5 text-white shadow-2xl backdrop-blur-md"
    >
      {/* Top status bar */}
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {locale === "bn" ? "SAJAG নিরাপত্তা যাচাই" : "SAJAG Safety Check"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-300">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
          {locale === "bn" ? "গোপনীয়তা সুরক্ষিত" : "Privacy-First"}
        </span>
      </div>

      {/* Custom SVG Threat-Node Network */}
      <div className="relative mb-4 flex items-center justify-center py-2">
        <svg
          viewBox="0 0 320 140"
          className="h-32 w-full max-w-[300px]"
          fill="none"
        >
          {/* Connecting edges */}
          <path
            d="M48 34 L160 70 L272 34 M48 106 L160 70 L272 106"
            stroke="url(#sajagNetGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <circle
            cx="160"
            cy="70"
            r="46"
            stroke="rgba(6, 182, 212, 0.22)"
            strokeWidth="1"
          />
          <motion.circle
            cx="160"
            cy="70"
            r="34"
            stroke="rgba(20, 184, 166, 0.45)"
            strokeWidth="1.5"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Corner nodes */}
          {[
            { x: 48, y: 34 },
            { x: 272, y: 34 },
            { x: 48, y: 106 },
            { x: 272, y: 106 },
          ].map((n, idx) => (
            <g key={idx}>
              <circle
                cx={n.x}
                cy={n.y}
                r="14"
                fill="#0D2744"
                stroke="rgba(6, 182, 212, 0.45)"
                strokeWidth="1.5"
              />
              <circle cx={n.x} cy={n.y} r="4" fill="#2DD4BF" />
            </g>
          ))}
          {/* Center shield hub */}
          <circle
            cx="160"
            cy="70"
            r="24"
            fill="url(#sajagCenterGrad)"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="sajagNetGrad" x1="0" y1="0" x2="320" y2="140">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient
              id="sajagCenterGrad"
              x1="136"
              y1="46"
              x2="184"
              y2="94"
            >
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="100%" stopColor="#0B223D" />
            </linearGradient>
          </defs>
        </svg>
        <ShieldCheck className="pointer-events-none absolute h-7 w-7 text-cyan-200" />
      </div>

      {/* 3-Stage Pipeline Readout */}
      <div className="space-y-2">
        {stages.map((st) => (
          <div
            key={st.id}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
          >
            <span className="font-mono text-xs font-bold text-cyan-300">
              {st.id}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {st.label}
              </p>
              <p className="truncate text-[11px] text-slate-300">{st.sub}</p>
            </div>
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-300" />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <Lock className="h-3 w-3 text-teal-300" />
        <span>
          {locale === "bn"
            ? "কোনো কাঁচা মেসেজ বা ব্যক্তিগত তথ্য সংরক্ষণ করা হয় না"
            : "Raw messages and personal credentials are never stored"}
        </span>
      </div>
    </div>
  );
}
