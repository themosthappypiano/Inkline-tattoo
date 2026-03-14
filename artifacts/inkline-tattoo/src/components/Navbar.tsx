import { useState } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/artists", label: "Artists" },
  { href: "/piercers", label: "Piercers" },
  { href: "/services", label: "Services" },
  { href: "/specials", label: "Specials" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-40 w-full border-b"
      style={{
        background: "rgba(10,10,10,0.97)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(255,69,0,0.3)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <img
              src="https://i.postimg.cc/L6vXYfXx/Chat-GPT-Image-Mar-14-2026-03-29-19-PM.png"
              alt="Inkline Tattoo"
              className="h-24 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-semibold tracking-wider uppercase transition-colors ${
                  location === link.href
                    ? "text-[#FF4500]"
                    : "text-[#FFF5E0] hover:text-[#FF4500]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="btn-primary-neon ml-2 px-5 py-2 rounded text-white font-bold text-sm tracking-wider uppercase"
              style={{ background: "#FF4500" }}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-[#FFF5E0]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-0.5 bg-current mb-1.5" />
            <div className="w-6 h-0.5 bg-current mb-1.5" />
            <div className="w-6 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden border-t px-4 py-4 flex flex-col gap-3"
          style={{
            background: "#0A0A0A",
            borderColor: "rgba(255,69,0,0.3)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-semibold tracking-wider uppercase py-2 border-b ${
                location === link.href ? "text-[#FF4500]" : "text-[#FFF5E0]"
              }`}
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-3 rounded text-white font-bold text-sm tracking-wider uppercase text-center"
            style={{ background: "#FF4500" }}
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
