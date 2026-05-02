import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. About These Terms",
    content: `These Terms of Service ("Terms") govern your use of the TradeLedger platform, website, and all associated services provided by TradeLedger Pty Ltd (ABN 00 000 000 000) ("TradeLedger", "we", "us", "our").

By accessing or using TradeLedger, you agree to be bound by these Terms. If you are accessing TradeLedger on behalf of a business, you represent that you have the authority to bind that business.

Tax agent services are provided by GBS Accountants Pty Ltd (Tax Agent Registration No. 00000000) and are subject to the Tax Agent Services Act 2009 (Cth).`,
  },
  {
    title: "2. Your Account",
    content: `You must be at least 18 years of age and hold an Australian Business Number (ABN) to register for a TradeLedger account.

You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. Notify us immediately if you suspect unauthorised access.

You may not share your account credentials with other individuals or use a single account for multiple businesses without prior written consent.`,
  },
  {
    title: "3. Services",
    content: `TradeLedger provides software tools for job management, expense tracking, invoicing, BAS preparation, vehicle logbook management, and related services. Tax agent services — including BAS lodgment and tax return filing — are provided by GBS Accountants Pty Ltd as registered tax agents.

The specific services available to you depend on your subscription plan. We reserve the right to modify, suspend, or discontinue any feature with reasonable notice.

Service-level commitments (uptime, support response times) are set out in your subscription agreement or service description.`,
  },
  {
    title: "4. Subscriptions & Payment",
    content: `Subscription fees are charged monthly or annually in advance as selected at signup. All prices are in Australian Dollars (AUD) and include GST unless otherwise stated.

Free trials (where offered) convert to paid subscriptions at the end of the trial period. You will be notified at least 7 days before any trial conversion.

Payment is processed via our payment provider. We do not store card details. Recurring charges will continue until you cancel.

Refunds: Annual subscriptions are not refunded except where required by Australian Consumer Law. Monthly subscriptions may be cancelled at any time and will not renew for the following period.`,
  },
  {
    title: "5. Acceptable Use",
    content: `You agree to use TradeLedger only for lawful purposes and in accordance with our Acceptable Use Policy. You must not use TradeLedger:

To submit false or fraudulent information to the ATO or any other authority.
To provide services to third parties without appropriate professional registrations.
To engage in any activity that violates Australian law.
To attempt to access systems or data you are not authorised to access.

Please refer to our Acceptable Use Policy for the full list of prohibited conduct.`,
  },
  {
    title: "6. Tax & Financial Information",
    content: `TradeLedger provides tools to assist you in understanding your financial position, preparing tax records, and managing your BAS obligations. This is not financial or tax advice for the purposes of the Tax Agent Services Act 2009, except where explicitly provided by a registered tax agent at GBS Accountants Pty Ltd.

The accuracy of any calculations, estimates, or reports in TradeLedger depends on the accuracy of the information you provide. We are not liable for errors or omissions arising from incorrect input data.

ATO assessments and tax liabilities remain your legal responsibility. TradeLedger assists you in managing these obligations but does not guarantee any particular tax outcome.`,
  },
  {
    title: "7. Intellectual Property",
    content: `TradeLedger and all associated software, design, content, trademarks, and trade names are owned by TradeLedger Pty Ltd or its licensors. You are granted a limited, non-exclusive, non-transferable licence to use the platform for your own business purposes.

You retain ownership of all data and content you upload to TradeLedger. By uploading content, you grant us a licence to process and store that content solely for the purpose of providing our services.`,
  },
  {
    title: "8. Limitation of Liability",
    content: `To the extent permitted by Australian law, TradeLedger's total liability to you for any claim arising from these Terms or your use of our services is limited to the total fees paid by you in the 12 months preceding the claim.

We are not liable for indirect, consequential, incidental, or special damages, including loss of profit or data, except where such liability cannot be excluded under Australian Consumer Law.

Nothing in these Terms limits our liability for fraud, personal injury caused by negligence, or any liability that cannot be excluded under the Australian Consumer Law.`,
  },
  {
    title: "9. Australian Consumer Law",
    content: `Our services come with guarantees that cannot be excluded under the Australian Consumer Law. These Terms do not exclude, restrict, or modify any rights or remedies you have under the Australian Consumer Law that cannot be excluded, restricted, or modified by agreement.`,
  },
  {
    title: "10. Termination",
    content: `You may cancel your subscription at any time through your account settings. On cancellation, your access to paid features will continue until the end of your current billing period.

We may suspend or terminate your account immediately if you breach these Terms, engage in fraudulent conduct, or pose a risk to other users or our platform.

On termination, you may export your data within 30 days. After 30 days, we may delete your data in accordance with our data retention policy.`,
  },
  {
    title: "11. Governing Law",
    content: `These Terms are governed by the laws of New South Wales, Australia. Any dispute arising from these Terms will be subject to the exclusive jurisdiction of the courts of New South Wales, Australia.

Before initiating legal proceedings, both parties agree to attempt to resolve disputes through good-faith negotiation for a period of 30 days.`,
  },
  {
    title: "12. Changes to These Terms",
    content: `We may update these Terms from time to time. Material changes will be notified to registered users at least 14 days before taking effect. Your continued use of TradeLedger after the effective date constitutes acceptance of the updated Terms.

These Terms were last updated on 1 May 2025.`,
  },
];

export default function Terms() {
  return (
    <div className="pt-16">
      <section className="bg-[#001232] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-4">Legal</p>
            <h1 className="font-display text-5xl text-white mb-4">Terms of Service</h1>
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
                <a key={s.title} href={`#section-${i}`} className="text-sm text-[#E8610A] hover:text-[#C9520A] py-0.5">{s.title}</a>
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
            <Link to="/legal/privacy" className="text-[#E8610A] hover:underline" data-testid="link-legal-privacy">Privacy Policy</Link>
            <Link to="/legal/acceptable-use" className="text-[#E8610A] hover:underline" data-testid="link-legal-aup">Acceptable Use Policy</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
