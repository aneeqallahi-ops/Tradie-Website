import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/product", label: "Product" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/resources", label: "Resources" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 mix-blend-difference">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="font-display text-2xl font-bold tracking-tighter text-white">
          TRADIE<span className="text-primary">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="relative text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors">
              {link.label}
              {location === link.href && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-2 left-0 right-0 h-px bg-primary"
                  initial={false}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden md:block text-sm uppercase tracking-widest text-white/80 hover:text-white">
            Contact
          </Link>
          <Link href="/tax-survival-pack" className="bg-primary text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Get Survival Pack
          </Link>
        </div>
      </nav>
    </header>
  );
}
