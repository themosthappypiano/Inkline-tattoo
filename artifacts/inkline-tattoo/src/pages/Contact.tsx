export default function Contact() {
  return (
    <main className="min-h-screen py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://i.postimg.cc/3xh3BFSL/image.png"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.78) contrast(1.05)" }}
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
            Get in Touch
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Questions, ideas, or just want to say hi? We genuinely love hearing from you. No question is too small.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div
              className="rounded-2xl p-8 border"
              style={{
                background: "#111111",
                borderColor: "rgba(255,69,0,0.2)",
              }}
            >
              <h2 className="font-bebas text-3xl tracking-widest mb-6" style={{ color: "#FFB347" }}>
                Find Us
              </h2>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-bold" style={{ color: "#FFF5E0" }}>Address</p>
                    <p className="text-sm mt-1" style={{ color: "rgba(255,245,224,0.7)" }}>Loop 1604, San Antonio, TX 78232</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs mt-1 inline-block underline"
                      style={{ color: "#FF4500" }}
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-bold" style={{ color: "#FFF5E0" }}>Phone</p>
                    <a
                      href="tel:+12105550199"
                      className="text-sm mt-1 hover:text-[#FF4500] transition-colors"
                      style={{ color: "rgba(255,245,224,0.7)" }}
                    >
                      (210) 555-0199
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="font-bold" style={{ color: "#FFF5E0" }}>Email</p>
                    <a
                      href="mailto:info@inklinetattoo.com"
                      className="text-sm mt-1 hover:text-[#FF4500] transition-colors"
                      style={{ color: "rgba(255,245,224,0.7)" }}
                    >
                      info@inklinetattoo.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">📸</span>
                  <div>
                    <p className="font-bold" style={{ color: "#FFF5E0" }}>Instagram</p>
                    <a
                      href="https://www.instagram.com/inklinetattoosanantonio/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm mt-1 hover:text-[#FF4500] transition-colors"
                      style={{ color: "rgba(255,245,224,0.7)" }}
                    >
                      @inklinetattoosanantonio
                    </a>
                    <p className="text-xs mt-1" style={{ color: "rgba(255,245,224,0.45)" }}>Best way to stay updated on events!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram CTA */}
            <a
              href="https://www.instagram.com/inklinetattoosanantonio/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl p-6 border transition-all hover:border-[#FF4500]"
              style={{
                background: "radial-gradient(ellipse at left, rgba(255,69,0,0.1) 0%, #111111 70%)",
                borderColor: "rgba(255,69,0,0.25)",
              }}
            >
              <span className="text-4xl">📸</span>
              <div>
                <p className="font-bold" style={{ color: "#FFF5E0" }}>@inklinetattoosanantonio</p>
                <p className="text-sm mt-0.5" style={{ color: "rgba(255,245,224,0.6)" }}>
                  Follow for flash previews, $10 piercing day alerts, and Friday the 13th announcements
                </p>
              </div>
            </a>
          </div>

          {/* Map */}
          <div className="space-y-8">
            <div
              className="rounded-2xl p-8 border"
              style={{
                background: "#111111",
                borderColor: "rgba(255,69,0,0.2)",
              }}
            >
              <h2 className="font-bebas text-3xl tracking-widest mb-6" style={{ color: "#FF4500" }}>
                Find Us on the Map
              </h2>
              <div className="rounded-xl overflow-hidden border" style={{ borderColor: "rgba(255,69,0,0.25)" }}>
                <iframe
                  title="Inkline Tattoo map"
                  src="https://www.google.com/maps?q=Inkline+Tattoo+San+Antonio+TX&output=embed"
                  className="w-full h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-sm mt-4" style={{ color: "rgba(255,245,224,0.7)" }}>
                Tap and drag to explore nearby parking and routes.
              </p>
            </div>

            <div
              className="rounded-2xl p-8 border"
              style={{
                background: "#111111",
                borderColor: "rgba(255,179,71,0.2)",
              }}
            >
              <h2 className="font-bebas text-3xl tracking-widest mb-6" style={{ color: "#FFB347" }}>
                Hours
              </h2>
              <div className="space-y-2">
                {[
                  { day: "Monday – Thursday", hours: "11:00 AM – 9:00 PM" },
                  { day: "Friday", hours: "11:00 AM – 10:00 PM" },
                  { day: "Saturday", hours: "11:00 AM – 10:00 PM" },
                  { day: "Sunday", hours: "12:00 PM – 7:00 PM" },
                ].map(({ day, hours }) => (
                  <div
                    key={day}
                    className="flex justify-between items-center py-2 border-b last:border-0"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    <span className="text-sm font-semibold" style={{ color: "#FFF5E0" }}>{day}</span>
                    <span className="text-sm" style={{ color: "#FFB347" }}>{hours}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs" style={{ color: "rgba(255,245,224,0.45)" }}>
                Hours may vary on holidays and during special events. Check our Instagram for updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
