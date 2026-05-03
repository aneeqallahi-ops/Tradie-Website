import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Award, Users, Calendar, MapPin } from "lucide-react";
import GBSLockup from "@/components/brand/GBSLockup";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const team = [
  {
    initials: "JC",
    name: "James Chen",
    role: "Managing Director, GBS Accountants",
    bio: "CPA Australia member with 22 years in construction accounting. Founded GBS Accountants in 2003. Decided to build the Tradie compliance platform after seeing too many good businesses destroyed by unexpected ATO bills.",
    credentials: ["CPA Australia", "Tax Agent Reg. 00000000", "Compliance specialist"],
  },
  {
    initials: "SR",
    name: "Sarah Rawlings",
    role: "Head of Tax Services",
    bio: "Former ATO senior officer turned private practice CPA. 15 years advising construction businesses. She built the Compliance Watchtower logic to catch red flags before the ATO algorithms do.",
    credentials: ["CPA Australia", "Ex-ATO senior officer", "Audit defence expert"],
  },
  {
    initials: "MT",
    name: "Michael Tran",
    role: "Head of Product, Tradie",
    bio: "Software engineer turned trades-sector specialist. He wired the GBS compliance logic into the app you use every day, ensuring the software tracks exactly what the CPAs need to keep you safe.",
    credentials: ["Software architect", "Compliance systems", "Trades sector specialist"],
  },
  {
    initials: "KP",
    name: "Kate Papadopoulos",
    role: "Client Relations & Advisory",
    bio: "Specialises in helping tradies use their defensible financial data to secure business funding, buy equipment, and handle commercial property purchases with zero stress.",
    credentials: ["Finance strategy", "Commercial advisory", "Business wealth specialist"],
  },
];

const timeline = [
  { year: "2003", event: "GBS Accountants founded in Sydney. We see the same compliance fears again and again." },
  { year: "2009", event: "Launch of dedicated trades accounting division. We realise reactive accounting isn't working." },
  { year: "2016", event: "First internal compliance tracking tool built to proactively protect clients." },
  { year: "2020", event: "The ATO ramps up construction industry audits. We decide to productise our internal system." },
  { year: "2022", event: "Tradie v1 launched. The Compliance Watchtower begins saving clients from BAS surprises." },
  { year: "2024", event: "Smart Quoting added to protect margins from volatile material costs." },
  { year: "2025", event: "500+ active tradie accounts sleeping peacefully across Australia." },
];

export default function About() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-[#001232] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30] animate-pulse" />
                <p className="text-[#CDAB30] text-xs font-semibold uppercase tracking-widest">About Tradie</p>
              </div>
              <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-6xl text-white mb-6 leading-[1.05] tracking-[-0.01em]">
                We're not a startup.{" "}
                <span className="block sm:inline">
                  We're <em className="font-display italic text-[#CDAB30]">accountants</em>{" "}
                </span>
                <span className="block sm:inline">who wrote code.</span>
              </h1>
              <p className="text-white/60 text-xl leading-relaxed mb-8 max-w-lg">
                After 20 years of watching tradies lose sleep over tax compliance, we built the exact service required to make the fear go away.
              </p>
              <div className="flex items-center gap-3">
                <GBSLockup variant="light" size="md" labelText="Made by GBS Accountants" testId="img-gbs-logo-about-inline" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-br from-[#CDAB30]/20 via-transparent to-transparent rounded-[2rem] blur-2xl" />
                <div className="relative bg-gradient-to-br from-white/8 to-white/[0.02] border border-white/10 rounded-[1.75rem] p-8 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-6">
                    <GBSLockup variant="light" size="md" testId="img-gbs-logo-about" />
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">est. 2003</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: Calendar, label: "Founded", value: "2003" },
                      { icon: MapPin, label: "Headquartered", value: "Sydney, NSW" },
                      { icon: Users, label: "Tradie clients", value: "500+" },
                      { icon: Award, label: "Tax Agent Reg.", value: "00000000" },
                    ].map(({ icon: Icon, label, value }, i) => (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                        className="bg-white/[0.03] hover:bg-white/[0.06] rounded-2xl p-4 border border-white/5 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#CDAB30] mb-3" />
                        <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{label}</div>
                        <div className="text-white font-display text-lg font-semibold">{value}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The story */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-4">The fear pattern</p>
            <h2 className="font-display text-4xl text-[#1A1A1A] mb-8">We saw the same nightmare every June.</h2>
          </FadeIn>
          <div className="space-y-6 text-[#1A1A1A]/70 leading-relaxed text-lg">
            <FadeIn delay={0.1}>
              <p>
                Every year, we'd sit across the table from a tradie who'd had a massive year. They worked hard, they invoiced constantly, but when we handed them their tax liability, all the energy drained from the room.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p>
                It wasn't their fault. They were using standard software that tracked invoices, but left the tax calculations until it was too late. They were operating entirely in the dark.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p>
                We wanted a way to give our clients absolute peace of mind. We wanted a Watchtower that looked at their numbers every day, hunted down every possible deduction, and told them exactly where they stood with the ATO before a bill ever arrived.
              </p>
            </FadeIn>
            <FadeIn delay={0.25}>
              <p>
                So we built Tradie. It is a proactive compliance service that comes with software designed specifically to feed our CPAs the data they need to protect you.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-[#1A1A1A] font-semibold">
                This isn't an app you buy. It's a CPA firm in your pocket, making sure the ATO never blindsides you again.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">Our journey</p>
              <h2 className="font-display text-4xl text-[#1A1A1A]">20 years of audit defence</h2>
            </div>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#E8E3DC]" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <FadeIn key={item.year} delay={i * 0.08}>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-[#CDAB30] flex items-center justify-center flex-shrink-0 z-10">
                      <span className="text-white text-xs font-bold">{item.year.slice(2)}</span>
                    </div>
                    <div className="bg-white rounded-xl p-5 border border-[#E8E3DC] flex-1 hover:shadow-md transition-all">
                      <div className="font-display text-lg font-bold text-[#1A1A1A] mb-1">{item.year}</div>
                      <div className="text-[#1A1A1A]/60 text-sm leading-relaxed">{item.event}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">The team</p>
              <h2 className="font-display text-4xl text-[#1A1A1A]">Real CPAs. Real accountability.</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.1}>
                <div className="bg-[#F2EDE8] rounded-lg p-8 border border-[#E8E3DC] hover:shadow-lg hover:-translate-y-1 transition-all" data-testid={`card-team-${i}`}>
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-16 h-16 rounded-lg bg-[#001232] flex items-center justify-center text-white font-display text-xl font-bold flex-shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-[#1A1A1A]">{member.name}</div>
                      <div className="text-[#CDAB30] text-sm font-medium mt-0.5">{member.role}</div>
                    </div>
                  </div>
                  <p className="text-[#1A1A1A]/60 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.credentials.map(c => (
                      <span key={c} className="px-3 py-1 bg-white rounded-full text-xs text-[#1A1A1A]/60 border border-[#E8E3DC]">{c}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#001232]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-5xl text-white mb-6">Tired of compliance fear?</h2>
            <p className="text-white/60 text-xl mb-10">Book a call with one of our CPAs. We'll show you exactly how to bulletproof your business.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-bold px-10 py-5 rounded-lg hover:bg-[#B8961F] transition-all hover:-translate-y-0.5 hover:shadow-xl text-lg" data-testid="button-about-cta">
              Talk to a CPA <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
