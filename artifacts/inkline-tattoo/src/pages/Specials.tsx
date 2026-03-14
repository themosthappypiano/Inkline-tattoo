import { Link } from "wouter";

export default function Specials() {
  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-bebas text-6xl md:text-7xl tracking-widest" style={{ color: "#FF4500" }}>
            Specials & Events
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Inkline runs some of San Antonio's most exciting tattoo and piercing events. Here's the full scoop.
          </p>
        </div>

        {/* $10 Piercing Day */}
        <section className="mb-20">
          <div
            className="rounded-2xl overflow-hidden border"
            style={{
              background: "radial-gradient(ellipse at top, rgba(255,69,0,0.2) 0%, #111111 60%)",
              borderColor: "rgba(255,69,0,0.4)",
            }}
          >
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="text-center md:text-left flex-shrink-0">
                  <div className="font-bebas text-9xl leading-none neon-red-glow" style={{ color: "#FF4500" }}>
                    $10
                  </div>
                  <div className="font-bebas text-3xl tracking-widest" style={{ color: "#FFB347" }}>
                    PIERCING DAY
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="font-bebas text-4xl tracking-widest mb-4" style={{ color: "#FFF5E0" }}>
                    The Most Legendary Deal in SA
                  </h2>
                  <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,245,224,0.8)" }}>
                    Periodically, we drop <strong style={{ color: "#FF4500" }}>$10 Piercing Days</strong> — one of the most talked-about events in San Antonio's body art community. On these days, select piercings are available for just $10 (jewellery included or add-on, depending on the day).
                  </p>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,245,224,0.8)" }}>
                    These events are announced exclusively on our Instagram — sometimes with only a few days' notice. They fill up FAST. We typically see lines out the door within the first hour. Follow us now so you never miss one.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="https://www.instagram.com/inklinetattoosanantonio/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-neon px-8 py-4 rounded font-bold text-lg tracking-wider uppercase text-center text-white"
                      style={{ background: "#FF4500" }}
                    >
                      Follow @inklinetattoosanantonio
                    </a>
                    <Link
                      href="/book"
                      className="px-8 py-4 rounded font-bold text-lg tracking-wider uppercase text-center border-2 hover:bg-[#FFB347] hover:text-black hover:border-[#FFB347] transition-all"
                      style={{ borderColor: "#FFB347", color: "#FFB347" }}
                    >
                      Book a Piercing
                    </Link>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div
                className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t"
                style={{ borderColor: "rgba(255,69,0,0.2)" }}
              >
                {[
                  { q: "Which piercings are included?", a: "Usually: lobes, nostrils, cartilage, and some facial piercings. The full list is always announced on Instagram for each event." },
                  { q: "Do I need an appointment?", a: "No! $10 Piercing Days are walk-in only. First come, first served. Arrive early — we sometimes hit capacity by midday." },
                  { q: "Is jewellery included?", a: "Basic implant-grade steel jewellery is included. Upgrades to titanium or gold are available at an additional cost." },
                ].map(item => (
                  <div key={item.q} className="rounded-lg p-4" style={{ background: "rgba(255,69,0,0.06)", border: "1px solid rgba(255,69,0,0.15)" }}>
                    <p className="font-bold text-sm mb-2" style={{ color: "#FF4500" }}>Q: {item.q}</p>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,245,224,0.7)" }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <div className="text-center">
          <p className="text-base mb-2" style={{ color: "rgba(255,245,224,0.6)" }}>
            Want to be the first to know?
          </p>
          <p className="text-xl font-bold mb-6" style={{ color: "#FFF5E0" }}>
            Follow us on Instagram — it's the only place we announce events.
          </p>
          <a
            href="https://www.instagram.com/inklinetattoosanantonio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded font-bold text-lg tracking-wider uppercase"
            style={{
              background: "linear-gradient(135deg, #FF4500, #FFB347)",
              color: "#fff",
            }}
          >
            📸 @inklinetattoosanantonio on Instagram
          </a>
        </div>
      </div>
    </main>
  );
}
