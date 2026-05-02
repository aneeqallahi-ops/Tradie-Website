import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. About This Policy",
    content: `This Privacy Policy explains how TradeLedger Pty Ltd (ABN 00 000 000 000) and GBS Accountants Pty Ltd (ABN 00 000 000 000) ("we", "us", "our") collect, use, disclose, and manage your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).

By using the TradeLedger platform, website, or services, you consent to the collection and use of your personal information as described in this policy.`,
  },
  {
    title: "2. Personal Information We Collect",
    content: `We collect personal information that is necessary to provide our services. This includes:

Identity information: Name, date of birth, ABN, Tax File Number (TFN), ACN if applicable.

Contact information: Email address, postal address, phone number.

Financial information: Bank account details (for direct debit where authorised), income and expense records, invoice data, tax return information, BAS figures.

Vehicle and logbook information: GPS data and trip records (if you use the vehicle logbook feature, only collected with your explicit consent).

Technical information: Device type, browser, IP address, session data.

We do not collect sensitive information (as defined by the Privacy Act) unless it is necessary for a specific service and you have provided explicit consent.`,
  },
  {
    title: "3. How We Collect Information",
    content: `We collect personal information:

Directly from you: When you register for an account, submit forms, book appointments, or correspond with us.

Automatically: Through cookies, analytics tools, and our application when you use the platform.

From third parties: Where you have authorised us to connect to third-party services such as Xero, MYOB, or banking providers using open banking standards.

From the ATO: Where you have authorised us to access your ATO records via myGov or ATO Online Services.`,
  },
  {
    title: "4. Why We Collect Your Information",
    content: `We collect and use your personal information to:

Provide accounting, tax preparation, BAS lodgment, and advisory services.

Operate and improve the TradeLedger software platform.

Communicate with you about your account, services, and relevant regulatory updates.

Meet our obligations as a registered tax agent under the Tax Agent Services Act 2009 (Cth).

Comply with ATO reporting requirements, including TPAR lodgment and Single Touch Payroll where applicable.

Provide you with relevant resources and marketing communications (with your consent, which you can withdraw at any time).`,
  },
  {
    title: "5. Disclosure of Personal Information",
    content: `We may disclose your personal information to:

The Australian Taxation Office (ATO): Where required for BAS lodgment, tax return filing, TPAR, or other regulatory obligations.

Our professional indemnity insurers and legal advisers: Where required to manage claims or legal obligations.

Service providers: Cloud hosting, accounting software integrations, email delivery, and analytics providers who are bound by confidentiality agreements and prohibited from using your data for their own purposes.

Related entities: GBS Accountants Pty Ltd and related advisory entities where your engagement extends to advisory services.

We do not sell, rent, or otherwise trade your personal information to third parties for marketing purposes.`,
  },
  {
    title: "6. Overseas Disclosure",
    content: `TradeLedger services are hosted on Australian servers. Where we engage overseas service providers (for example, cloud infrastructure or software vendors), we take reasonable steps to ensure they comply with privacy standards comparable to the APPs. By using our services, you consent to these disclosures.`,
  },
  {
    title: "7. Data Security",
    content: `We protect your personal information using:

AES-256 encryption at rest and TLS 1.3 in transit.

Role-based access control limiting staff access to personal data.

Regular security audits and penetration testing.

Multi-factor authentication on all administrative access.

We cannot guarantee that no unauthorised access will ever occur. In the event of a data breach that is likely to result in serious harm, we will notify affected individuals and the Office of the Australian Information Commissioner (OAIC) as required under the Notifiable Data Breaches scheme.`,
  },
  {
    title: "8. Your Rights",
    content: `Under the Privacy Act 1988 (Cth), you have the right to:

Access: Request a copy of the personal information we hold about you.

Correction: Request correction of inaccurate or incomplete information.

Complaint: Lodge a complaint with us or with the OAIC if you believe we have breached your privacy rights.

Withdrawal of consent: Withdraw consent to optional data collection (such as GPS logbook tracking) at any time.

To exercise these rights, contact us at privacy@tradeledger.com.au.`,
  },
  {
    title: "9. Cookies & Analytics",
    content: `Our website uses cookies and similar tracking technologies to improve your experience and understand how visitors use our site. You can control cookie settings through your browser. Disabling cookies may affect the functionality of some features.

We use analytics tools (including privacy-compliant alternatives to Google Analytics) that collect anonymised usage data. No personal information is shared with analytics providers without your consent.`,
  },
  {
    title: "10. Tax File Number (TFN) Policy",
    content: `We collect Tax File Numbers (TFNs) only where required by tax legislation to provide our registered tax agent services. TFNs are stored with the highest level of security and are not disclosed to any party other than the ATO. Collection, storage, and use of TFNs is governed by the Tax File Number Rule 2015.`,
  },
  {
    title: "11. Complaints",
    content: `If you have a complaint about how we have handled your personal information, please contact our Privacy Officer at:

Privacy Officer
GBS Accountants Pty Ltd
Level 1, 123 George Street, Sydney NSW 2000
Email: privacy@tradeledger.com.au
Phone: (02) 0000 0000

If you are not satisfied with our response, you may lodge a complaint with the Office of the Australian Information Commissioner (OAIC) at www.oaic.gov.au.`,
  },
  {
    title: "12. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. Material changes will be communicated to registered users via email. The date of the most recent update is shown below.

This policy was last updated on 1 May 2025.`,
  },
];

export default function Privacy() {
  return (
    <div className="pt-16">
      <section className="bg-[#001232] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-4">Legal</p>
            <h1 className="font-display text-5xl text-white mb-4">Privacy Policy</h1>
            <p className="text-white/50 text-sm">Last updated: 1 May 2025 &mdash; TradeLedger Pty Ltd &amp; GBS Accountants Pty Ltd</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[#F2EDE8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Jump links */}
          <div className="bg-white rounded-2xl p-6 border border-[#E8E3DC] mb-10">
            <h3 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Contents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {sections.map((s, i) => (
                <a
                  key={s.title}
                  href={`#section-${i}`}
                  className="text-sm text-[#E8610A] hover:text-[#C9520A] py-0.5"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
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

          <div className="mt-10 p-6 bg-[#001232] rounded-2xl text-white/60 text-sm">
            <p className="font-semibold text-white mb-1">Contact our Privacy Officer</p>
            <p>GBS Accountants Pty Ltd &mdash; Level 1, 123 George Street, Sydney NSW 2000</p>
            <p>privacy@tradeledger.com.au &mdash; (02) 0000 0000</p>
          </div>

          <div className="mt-6 flex gap-4 text-sm">
            <Link to="/legal/terms" className="text-[#E8610A] hover:underline" data-testid="link-legal-terms">Terms of Service</Link>
            <Link to="/legal/acceptable-use" className="text-[#E8610A] hover:underline" data-testid="link-legal-aup">Acceptable Use Policy</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
