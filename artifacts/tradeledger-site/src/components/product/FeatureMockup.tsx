import { motion } from "framer-motion";
import {
  BarChart2,
  Clock,
  Truck,
  Briefcase,
  TrendingUp,
  Shield,
  FileText,
  DollarSign,
  Users,
  Check,
  MapPin,
  Calendar,
  Zap,
  Home,
  Building2,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

type FeatureId =
  | "dashboard"
  | "bas"
  | "logbook"
  | "jobs"
  | "benchmarking"
  | "tax"
  | "advisory"
  | "invoicing"
  | "tpar";

type Props = { id: string; dark: boolean };

function Chrome({ title, dark, children }: { title: string; dark: boolean; children: React.ReactNode }) {
  return (
    <div className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border ${dark ? "border-white/10 bg-[#0a1c3d]" : "border-[#E8E3DC] bg-white"}`}>
      <div className="bg-[#0a0f1f] px-4 py-2.5 flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        <span className="ml-3 text-white/40 text-[11px] font-medium tracking-wide">{title}</span>
      </div>
      {children}
    </div>
  );
}

function DashboardMock() {
  const cats = [
    { label: "Materials & Supplies", value: 68, color: "#CDAB30" },
    { label: "Vehicle & Travel", value: 42, color: "#E8610A" },
    { label: "Subcontractors", value: 29, color: "#001232" },
    { label: "Tools & Equipment", value: 17, color: "#2D6A4F" },
  ];
  return (
    <Chrome title="Tradie · Dashboard" dark={false}>
      <div className="p-5 bg-[#F2EDE8]">
        <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-semibold mb-1">What you actually keep</div>
        <div className="font-display text-4xl text-[#001232] font-bold leading-none mb-1">$68,420</div>
        <div className="text-[11px] text-[#1A1A1A]/45 mb-4">After all tax & expenses · Q3</div>
        <div className="bg-[#CDAB30] rounded-lg px-3 py-2.5 mb-4 flex items-center justify-between">
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#001232]/70 font-semibold">BAS due in</div>
            <div className="text-lg font-bold text-[#001232] leading-none mt-0.5">28 days</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] uppercase tracking-widest text-[#001232]/70 font-semibold">Liability</div>
            <div className="text-lg font-bold text-[#001232] leading-none mt-0.5">$4,280</div>
          </div>
        </div>
        <div className="space-y-2.5">
          {cats.map((c, i) => (
            <div key={c.label}>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-[#1A1A1A]/70 font-medium">{c.label}</span>
                <span className="text-[#1A1A1A]/50 font-semibold">{c.value}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#001232]/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${c.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function BasMock() {
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  return (
    <Chrome title="Tradie · BAS" dark>
      <div className="p-5 bg-[#001232] text-white">
        <div className="flex items-center gap-4 mb-5">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#CDAB30"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 44}
                initial={{ strokeDashoffset: 2 * Math.PI * 44 }}
                whileInView={{ strokeDashoffset: 2 * Math.PI * 44 * 0.31 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="text-center">
              <div className="font-display text-2xl font-bold leading-none">28</div>
              <div className="text-[8px] uppercase tracking-widest text-white/50 mt-0.5">days</div>
            </div>
          </div>
          <div className="flex-1">
            <div className="text-[9px] uppercase tracking-widest text-[#CDAB30] font-semibold mb-1">BAS Q3 · 2026</div>
            <div className="font-display text-2xl font-bold leading-tight mb-1">$4,280</div>
            <div className="text-[11px] text-white/50">Estimated GST liability</div>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <div key={`h-${i}`} className="text-[8px] text-white/40 text-center font-semibold">
              {d}
            </div>
          ))}
          {days.map((d) => (
            <div
              key={d}
              className={`aspect-square rounded text-[9px] flex items-center justify-center font-medium ${
                d === 28
                  ? "bg-[#CDAB30] text-[#001232] font-bold"
                  : d < 28
                  ? "bg-white/5 text-white/40"
                  : "bg-white/[0.02] text-white/30"
              }`}
            >
              {d}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-[10px] text-white/50">Lodgment date · 28 Jul</span>
          <span className="text-[10px] text-[#CDAB30] font-semibold inline-flex items-center gap-1">
            <Check className="w-3 h-3" /> Ready to lodge
          </span>
        </div>
      </div>
    </Chrome>
  );
}

function LogbookMock() {
  const trips = [
    { from: "Bunnings Alexandria", to: "Job · 142 Crown St", km: 8.1, biz: true },
    { from: "Home", to: "Job · 7 Bondi Rd", km: 14.3, biz: true },
    { from: "Job · Kingsford", to: "Tip", km: 6.7, biz: true },
    { from: "Home", to: "Soccer training", km: 3.2, biz: false },
  ];
  return (
    <Chrome title="Tradie · Logbook" dark={false}>
      <div className="bg-white">
        <div className="relative h-32 bg-gradient-to-br from-[#001232] via-[#0a1c3d] to-[#001232] overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 128" preserveAspectRatio="none">
            <defs>
              <pattern id="lbgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="400" height="128" fill="url(#lbgrid)" />
            <motion.path
              d="M 30 100 Q 100 40, 180 70 T 360 30"
              fill="none"
              stroke="#CDAB30"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />
            {[
              { x: 30, y: 100 },
              { x: 180, y: 70 },
              { x: 270, y: 50 },
              { x: 360, y: 30 },
            ].map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="4"
                fill="#CDAB30"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.2 }}
              />
            ))}
          </svg>
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/10 backdrop-blur-sm">
            <MapPin className="w-3 h-3 text-[#CDAB30]" />
            <span className="text-[9px] text-white/80 font-semibold uppercase tracking-wider">Live route</span>
          </div>
          <div className="absolute bottom-3 right-3 text-right">
            <div className="font-display text-2xl text-white font-bold leading-none">4,821</div>
            <div className="text-[9px] text-white/50 uppercase tracking-wider mt-0.5">km this year</div>
          </div>
        </div>
        <div className="p-4 space-y-2">
          {trips.map((t, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5 border-b border-[#E8E3DC] last:border-0">
              <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${t.biz ? "bg-[#CDAB30]" : "bg-[#1A1A1A]/30"}`} />
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-[#1A1A1A]/85 font-medium truncate">{t.from} → {t.to}</div>
              </div>
              <div className="text-[10px] font-bold text-[#001232]">{t.km} km</div>
              <span className={`text-[8px] uppercase font-semibold px-1.5 py-0.5 rounded ${t.biz ? "bg-[#CDAB30]/15 text-[#CDAB30]" : "bg-[#1A1A1A]/10 text-[#1A1A1A]/50"}`}>
                {t.biz ? "Biz" : "Per"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function JobsMock() {
  const cols = [
    {
      title: "Quoted",
      count: 4,
      color: "#E8610A",
      cards: [
        { name: "Smith reno", value: "$8.2k" },
        { name: "Cafe fitout", value: "$24k" },
      ],
    },
    {
      title: "Active",
      count: 7,
      color: "#CDAB30",
      cards: [
        { name: "Crown St", value: "$12k" },
        { name: "Bondi unit", value: "$6.8k" },
        { name: "Office #4", value: "$18k" },
      ],
    },
    {
      title: "Done",
      count: 3,
      color: "#2D6A4F",
      cards: [{ name: "Wilson kitchen", value: "$9.5k" }],
    },
  ];
  return (
    <Chrome title="Tradie · Jobs" dark={false}>
      <div className="p-3 bg-[#F2EDE8]">
        <div className="grid grid-cols-3 gap-2">
          {cols.map((col, ci) => (
            <div key={col.title} className="bg-white rounded-lg p-2">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#001232]">{col.title}</span>
                </div>
                <span className="text-[9px] text-[#1A1A1A]/40 font-semibold">{col.count}</span>
              </div>
              <div className="space-y-1.5">
                {col.cards.map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * (ci + i) }}
                    className="rounded-md p-1.5 border border-[#E8E3DC]"
                  >
                    <div className="h-0.5 rounded-full mb-1" style={{ backgroundColor: col.color }} />
                    <div className="text-[10px] font-semibold text-[#001232] leading-tight truncate">{c.name}</div>
                    <div className="text-[9px] text-[#1A1A1A]/50 mt-0.5">{c.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-[#001232]/10 flex items-center justify-between text-[10px]">
          <span className="text-[#1A1A1A]/50">14 jobs · this month</span>
          <span className="text-[#001232] font-bold">$78,500 pipeline</span>
        </div>
      </div>
    </Chrome>
  );
}

function BenchmarkMock() {
  const bars = [
    { label: "Gross margin", you: 38, low: 28, high: 42 },
    { label: "Labour ratio", you: 42, low: 38, high: 52 },
    { label: "Materials %", you: 31, low: 26, high: 36 },
  ];
  return (
    <Chrome title="Tradie · Benchmarks" dark={false}>
      <div className="p-5 bg-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/40 font-semibold mb-0.5">Your business</div>
            <div className="text-[11px] font-bold text-[#001232]">Plumber · $400–800k turnover</div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]" />
            Within range
          </span>
        </div>
        <div className="relative w-full h-24 mb-4 flex items-center justify-center">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            <defs>
              <linearGradient id="gauge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E8610A" />
                <stop offset="50%" stopColor="#CDAB30" />
                <stop offset="100%" stopColor="#2D6A4F" />
              </linearGradient>
            </defs>
            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#F2EDE8" strokeWidth="14" strokeLinecap="round" />
            <motion.path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gauge)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="251"
              initial={{ strokeDashoffset: 251 }}
              whileInView={{ strokeDashoffset: 60 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.g
              style={{ originX: "100px", originY: "100px" }}
              initial={{ rotate: -85 }}
              whileInView={{ rotate: 28 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <line x1="100" y1="100" x2="100" y2="38" stroke="#001232" strokeWidth="3" strokeLinecap="round" />
            </motion.g>
            <circle cx="100" cy="100" r="6" fill="#001232" />
            <circle cx="100" cy="100" r="2.5" fill="#CDAB30" />
            <text x="20" y="108" textAnchor="middle" className="fill-[#1A1A1A]/40" style={{ fontSize: "8px", fontWeight: 600 }}>Low</text>
            <text x="100" y="22" textAnchor="middle" className="fill-[#1A1A1A]/40" style={{ fontSize: "8px", fontWeight: 600 }}>Target</text>
            <text x="180" y="108" textAnchor="middle" className="fill-[#1A1A1A]/40" style={{ fontSize: "8px", fontWeight: 600 }}>High</text>
          </svg>
        </div>
        <div className="space-y-2.5 pt-2 border-t border-[#E8E3DC]">
          {bars.map((b, i) => {
            const inRange = b.you >= b.low && b.you <= b.high;
            return (
              <div key={b.label}>
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-[#1A1A1A]/70 font-medium">{b.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-[#1A1A1A]/40 tabular-nums">{b.low}–{b.high}%</span>
                    <span className={`font-bold tabular-nums ${inRange ? "text-[#2D6A4F]" : "text-[#E8610A]"}`}>{b.you}%</span>
                  </div>
                </div>
                <div className="relative h-2 rounded-full bg-[#F2EDE8] overflow-hidden">
                  <div
                    className="absolute top-0 h-full bg-[#CDAB30]/25"
                    style={{ left: `${b.low}%`, width: `${b.high - b.low}%` }}
                  />
                  <motion.div
                    initial={{ left: "0%", opacity: 0 }}
                    whileInView={{ left: `${b.you}%`, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#001232] border-2 border-white shadow-md"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Chrome>
  );
}

function TaxMock() {
  const strategies = [
    { label: "Super top-up before EOFY", save: "$9,200", icon: TrendingUp },
    { label: "Instant asset write-off", save: "$4,500", icon: Zap },
    { label: "Home office deduction", save: "$1,800", icon: Home },
    { label: "Trust restructure flag", save: "$3,400", icon: Shield },
  ];
  return (
    <Chrome title="Tradie · Tax strategy" dark>
      <div className="p-5 bg-[#001232] text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#CDAB30] font-semibold mb-1">Projected EOFY savings</div>
            <div className="font-display text-3xl font-bold leading-none">$18,900</div>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#CDAB30]/15 border border-[#CDAB30]/30 flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#CDAB30]" />
          </div>
        </div>
        <div className="space-y-2">
          {strategies.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/10"
            >
              <div className="w-7 h-7 rounded-lg bg-[#CDAB30]/15 flex items-center justify-center flex-shrink-0">
                <s.icon className="w-3.5 h-3.5 text-[#CDAB30]" />
              </div>
              <div className="flex-1 text-[11px] font-medium text-white/85 leading-tight">{s.label}</div>
              <div className="text-[11px] font-bold text-[#CDAB30] tabular-nums">{s.save}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function AdvisoryMock() {
  const specialists = [
    { name: "Sarah R.", role: "CPA · Tax", initials: "SR", color: "#CDAB30" },
    { name: "Mark T.", role: "Mortgage broker", initials: "MT", color: "#E8610A" },
    { name: "Priya K.", role: "Property advisor", initials: "PK", color: "#2D6A4F" },
    { name: "Ben H.", role: "Equipment finance", initials: "BH", color: "#001232" },
  ];
  return (
    <Chrome title="Tradie · Advisory" dark={false}>
      <div className="p-4 bg-[#F2EDE8]">
        <div className="grid grid-cols-2 gap-2.5">
          {specialists.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 * i }}
              className="bg-white rounded-xl p-3 border border-[#E8E3DC] flex flex-col items-start gap-2"
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                style={{ backgroundColor: s.color }}
              >
                {s.initials}
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#001232] leading-tight">{s.name}</div>
                <div className="text-[9px] text-[#1A1A1A]/50">{s.role}</div>
              </div>
              <div className="w-full pt-1.5 border-t border-[#E8E3DC] flex items-center justify-between">
                <span className="text-[9px] text-[#2D6A4F] font-semibold inline-flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-[#2D6A4F]" /> Avail.
                </span>
                <span className="text-[9px] font-bold text-[#001232] inline-flex items-center gap-0.5">
                  Book <ArrowUpRight className="w-2.5 h-2.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function InvoicingMock() {
  const lines = [
    { desc: "Labour · 14 hrs", amt: "$1,820" },
    { desc: "Materials · timber, fixings", amt: "$642" },
    { desc: "Disposal & travel", amt: "$180" },
  ];
  return (
    <Chrome title="Tradie · Invoice #142" dark={false}>
      <div className="p-5 bg-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/40 font-semibold mb-1">Invoice 0142</div>
            <div className="font-display text-base font-bold text-[#001232] leading-tight">Wilson Family<br />Kitchen reno</div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="px-2.5 py-1 rounded-md border-2 border-[#2D6A4F] text-[#2D6A4F] font-display text-xs font-bold tracking-widest"
          >
            PAID
          </motion.div>
        </div>
        <div className="space-y-2 mb-4">
          {lines.map((l, i) => (
            <div key={i} className="flex items-center justify-between text-[11px] py-1.5 border-b border-[#E8E3DC]">
              <span className="text-[#1A1A1A]/70">{l.desc}</span>
              <span className="font-semibold text-[#001232] tabular-nums">{l.amt}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] mb-1">
          <span className="text-[#1A1A1A]/50">Subtotal</span>
          <span className="text-[#001232] tabular-nums">$2,642</span>
        </div>
        <div className="flex items-center justify-between text-[10px] mb-2">
          <span className="text-[#1A1A1A]/50">GST (10%)</span>
          <span className="text-[#001232] tabular-nums">$264.20</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t-2 border-[#001232]">
          <span className="font-display text-sm font-bold text-[#001232]">Total</span>
          <span className="font-display text-xl font-bold text-[#001232] tabular-nums">$2,906.20</span>
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#2D6A4F]/10">
          <Check className="w-3 h-3 text-[#2D6A4F]" />
          <span className="text-[9px] text-[#2D6A4F] font-semibold uppercase tracking-wider">SOPA compliant</span>
        </div>
      </div>
    </Chrome>
  );
}

function TparMock() {
  const subbies = [
    { name: "K. Murray Electrical", abn: "•••• 4821", paid: "$48,200", icon: Zap },
    { name: "Pacific Plumbing Co.", abn: "•••• 7193", paid: "$32,650", icon: Wrench },
    { name: "Northside Carpentry", abn: "•••• 0294", paid: "$24,400", icon: Briefcase },
    { name: "Apex Glazing Pty Ltd", abn: "•••• 6618", paid: "$11,800", icon: Building2 },
  ];
  return (
    <Chrome title="Tradie · TPAR FY26" dark={false}>
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#E8E3DC]">
          <div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/40 font-semibold mb-0.5">TPAR ready</div>
            <div className="font-display text-lg font-bold text-[#001232]">12 contractors</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/40 font-semibold mb-0.5">Total paid</div>
            <div className="font-display text-lg font-bold text-[#001232] tabular-nums">$184,210</div>
          </div>
        </div>
        <div className="space-y-1.5">
          {subbies.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 * i }}
              className="flex items-center gap-3 px-2.5 py-2 rounded-md hover:bg-[#F2EDE8]/60"
            >
              <div className="w-7 h-7 rounded-lg bg-[#001232] flex items-center justify-center flex-shrink-0">
                <s.icon className="w-3.5 h-3.5 text-[#CDAB30]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold text-[#001232] truncate">{s.name}</div>
                <div className="text-[9px] text-[#1A1A1A]/45 font-mono">ABN {s.abn}</div>
              </div>
              <div className="text-[10px] font-bold text-[#001232] tabular-nums">{s.paid}</div>
              <span className="w-4 h-4 rounded-full bg-[#2D6A4F]/15 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-[#2D6A4F]" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

export default function FeatureMockup({ id }: Props) {
  switch (id as FeatureId) {
    case "dashboard":
      return <DashboardMock />;
    case "bas":
      return <BasMock />;
    case "logbook":
      return <LogbookMock />;
    case "jobs":
      return <JobsMock />;
    case "benchmarking":
      return <BenchmarkMock />;
    case "tax":
      return <TaxMock />;
    case "advisory":
      return <AdvisoryMock />;
    case "invoicing":
      return <InvoicingMock />;
    case "tpar":
      return <TparMock />;
    default:
      return null;
  }
}
