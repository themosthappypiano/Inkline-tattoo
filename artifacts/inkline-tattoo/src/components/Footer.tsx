import { Link } from "wouter";

export default function Footer() {
  return (
    <footer
      className="border-t mt-0"
      style={{
        background: "#080808",
        borderColor: "rgba(255,69,0,0.25)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <img src="/logo.png" alt="Inkline Tattoo" className="h-16 w-auto object-contain mb-4" />
            <p className="text-sm leading-relaxed" style={{ color: "#FFF5E0", opacity: 0.7 }}>
              San Antonio's warmest, most welcoming tattoo and piercing studio. We're here for you.
            </p>
          </div>

          {/* Address & Hours */}
          <div>
            <h3 className="font-bebas text-xl tracking-widest mb-4" style={{ color: "#FF4500" }}>
              Find Us
            </h3>
            <div className="space-y-2 text-sm" style={{ color: "#FFF5E0", opacity: 0.8 }}>
              <p className="font-semibold">Loop 1604, San Antonio, TX</p>
              <p className="mt-3 font-bold" style={{ color: "#FFB347" }}>Hours</p>
              <p>Mon–Thu: 11am – 9pm</p>
              <p>Fri–Sat: 11am – 10pm</p>
              <p>Sun: 12pm – 7pm</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bebas text-xl tracking-widest mb-4" style={{ color: "#FF4500" }}>
              Quick Links
            </h3>
            <div className="flex flex-col gap-2 text-sm">
              {[
                { href: "/artists", label: "Our Artists" },
                { href: "/piercers", label: "Our Piercers" },
                { href: "/services", label: "Services & Pricing" },
                { href: "/specials", label: "Specials & Events" },
                { href: "/book", label: "Book a Session" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="hover:text-[#FF4500] transition-colors"
                  style={{ color: "rgba(255,245,224,0.7)" }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-bebas text-xl tracking-widest mb-4" style={{ color: "#FF4500" }}>
              Connect
            </h3>
            <div className="space-y-3 text-sm" style={{ color: "rgba(255,245,224,0.8)" }}>
              <p>📞 <a href="tel:+12105550199" className="hover:text-[#FF4500]">(210) 555-0199</a></p>
              <p>📧 <a href="mailto:info@inklinetattoo.com" className="hover:text-[#FF4500]">info@inklinetattoo.com</a></p>
              <a
                href="https://www.instagram.com/inklinetattoosanantonio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded font-bold text-sm"
                style={{
                  background: "linear-gradient(135deg, #FF4500, #FFB347)",
                  color: "#fff",
                }}
              >
                📸 @inklinetattoosanantonio
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
          style={{
            borderColor: "rgba(255,69,0,0.15)",
            color: "rgba(255,245,224,0.4)",
          }}
        >
          <p>© {new Date().getFullYear()} Inkline Tattoo — San Antonio, TX. All rights reserved.</p>
          <p className="text-center md:text-right">
            ⚠️ You must be 18+ for tattoos and piercings. Valid government-issued ID required. Some services require parental consent for minors (check local laws).
          </p>
        </div>
      </div>
    </footer>
  );
}
