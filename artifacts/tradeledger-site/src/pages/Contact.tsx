import { useState, useRef } from "react";
import { Link } from "react-router-dom";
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

const contactMethods = [
  { icon: MapPin, label: "Office", value: "Level 1, 123 George Street\nSydney NSW 2000" },
  { icon: Phone, label: "Phone", value: "(02) 0000 0000" },
  { icon: Mail, label: "Email", value: "hello@tradeledger.com.au" },
  { icon: Clock, label: "Hours", value: "Mon–Fri, 8:30am–5:30pm AEST\nEmergency tax support: see online portal" },
];

const callTypes = [
  { id: "onboarding", label: "Getting started call", desc: "Walk through TradeLedger with a CPA. 30 minutes." },
  { id: "bas", label: "BAS preparation & lodgment", desc: "One-off BAS service. $99 incl. GST." },
  { id: "taxreturn", label: "Individual tax return", desc: "Sole trader tax return with a CPA. $285 incl. GST." },
  { id: "strategy", label: "Tax strategy session", desc: "60-minute deep-dive with a senior CPA." },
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
    <div className="pt-16">
      {/* Header */}
      <section className="bg-[#001232] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-4">Contact</p>
            <h1 className="font-display text-5xl sm:text-6xl text-white mb-6">Talk to a real CPA.</h1>
            <p className="text-white/60 text-xl max-w-2xl">
              No offshore call centres. No chatbots. Every enquiry is handled by a CPA at GBS Accountants — the firm behind TradeLedger.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BOOKING WIDGET */}
      <section className="py-20 bg-white border-b border-[#E8E3DC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="bg-[#001232] rounded-3xl overflow-hidden" data-testid="section-booking-widget">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Left panel */}
                <div className="lg:col-span-2 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10">
                  <div className="w-12 h-12 bg-[#CDAB30] rounded-lg flex items-center justify-center mb-6">
                    <CalendarDays className="w-6 h-6 text-[#001232]" />
                  </div>
                  <h2 className="font-display text-3xl text-white mb-3">Book a free call</h2>
                  <p className="text-white/60 text-sm leading-relaxed mb-8">
                    Pick a time and speak directly with a CPA at GBS Accountants. No scripts, no sales pitch — just a plain-English conversation about your tax situation.
                  </p>
                  <div className="space-y-3">
                    {[
                      { label: "Duration", value: "30 minutes" },
                      { label: "Format", value: "Phone or video call" },
                      { label: "Who", value: "Qualified CPA (not a sales rep)" },
                      { label: "Cost", value: "Free" },
                    ].map(item => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                        <span className="text-white/40 text-sm">{item.label}</span>
                        <span className="text-white text-sm font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: mock calendar */}
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <div className="flex items-center justify-between mb-6">
                    <button className="text-white/40 hover:text-white transition-colors" aria-label="Previous month">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <span className="text-white font-semibold">May 2026</span>
                    <button className="text-white/40 hover:text-white transition-colors" aria-label="Next month">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </div>

                  {/* Day labels */}
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
                      <div key={d} className="text-center text-white/30 text-xs font-medium py-1">{d}</div>
                    ))}
                  </div>

                  {/* Date grid — May 2026 starts Thursday (offset 3) */}
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 35 }, (_, i) => {
                      const day = i - 3;
                      if (day < 1 || day > 31) return <div key={i} />;
                      const isWeekend = (i % 7) >= 5;
                      const isAvailable = !isWeekend && [6,7,8,12,13,14,15,19,20,21,22,26,27,28].includes(day);
                      const isHighlight = day === 13;
                      return (
                        <button
                          key={i}
                          disabled={!isAvailable}
                          className={`aspect-square rounded-xl text-sm font-medium transition-all flex items-center justify-center
                            ${isHighlight ? "bg-[#CDAB30] text-[#001232] font-bold shadow-lg" :
                              isAvailable ? "bg-white/10 text-white hover:bg-[#CDAB30] hover:text-[#001232]" :
                              "text-white/20 cursor-default"}`}
                          data-testid={isAvailable ? `button-cal-day-${day}` : undefined}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Time slots */}
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Available times — Wednesday 13 May</p>
                    <div className="flex flex-wrap gap-2">
                      {["9:00 am", "9:30 am", "10:00 am", "11:00 am", "1:30 pm", "2:00 pm", "3:00 pm"].map((time, i) => (
                        <button
                          key={time}
                          className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                            i === 2
                              ? "bg-[#CDAB30] border-[#CDAB30] text-white"
                              : "border-white/20 text-white hover:border-[#CDAB30] hover:text-[#CDAB30]"
                          }`}
                          data-testid={`button-timeslot-${i}`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <p className="text-white/30 text-xs mt-4">
                      All times shown in AEST. A confirmation email will be sent once your booking is finalised.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Contact info + booking type */}
            <div className="lg:col-span-1 space-y-8">
              {/* Contact details */}
              <FadeIn>
                <div className="bg-white rounded-lg p-6 border border-[#E8E3DC]">
                  <h3 className="font-display text-xl text-[#1A1A1A] mb-5">GBS Accountants Sydney</h3>
                  <div className="space-y-4">
                    {contactMethods.map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex gap-3">
                        <div className="w-9 h-9 bg-[#CDAB30]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-[#CDAB30]" />
                        </div>
                        <div>
                          <div className="text-xs text-[#1A1A1A]/40 font-medium uppercase tracking-wider mb-0.5">{label}</div>
                          <div className="text-[#1A1A1A] text-sm whitespace-pre-line">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* What type of call? */}
              <FadeIn delay={0.1}>
                <div className="bg-white rounded-lg p-6 border border-[#E8E3DC]">
                  <h3 className="font-semibold text-[#1A1A1A] mb-4">What brings you here?</h3>
                  <div className="space-y-2">
                    {callTypes.map(ct => (
                      <button
                        key={ct.id}
                        onClick={() => setBookingType(bookingType === ct.id ? null : ct.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all text-sm ${
                          bookingType === ct.id
                            ? "border-[#CDAB30] bg-[#CDAB30]/5 text-[#1A1A1A]"
                            : "border-[#E8E3DC] text-[#1A1A1A]/70 hover:border-[#CDAB30]/40"
                        }`}
                        data-testid={`button-booking-type-${ct.id}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{ct.label}</span>
                          {bookingType === ct.id && <Check className="w-4 h-4 text-[#CDAB30]" />}
                        </div>
                        <div className="text-xs text-[#1A1A1A]/40 mt-0.5">{ct.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* GBS lockup */}
              <FadeIn delay={0.15}>
                <div className="bg-[#001232] rounded-lg p-6">
                  <img
                    src="https://gbsaccountants.com.au/wp-content/uploads/2025/03/GBS-LOGO-1.png"
                    alt="GBS Accountants"
                    className="h-10 w-auto object-contain brightness-0 invert mb-4"
                    data-testid="img-gbs-logo-contact"
                  />
                  <p className="text-white/60 text-sm leading-relaxed">
                    TradeLedger is a product of GBS Accountants Pty Ltd — a registered Australian accounting firm.<br />
                    <span className="text-white/30">Tax Agent Reg. No. 00000000</span>
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Right: Contact form */}
            <div className="lg:col-span-2">
              <FadeIn delay={0.1}>
                {submitted ? (
                  <div className="bg-white rounded-lg p-12 border border-[#E8E3DC] text-center">
                    <div className="w-16 h-16 bg-[#CDAB30] rounded-full flex items-center justify-center mx-auto mb-5">
                      <Check className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display text-3xl text-[#1A1A1A] mb-2">We'll be in touch.</h3>
                    <p className="text-[#1A1A1A]/60 mb-3">A CPA will contact you within one business day.</p>
                    <p className="text-[#1A1A1A]/40 text-sm">
                      In the meantime, download the{" "}
                      <Link to="/tax-survival-pack" className="text-[#CDAB30] underline">Tax Survival Pack</Link>{" "}
                      — it's free and takes 30 seconds to sign up.
                    </p>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg p-8 border border-[#E8E3DC]">
                    <h2 className="font-display text-2xl text-[#1A1A1A] mb-1">Send us a message</h2>
                    <p className="text-[#1A1A1A]/50 text-sm mb-6">A CPA will respond within one business day.</p>

                    <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-contact">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Full name <span className="text-[#CDAB30]">*</span></label>
                          <input
                            type="text"
                            placeholder="Dave Hennessy"
                            value={form.name}
                            onChange={set("name")}
                            required
                            className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                            data-testid="input-contact-name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Email address <span className="text-[#CDAB30]">*</span></label>
                          <input
                            type="email"
                            placeholder="dave@hennessy-electrical.com.au"
                            value={form.email}
                            onChange={set("email")}
                            required
                            className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                            data-testid="input-contact-email"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Phone <span className="text-[#1A1A1A]/40 font-normal">(optional)</span></label>
                          <input
                            type="tel"
                            placeholder="0400 000 000"
                            value={form.phone}
                            onChange={set("phone")}
                            className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                            data-testid="input-contact-phone"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Reason for contact</label>
                          <select
                            value={bookingType || form.type}
                            onChange={e => { set("type")(e); setBookingType(null); }}
                            className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                            data-testid="select-contact-type"
                          >
                            <option value="">Select a topic</option>
                            {callTypes.map(ct => <option key={ct.id} value={ct.id}>{ct.label}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Message</label>
                        <textarea
                          placeholder="Tell us a bit about your situation — trade, estimated annual turnover, and what you're looking for. The more detail the better."
                          value={form.message}
                          onChange={set("message")}
                          rows={5}
                          className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8] resize-none"
                          data-testid="textarea-contact-message"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#CDAB30] text-[#001232] font-bold py-4 rounded-xl hover:bg-[#B8961F] transition-all hover:shadow-lg flex items-center justify-center gap-2"
                        data-testid="button-contact-submit"
                      >
                        Send message <ArrowRight className="w-5 h-5" />
                      </button>

                      <p className="text-center text-xs text-[#1A1A1A]/30">
                        By submitting this form you agree to our{" "}
                        <Link to="/legal/privacy" className="underline hover:text-[#CDAB30]">Privacy Policy</Link>.
                        We never share your details with third parties.
                      </p>
                    </form>
                  </div>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
