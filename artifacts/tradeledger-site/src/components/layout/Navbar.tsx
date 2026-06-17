import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import GBSLockup from "@/components/brand/GBSLockup";
import TradieLogo from "@/components/brand/TradieLogo";
import { PROTOTYPE_URL } from "@/lib/constants";

const navLinks = [
  { href: "/product", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-5 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-6xl transition-all duration-500 ease-out ${
          scrolled ? "scale-[0.985]" : "scale-100"
        }`}
      >
        <div
          className={`relative flex items-center justify-between gap-3 rounded-full pl-3 pr-2 py-2 backdrop-blur-2xl transition-all duration-500 ease-out border ${
            scrolled
              ? "bg-white/85 border-[#001232]/8 shadow-[0_10px_40px_-12px_rgba(0,18,50,0.18)]"
              : "bg-white/65 border-white/40 shadow-[0_4px_20px_-8px_rgba(0,18,50,0.12)]"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center pl-1 group flex-shrink-0" data-testid="link-home-logo">
            <TradieLogo variant="dark" size="md" showTagline testId="logo-navbar" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative text-[13px] font-medium px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "text-[#001232]"
                      : "text-[#001232]/60 hover:text-[#001232]"
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {active && (
                    <span className="absolute inset-0 rounded-full bg-[#001232]/5" />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* CTA cluster */}
          <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0">
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/demo hidden xl:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#001232]/70 hover:text-[#001232] px-3 py-1.5 transition-colors"
              data-testid="link-nav-demo"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#CDAB30] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#CDAB30]" />
              </span>
              Live demo
              <ArrowUpRight
                className="w-3.5 h-3.5 opacity-50 transition-all group-hover/demo:opacity-100 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5"
                strokeWidth={2.5}
              />
            </a>
            <Link
              to="/contact"
              className="text-[13px] font-medium text-[#001232]/70 hover:text-[#001232] px-3 py-1.5 transition-colors"
              data-testid="link-nav-book-call"
            >
              Book a call
            </Link>
            <Link
              to="/tax-survival-pack"
              className="group inline-flex items-center gap-1.5 bg-[#001232] text-white text-[13px] font-medium pl-4 pr-1.5 py-1.5 rounded-full hover:bg-[#001232]/90 transition-all"
              data-testid="link-nav-cta"
            >
              <span>Get the Tax Pack</span>
              <span className="w-6 h-6 rounded-full bg-[#CDAB30] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-3 h-3 text-[#001232]" strokeWidth={2.5} />
              </span>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-full text-[#001232] hover:bg-[#001232]/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 pointer-events-auto rounded-3xl bg-white/95 backdrop-blur-2xl border border-[#001232]/8 shadow-[0_20px_60px_-15px_rgba(0,18,50,0.25)] overflow-hidden">
            <div className="px-3 py-3 flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-[#001232] font-medium py-3 px-4 rounded-2xl hover:bg-[#001232]/5 transition-colors text-sm"
                  data-testid={`link-mobile-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-[#001232]/8 flex flex-col gap-2 px-1">
                <a
                  href={PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-center py-3 px-4 rounded-full border border-[#CDAB30]/50 bg-[#CDAB30]/10 text-[#001232] font-medium text-sm"
                  data-testid="link-mobile-demo"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#CDAB30] opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CDAB30]" />
                  </span>
                  See the live demo
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </a>
                <Link
                  to="/contact"
                  className="text-center py-3 px-4 rounded-full border border-[#001232]/10 text-[#001232] font-medium text-sm"
                  data-testid="link-mobile-book-call"
                >
                  Book a call
                </Link>
                <Link
                  to="/tax-survival-pack"
                  className="text-center bg-[#001232] text-white font-semibold py-3 px-4 rounded-full text-sm flex items-center justify-center gap-2"
                  data-testid="link-mobile-cta"
                >
                  Get the Tax Pack
                  <span className="w-5 h-5 rounded-full bg-[#CDAB30] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3 text-[#001232]" strokeWidth={2.5} />
                  </span>
                </Link>
                <div className="pt-3 flex justify-center">
                  <GBSLockup variant="dark" size="sm" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
