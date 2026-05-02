import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Check, ArrowRight, CalendarDays } from "lucide-react";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const callTypes = [
  { id: "onboarding", label: "Getting started call", desc: "Walk through Tradie with a CPA. 30 mins." },
  { id: "bas", label: "BAS prep & lodgment", desc: "One-off BAS service. $99 incl. GST." },
  { id: "taxreturn", label: "Individual tax return", desc: "Sole trader tax return. $285 incl. GST." },
  { id: "strategy", label: "Tax strategy session", desc: "60-min deep-dive with a senior CPA." },
  { id: "general", label: "General enquiry", desc: "Any other question." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [bookingType, setBookingType] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email) setSubmitted(true);
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <div className="pt-32 pb-20">
      <section className="relative px-6 mb-20 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <p className="text-green-400 text-xs font-semibold uppercase tracking-widest">CPAs Available Now</p>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter">
              TALK TO A <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text">REAL</em> CPA.
            </h1>
            <p className="text-white/50 text-lg font-mono mb-10 max-w-2xl mx-auto">
              No offshore call centres. No chatbots. Every enquiry is handled by a CPA at GBS Accountants, the firm behind Tradie.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-8">
              <FadeIn>
                <div className="glass-panel p-8 rounded-3xl border-primary/20">
                  <div className="font-display text-2xl font-bold text-white mb-6 uppercase tracking-tighter">Transmission Setup</div>
                  <div className="space-y-6">
                    {[
                      { label: "Duration", value: "30 minutes" },
                      { label: "Format", value: "Phone or Video Call" },
                      { label: "Who", value: "Qualified CPA" },
                      { label: "Cost", value: "Free" },
                    ].map(item => (
                      <div key={item.label} className="flex flex-col border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <span className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-1">{item.label}</span>
                        <span className="text-white font-display text-lg uppercase">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="glass-panel p-8 rounded-3xl border-white/10">
                  <h3 className="font-display text-xl font-bold text-white mb-4 uppercase tracking-tighter">Objective?</h3>
                  <div className="space-y-3">
                    {callTypes.map(ct => (
                      <button
                        key={ct.id}
                        onClick={() => setBookingType(bookingType === ct.id ? null : ct.id)}
                        className={`w-full text-left px-4 py-3 rounded-2xl border transition-all ${
                          bookingType === ct.id
                            ? "border-primary bg-primary/10 text-white shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                            : "border-white/10 bg-white/5 text-white/60 hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest mb-1">
                          <span className={bookingType === ct.id ? "text-primary font-bold" : ""}>{ct.label}</span>
                          {bookingType === ct.id && <Check className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="text-[10px] text-white/40 font-mono leading-relaxed">{ct.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <FadeIn delay={0.2}>
                <div className="glass-panel p-8 md:p-12 rounded-3xl border-white/10 relative overflow-hidden">
                  <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
                  
                  {submitted ? (
                    <div className="text-center py-20">
                      <div className="w-20 h-20 bg-primary/20 border border-primary rounded-full flex items-center justify-center mx-auto mb-6 neon-border">
                        <Check className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="font-display text-4xl text-white mb-4 uppercase tracking-tighter">Message Sent.</h3>
                      <p className="text-white/50 font-mono text-sm mb-8">A CPA will contact you within one business day.</p>
                      <div className="bg-black/30 rounded-2xl p-6 border border-white/5 inline-block">
                        <p className="text-white/40 text-xs font-mono mb-2">WHILE YOU WAIT</p>
                        <Link href="/tax-survival-pack" className="text-primary font-bold uppercase tracking-widest text-sm hover:text-white transition-colors">
                          Download Tax Survival Pack &rarr;
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Designation *</label>
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={set("name")}
                            required
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Commlink *</label>
                          <input
                            type="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={set("email")}
                            required
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Signal Line</label>
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={set("phone")}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Classification</label>
                          <select
                            value={bookingType || form.type}
                            onChange={e => { set("type")(e); setBookingType(null); }}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono appearance-none"
                          >
                            <option value="" className="bg-black">Select Topic</option>
                            {callTypes.map(ct => <option key={ct.id} value={ct.id} className="bg-black">{ct.label}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Transmission Data</label>
                        <textarea
                          placeholder="Provide details about your situation, trade, estimated annual turnover..."
                          value={form.message}
                          onChange={set("message")}
                          rows={4}
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-5 rounded-xl uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-3 neon-border mt-4"
                      >
                        Transmit <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
