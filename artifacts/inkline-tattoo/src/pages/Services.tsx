import { Link } from "wouter";

const tattooServices = [
  {
    name: "Custom Tattoo Consultation",
    description: "Sit with your artist, share your vision, and co-create a design that's uniquely yours. All custom work starts here.",
    price: "Free",
  },
  {
    name: "Custom Tattoo",
    description: "Fully custom artwork designed for you, by your chosen artist. Pricing based on size, placement, and complexity.",
    price: "From $150",
  },
  {
    name: "Flash Tattoo",
    description: "Pick from ready-to-tattoo designs created by our artists. Great for walk-ins and spontaneous ink.",
    price: "From $80",
  },
  {
    name: "Cover-Up",
    description: "Got an old tattoo you're not loving? Our team specialises in expert cover-ups and reworks.",
    price: "Consultation Required",
  },
  {
    name: "Touch-Up",
    description: "Keep your tattoo looking fresh. Touch-ups on Inkline work are available at a discounted rate.",
    price: "From $50",
  },
  {
    name: "Sleeve / Large Scale",
    description: "Full sleeves, back pieces, and large-scale projects. These are multi-session commitments to art you'll wear forever.",
    price: "Custom Quote",
  },
];

const piercingServices = [
  {
    name: "Standard Lobe Piercing",
    description: "The classic. Single or double lobe piercings with your choice of implant-grade jewellery.",
    price: "From $40",
  },
  {
    name: "Cartilage Piercing",
    description: "Helix, tragus, daith, conch — our piercers nail cartilage placements every time.",
    price: "From $50",
  },
  {
    name: "Nostril Piercing",
    description: "Classic nostril piercings with precise placement for maximum aesthetics.",
    price: "From $50",
  },
  {
    name: "Industrial / Orbital",
    description: "Double-hole cartilage work with bar or connected jewellery. Ask Shye — she's the industrial queen.",
    price: "From $75",
  },
  {
    name: "Facial Piercing",
    description: "Septum, eyebrow, lip, cheek — Emily specialises in facial placements with a delicate touch.",
    price: "From $55",
  },
  {
    name: "Body Piercing",
    description: "Navel, nipple, surface anchors, and more advanced placements. Gummy handles the adventurous stuff.",
    price: "From $60",
  },
];

const specialEvents = [
  {
    name: "$10 Piercing Day",
    description: "Our legendary $10 piercing events. Follow us on Instagram to find out when the next one drops — they go fast.",
    icon: "💰",
  },
  {
    name: "Friday the 13th Flash",
    description: "One of San Antonio's most anticipated tattoo events. $13 and $31 flash specials, all day long.",
    icon: "🖤",
  },
];

export default function Services() {
  return (
    <main className="min-h-screen py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://i.postimg.cc/W1NvBbM9/image.png"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.72) contrast(1.06)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.42) 0%, rgba(10,10,10,0.58) 100%)" }}
        />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-bebas text-6xl md:text-7xl tracking-widest" style={{ color: "#FF4500" }}>
            Services & Pricing
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Every service is performed with care, skill, and the highest safety standards. No hidden fees, no pressure.
          </p>
        </div>

        {/* Tattoo Services */}
        <div className="mb-16">
          <h2 className="font-bebas text-4xl tracking-widest mb-8 flex items-center gap-3" style={{ color: "#FFB347" }}>
            <span>🎨</span> Tattoo Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tattooServices.map((s) => (
              <div
                key={s.name}
                className="card-hover rounded-xl p-6 border"
                style={{
                  background: "#111111",
                  borderColor: "rgba(255,69,0,0.2)",
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-base" style={{ color: "#FFF5E0" }}>{s.name}</h3>
                  <span className="text-sm font-bold ml-3 whitespace-nowrap" style={{ color: "#FF4500" }}>{s.price}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,245,224,0.65)" }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Piercing Services */}
        <div className="mb-16">
          <h2 className="font-bebas text-4xl tracking-widest mb-8 flex items-center gap-3" style={{ color: "#FFB347" }}>
            <span>💎</span> Piercing Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {piercingServices.map((s) => (
              <div
                key={s.name}
                className="card-hover rounded-xl p-6 border"
                style={{
                  background: "#111111",
                  borderColor: "rgba(255,179,71,0.2)",
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-base" style={{ color: "#FFF5E0" }}>{s.name}</h3>
                  <span className="text-sm font-bold ml-3 whitespace-nowrap" style={{ color: "#FFB347" }}>{s.price}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,245,224,0.65)" }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Special Events */}
        <div className="mb-16">
          <h2 className="font-bebas text-4xl tracking-widest mb-8 flex items-center gap-3" style={{ color: "#FF4500" }}>
            <span>🔥</span> Special Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialEvents.map((e) => (
              <Link
                key={e.name}
                href="/specials"
                className="card-hover rounded-xl p-8 border text-center block"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(255,69,0,0.12) 0%, #111111 70%)",
                  borderColor: "rgba(255,69,0,0.3)",
                }}
              >
                <div className="text-5xl mb-4">{e.icon}</div>
                <h3 className="font-bebas text-2xl tracking-widest mb-2" style={{ color: "#FF4500" }}>{e.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,245,224,0.75)" }}>
                  {e.description}
                </p>
                <span className="inline-block mt-4 text-xs font-bold uppercase tracking-wider" style={{ color: "#FFB347" }}>
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Info box */}
        <div
          className="rounded-2xl p-8 border"
          style={{
            background: "#111111",
            borderColor: "rgba(255,179,71,0.2)",
          }}
        >
          <h3 className="font-bebas text-3xl tracking-widest mb-4" style={{ color: "#FFB347" }}>
            Good to Know
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm" style={{ color: "rgba(255,245,224,0.75)" }}>
            <div>
              <p className="font-bold mb-2" style={{ color: "#FFF5E0" }}>Deposits & Booking</p>
              <p>A deposit is required to hold all tattoo appointments. Deposits go toward your final price. 48-hour cancellation notice appreciated.</p>
            </div>
            <div>
              <p className="font-bold mb-2" style={{ color: "#FFF5E0" }}>Age Requirements</p>
              <p>You must be 18+ for tattoos and piercings. Valid government-issued photo ID is required. No exceptions.</p>
            </div>
            <div>
              <p className="font-bold mb-2" style={{ color: "#FFF5E0" }}>Walk-Ins</p>
              <p>Walk-ins are always welcome for flash tattoos and most piercings, subject to artist availability. Call ahead to check!</p>
            </div>
            <div>
              <p className="font-bold mb-2" style={{ color: "#FFF5E0" }}>Aftercare</p>
              <p>We provide detailed aftercare instructions for every service. Quality aftercare = quality healing = your tattoo looking great for life.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            href="/book"
            className="btn-primary-neon inline-block px-10 py-5 rounded text-white font-bold text-xl tracking-wider uppercase"
            style={{ background: "#FF4500" }}
          >
            Book Your Session
          </Link>
        </div>
      </div>
    </main>
  );
}
