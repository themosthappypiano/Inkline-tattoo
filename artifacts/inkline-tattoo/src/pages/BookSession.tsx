import { useState } from "react";

type Tab = "tattoo" | "piercing";

function TattooForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🎨</div>
        <h3 className="font-bebas text-4xl tracking-widest mb-3" style={{ color: "#FF4500" }}>
          We Got Your Request!
        </h3>
        <p className="text-lg max-w-md mx-auto" style={{ color: "rgba(255,245,224,0.8)" }}>
          One of our artists will reach out within 1–2 business days to discuss your idea and confirm your appointment. Keep an eye on your inbox!
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm underline"
          style={{ color: "#FFB347" }}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>First Name *</label>
          <input
            type="text"
            required
            placeholder="Your first name"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Last Name *</label>
          <input
            type="text"
            required
            placeholder="Your last name"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Email *</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Phone</label>
          <input
            type="tel"
            placeholder="(210) 555-0000"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Preferred Artist</label>
        <select
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
        >
          <option value="">No preference / Match me with an artist</option>
          <option>Lets Molina — Traditional & Neo-Traditional</option>
          <option>James — Black & Grey Realism</option>
          <option>Larry — Fine Line & Geometric</option>
          <option>Travis — Old School & American Traditional</option>
          <option>Colin — Japanese & Oriental</option>
          <option>Vince — Illustrative & Surrealism</option>
          <option>Porkchop — Flash & Americana</option>
          <option>Dominique — Watercolour & Floral</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Placement *</label>
          <input
            type="text"
            required
            placeholder="e.g. right forearm, left shoulder"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Approximate Size</label>
          <select
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
          >
            <option>Small (under 3 inches)</option>
            <option>Medium (3–6 inches)</option>
            <option>Large (6–10 inches)</option>
            <option>XL / Full Piece (10+ inches)</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Style / Type</label>
        <select
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
        >
          <option>Custom Design</option>
          <option>Flash Tattoo</option>
          <option>Cover-Up</option>
          <option>Touch-Up / Rework</option>
          <option>Traditional / Old School</option>
          <option>Black & Grey Realism</option>
          <option>Japanese</option>
          <option>Fine Line / Geometric</option>
          <option>Watercolour</option>
          <option>Illustrative</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Preferred Date / Availability</label>
        <input
          type="text"
          placeholder="e.g. Weekends, Fridays, anytime in March..."
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500]"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Tell Us About Your Idea *</label>
        <textarea
          required
          rows={5}
          placeholder="Describe your tattoo idea in as much detail as you'd like — theme, references, colours, what it means to you. We love the backstory."
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FF4500] resize-none"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,69,0,0.3)", color: "#FFF5E0" }}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Reference Images</label>
        <div
          className="w-full px-4 py-8 rounded-lg text-sm text-center border-2 border-dashed"
          style={{ borderColor: "rgba(255,69,0,0.3)", color: "rgba(255,245,224,0.5)" }}
        >
          📎 Attach reference images (Instagram handles work great too) — mention them in your description above
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input type="checkbox" required id="age-tattoo" className="mt-1" />
        <label htmlFor="age-tattoo" className="text-sm" style={{ color: "rgba(255,245,224,0.7)" }}>
          I confirm that I am 18 years of age or older and will present a valid government-issued photo ID at my appointment. *
        </label>
      </div>

      <button
        type="submit"
        className="btn-primary-neon w-full py-4 rounded font-bold text-lg tracking-wider uppercase text-white"
        style={{ background: "#FF4500" }}
      >
        Submit Tattoo Request
      </button>
    </form>
  );
}

function PiercingForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">💎</div>
        <h3 className="font-bebas text-4xl tracking-widest mb-3" style={{ color: "#FFB347" }}>
          Request Received!
        </h3>
        <p className="text-lg max-w-md mx-auto" style={{ color: "rgba(255,245,224,0.8)" }}>
          Our piercing team will be in touch within 1–2 business days. Alternatively, walk-ins are always welcome!
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm underline"
          style={{ color: "#FFB347" }}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>First Name *</label>
          <input
            type="text"
            required
            placeholder="Your first name"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Last Name *</label>
          <input
            type="text"
            required
            placeholder="Your last name"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Email *</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Phone</label>
          <input
            type="tel"
            placeholder="(210) 555-0000"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Preferred Piercer</label>
        <select
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
        >
          <option value="">No preference — surprise me!</option>
          <option>Shye (@shyestabz) — Ear Curation & Cartilage</option>
          <option>Emily — Facial & Surface Piercings</option>
          <option>Gummy (@gummypokesyousilly) — Body & Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Type of Piercing *</label>
          <select
            required
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          >
            <option value="">Select a type...</option>
            <option>Lobe</option>
            <option>Helix / Cartilage</option>
            <option>Tragus</option>
            <option>Daith</option>
            <option>Industrial</option>
            <option>Conch</option>
            <option>Nostril</option>
            <option>Septum</option>
            <option>Eyebrow</option>
            <option>Lip</option>
            <option>Navel</option>
            <option>Nipple</option>
            <option>Surface / Anchor</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Jewellery Preference</label>
          <select
            className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
          >
            <option>Standard implant-grade steel</option>
            <option>Titanium (upgrade)</option>
            <option>Gold (upgrade)</option>
            <option>Help me choose!</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Preferred Date / Availability</label>
        <input
          type="text"
          placeholder="e.g. Any Saturday, weekday afternoons..."
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347]"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#FFB347" }}>Any Questions or Notes?</label>
        <textarea
          rows={4}
          placeholder="First time? Nervous? Specific inspo? Allergies? Tell us anything — we're all ears."
          className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#FFB347] resize-none"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,179,71,0.3)", color: "#FFF5E0" }}
        />
      </div>

      <div className="flex items-start gap-3">
        <input type="checkbox" required id="age-piercing" className="mt-1" />
        <label htmlFor="age-piercing" className="text-sm" style={{ color: "rgba(255,245,224,0.7)" }}>
          I confirm that I am 18 years of age or older (or have parental/guardian consent and will bring them to the appointment) and will present valid photo ID. *
        </label>
      </div>

      <button
        type="submit"
        className="w-full py-4 rounded font-bold text-lg tracking-wider uppercase transition-all hover:brightness-110"
        style={{ background: "#FFB347", color: "#0A0A0A" }}
      >
        Submit Piercing Request
      </button>
    </form>
  );
}

export default function BookSession() {
  const [activeTab, setActiveTab] = useState<Tab>("tattoo");

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-bebas text-6xl md:text-7xl tracking-widest" style={{ color: "#FF4500" }}>
            Book a Session
          </h1>
          <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Ready to make it official? Fill out the form below and we'll be in touch to get you on the books.
          </p>
        </div>

        {/* Tabs */}
        <div
          className="flex rounded-xl overflow-hidden mb-10 border"
          style={{ borderColor: "rgba(255,69,0,0.3)" }}
        >
          <button
            onClick={() => setActiveTab("tattoo")}
            className="flex-1 py-4 font-bold text-base tracking-wider uppercase transition-all"
            style={{
              background: activeTab === "tattoo" ? "#FF4500" : "#111111",
              color: activeTab === "tattoo" ? "#fff" : "rgba(255,245,224,0.6)",
            }}
          >
            🎨 Book a Tattoo
          </button>
          <button
            onClick={() => setActiveTab("piercing")}
            className="flex-1 py-4 font-bold text-base tracking-wider uppercase transition-all"
            style={{
              background: activeTab === "piercing" ? "#FFB347" : "#111111",
              color: activeTab === "piercing" ? "#0A0A0A" : "rgba(255,245,224,0.6)",
            }}
          >
            💎 Book a Piercing
          </button>
        </div>

        {/* Form */}
        <div
          className="rounded-2xl p-8 border"
          style={{
            background: "#111111",
            borderColor: activeTab === "tattoo" ? "rgba(255,69,0,0.2)" : "rgba(255,179,71,0.2)",
          }}
        >
          {activeTab === "tattoo" ? <TattooForm /> : <PiercingForm />}
        </div>

        {/* Walk-in reminder */}
        <div
          className="mt-8 rounded-xl p-5 border text-center"
          style={{
            background: "rgba(255,179,71,0.06)",
            borderColor: "rgba(255,179,71,0.2)",
          }}
        >
          <p className="text-sm" style={{ color: "rgba(255,245,224,0.7)" }}>
            💡 <strong style={{ color: "#FFB347" }}>Walk-ins are always welcome</strong> — no form needed for flash tattoos and most piercings. Just stop by during business hours!
          </p>
        </div>
      </div>
    </main>
  );
}
