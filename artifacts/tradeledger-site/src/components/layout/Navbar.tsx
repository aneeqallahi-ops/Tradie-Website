import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-md border-b border-[#E8E3DC] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link to="/" className="flex items-center gap-3 group" data-testid="link-home-logo">
            <div className="w-8 h-8 rounded-lg bg-[#E8610A] flex items-center justify-center shadow-sm flex-shrink-0">
              <span className="text-white font-bold text-sm font-display">TL</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className={`text-lg font-display font-semibold tracking-tight transition-colors ${scrolled || !isHome ? "text-[#001232]" : "text-white"}`}>
                TradeLedger
              </span>
              <span className="text-[10px] text-[#CDAB30] flex items-center gap-1.5">
                <img
                  src="https://gbsaccountants.com.au/wp-content/uploads/2025/03/GBS-LOGO-1.png"
                  alt="GBS Accountants"
                  className={`h-3 w-auto object-contain ${scrolled || !isHome ? "" : "brightness-0 invert"}`}
                  data-testid="img-gbs-logo-nav"
                />
                A GBS Accountants company
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#CDAB30] ${
                  scrolled || !isHome ? "text-[#1A1A1A]" : "text-white/90"
                } ${pathname === link.href ? "text-[#CDAB30]" : ""}`}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-[#CDAB30] ${
                scrolled || !isHome ? "text-[#1A1A1A]" : "text-white/80"
              }`}
              data-testid="link-nav-book-call"
            >
              Book a call
            </Link>
            <Link
              to="/tax-survival-pack"
              className="bg-[#CDAB30] text-[#001232] text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#B8961F] transition-all hover:shadow-md hover:-translate-y-px"
              data-testid="link-nav-cta"
            >
              Get the Tax Pack
            </Link>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? "text-[#1A1A1A]" : "text-white"}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E8E3DC] shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-[#1A1A1A] font-medium py-3 px-3 rounded-lg hover:bg-[#F2EDE8] hover:text-[#CDAB30] transition-colors"
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E8E3DC] flex flex-col gap-2">
              <Link
                to="/contact"
                className="text-center py-3 px-4 rounded-xl border border-[#E8E3DC] text-[#1A1A1A] font-medium hover:border-[#CDAB30] hover:text-[#CDAB30] transition-colors"
                data-testid="link-mobile-book-call"
              >
                Book a call
              </Link>
              <Link
                to="/tax-survival-pack"
                className="text-center bg-[#CDAB30] text-[#001232] font-semibold py-3 px-4 rounded-xl hover:bg-[#B8961F] transition-colors"
                data-testid="link-mobile-cta"
              >
                Get the Tax Pack
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
