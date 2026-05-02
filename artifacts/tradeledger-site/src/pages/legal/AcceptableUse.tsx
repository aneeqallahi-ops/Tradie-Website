import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Purpose",
    content: `This Acceptable Use Policy ("AUP") sets out the permitted and prohibited uses of the TradeLedger platform, website, and services provided by TradeLedger Pty Ltd (ABN 00 000 000 000) and GBS Accountants Pty Ltd (ABN 00 000 000 000).

This AUP forms part of our Terms of Service and by using TradeLedger, you agree to comply with it. Breach of this AUP may result in suspension or termination of your account.`,
  },
  {
    title: "2. Permitted Uses",
    content: `You may use TradeLedger to:

Manage and record your business income, expenses, jobs, quotes, invoices, and payments.
Prepare and review Business Activity Statements (BAS) and other tax records for your own business.
Lodge BAS and tax returns through our registered tax agent services (GBS Accountants Pty Ltd).
Manage vehicle logbook records for ATO-compliant motor vehicle deduction claims.
Access educational resources, benchmarking data, and advisory services for your own business purposes.
Communicate with GBS Accountants CPAs regarding your own tax and financial affairs.

TradeLedger is intended for use by sole traders and small businesses operating in Australia. Use must be for legitimate business purposes and in compliance with Australian law.`,
  },
  {
    title: "3. Prohibited Conduct",
    content: `You must not use TradeLedger to:

Submit false, misleading, or fraudulent information to the ATO or any other government body.
Create, submit, or lodge documents on behalf of third parties without their explicit written authority and any required professional registrations.
Attempt to gain unauthorised access to any other user's account, data, or our systems.
Use automated means (bots, scrapers, crawlers) to access or extract data from the platform without our written permission.
Introduce viruses, malware, ransomware, or any other malicious code.
Harass, threaten, or abuse TradeLedger staff or other users.
Circumvent or attempt to circumvent any security measure, authentication system, or access control.
Use the platform in a way that places excessive load on our infrastructure or interferes with other users' use of the service.
Reproduce, distribute, modify, or create derivative works from our content or software without explicit written permission.
Use TradeLedger for activities that violate the Australian Consumer Law, Corporations Act 2001, or any other applicable legislation.`,
  },
  {
    title: "4. Tax Agent Services — Specific Obligations",
    content: `Where you engage GBS Accountants Pty Ltd for registered tax agent services through TradeLedger, you must:

Provide complete and accurate information. You must not knowingly provide false or misleading information in connection with any tax lodgment.
Retain records. You are legally required to keep records supporting your tax returns and BAS for a minimum of five years. TradeLedger assists with record-keeping but does not replace your obligation to maintain supporting documents.
Disclose all income. You must disclose all assessable income regardless of whether it appears in TradeLedger. Failure to do so may constitute a tax offence.
Not misuse tax agent services. You must not use our registered tax agent services to lodge positions you know to be incorrect or to claim deductions you know you are not entitled to.

Misuse of tax agent services may result in immediate termination of services and may be reported to the ATO or Tax Practitioners Board where we have a legal obligation to do so.`,
  },
  {
    title: "5. Data & Privacy Obligations",
    content: `When using TradeLedger, you are responsible for:

Ensuring that any personal information you provide about third parties (such as employees, subcontractors, or clients) has been collected lawfully and that you have the right to provide it to us.
Not uploading content that infringes intellectual property rights, contains personally identifiable information of third parties without their consent, or is otherwise unlawful.
Notifying us promptly if you become aware of any actual or suspected unauthorised access to your account.`,
  },
  {
    title: "6. Content Standards",
    content: `Any content you submit to TradeLedger (including messages to our team, uploaded documents, or information entered into forms) must not:

Be defamatory, offensive, obscene, or discriminatory on the basis of race, gender, religion, sexual orientation, disability, or any other protected characteristic.
Contain threats of violence or harassment.
Infringe the intellectual property rights of any third party.
Violate any applicable law or regulation.

We reserve the right to remove content that violates these standards.`,
  },
  {
    title: "7. Enforcement",
    content: `We reserve the right to investigate and take appropriate action in response to any suspected breach of this AUP, including:

Issuing a warning.
Temporarily suspending access to your account.
Permanently terminating your account.
Reporting conduct to relevant authorities including the ATO, Tax Practitioners Board, or Australian Federal Police where required.

We will use reasonable judgment in determining whether a breach has occurred and what action to take, taking into account the nature and severity of the conduct.`,
  },
  {
    title: "8. Reporting Breaches",
    content: `If you become aware of any use of TradeLedger that violates this AUP, please report it to:

compliance@tradeledger.com.au

Reports are handled in confidence and investigated promptly.`,
  },
  {
    title: "9. Changes to This Policy",
    content: `We may update this AUP from time to time. Material changes will be communicated to registered users at least 14 days before taking effect. Continued use of TradeLedger constitutes acceptance of the updated AUP.

This policy was last updated on 1 May 2025.`,
  },
];

export default function AcceptableUse() {
  return (
    <div className="pt-16">
      <section className="bg-[#001232] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-4">Legal</p>
            <h1 className="font-display text-5xl text-white mb-4">Acceptable Use Policy</h1>
            <p className="text-white/50 text-sm">Last updated: 1 May 2025 &mdash; TradeLedger Pty Ltd (ABN 00 000 000 000)</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[#F2EDE8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 border border-[#E8E3DC] mb-10">
            <h3 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Contents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {sections.map((s, i) => (
                <a key={s.title} href={`#section-${i}`} className="text-sm text-[#CDAB30] hover:text-[#C9520A] py-0.5">{s.title}</a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {sections.map((s, i) => (
              <motion.div
                key={s.title}
                id={`section-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 border border-[#E8E3DC]"
              >
                <h2 className="font-display text-xl text-[#1A1A1A] mb-4">{s.title}</h2>
                <div className="text-[#1A1A1A]/70 text-sm leading-relaxed whitespace-pre-line">{s.content}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex gap-4 text-sm">
            <Link to="/legal/privacy" className="text-[#CDAB30] hover:underline" data-testid="link-legal-privacy">Privacy Policy</Link>
            <Link to="/legal/terms" className="text-[#CDAB30] hover:underline" data-testid="link-legal-terms">Terms of Service</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
