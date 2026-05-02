import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-3xl font-bold tracking-tighter text-white mb-6 block">
              TRADIE<span className="text-primary">.</span>
            </Link>
            <p className="text-white/40 max-w-sm mb-6 text-sm">
              An Australian fintech platform built by GBS Accountants. Job management software combined with real CPA-backed accounting and tax services.
            </p>
            <div className="text-xs text-white/30 uppercase tracking-widest font-mono">
              GBS Accountants est. 2003
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href="/product" className="hover:text-primary transition-colors">Product</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/tax-survival-pack" className="hover:text-primary transition-colors">Tax Survival Pack</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Resources</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} GBS Accountants Pty Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Tax Agent Reg. 00000000</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
