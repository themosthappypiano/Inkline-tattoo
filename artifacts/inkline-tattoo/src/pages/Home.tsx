import { Link } from "wouter";
import { useState, useEffect } from "react";

const heroVideos = [
  "/hero-videos/hero-01.mp4",
  "/hero-videos/hero-02.mp4",
  "/hero-videos/hero-03.mp4",
  "/hero-videos/hero-04.mp4",
  "/hero-videos/hero-05.mp4",
  "/hero-videos/hero-06.mp4",
  "/hero-videos/hero-07.mp4",
  "/hero-videos/hero-08.mp4",
  "/hero-videos/hero-09.mp4",
  "/hero-videos/hero-10.mp4",
];

const reviews = [
  {
    name: "Lincoln R",
    text: "James was awesome to work with. You can tell he's genuinely passionate about tattooing and really cares about getting it right. He took the time to make sure I got exactly what I wanted and never made me feel rushed or pressured for my very first tattoo. He was super informative throughout the process and made me feel welcome right away, like I'd been coming there for years. Great experience and I couldn't be happier with the finished product. Thank you James!",
    stars: 5,
    timeAgo: "a month ago",
    image: "https://i.postimg.cc/wM119jXP/image.png",
  },
  {
    name: "Leslie Escoto",
    text: "I got my septum pierced here and it was perfecttttt and fast. The lady was super nice!!! They had a special so it came out to $10 but regular price was $75",
    stars: 5,
    timeAgo: "2 weeks ago",
    image: "https://i.postimg.cc/bJJJRwBt/image.png",
  },
  {
    name: "Arelie Pacheco",
    text: "Les exceeded my expectations! The session was so much fun, and her work is absolutely amazing. I'll definitely be coming back for more tattoos from her!",
    stars: 5,
    timeAgo: "3 weeks ago",
    image: "https://i.postimg.cc/bv6bPWXx/image.png",
  },
];

const galleryShowcaseImages = [
  "https://i.postimg.cc/ZKX8Q1PT/491459865-2043201496171593-4993426047389188550-n.jpg",
  "https://i.postimg.cc/Qd5QZ0Sx/503822244-1206700620916526-642748985563295270-n.jpg",
  "https://i.postimg.cc/NjT6vpbB/504124829-758530780036248-7635589870282750775-n.jpg",
  "https://i.postimg.cc/k4Cwpkd0/seethebadaddiction-2025-06-07T165213-000Z.jpg",
  "https://i.postimg.cc/B63NVd03/seethebadaddiction-2025-07-19T181432-000Z.jpg",
  "https://i.postimg.cc/tTbDMLjj/seethebadaddiction-2025-08-05T214833-000Z.jpg",
  "https://i.postimg.cc/mrG9c2zZ/alvarez-1045-2024-10-01T174055-000Z.jpg",
  "https://i.postimg.cc/9XhjtGQF/alvarez-1045-2024-10-01T174055-000Z-1.jpg",
  "https://i.postimg.cc/L6vz3xtG/alvarez-1045-2024-10-01T174055-000Z-2.jpg",
  "https://i.postimg.cc/XqPdCX51/lets-molina-tattoo-2024-10-01T174136-000Z.jpg",
  "https://i.postimg.cc/dtLQGS7B/lets-molina-tattoo-2024-10-01T174136-000Z-1.jpg",
  "https://i.postimg.cc/wTkpqx0m/lets-molina-tattoo-2024-10-01T174136-000Z-2.jpg",
  "https://i.postimg.cc/KYT3dTyL/bigdogtatt-2024-10-01T174214-000Z.jpg",
  "https://i.postimg.cc/3NqQZkcm/bigdogtatt-2024-11-04T195814-000Z.jpg",
  "https://i.postimg.cc/15ktKBZw/bigdogtatt-2024-12-09T194107-000Z.jpg",
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#FFB347] text-lg">★</span>
      ))}
    </div>
  );
}

function ReviewText({ text, maxLength = 150 }: { text: string; maxLength?: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (text.length <= maxLength) {
    return (
      <p className="mt-4 text-base md:text-lg leading-relaxed" style={{ color: "rgba(255,245,224,0.92)" }}>
        "{text}"
      </p>
    );
  }
  
  return (
    <div className="mt-4">
      <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(255,245,224,0.92)" }}>
        "{isExpanded ? text : text.substring(0, maxLength) + "..."}"
      </p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-3 text-sm font-semibold hover:underline transition-colors"
        style={{ color: "#FFB347" }}
      >
        {isExpanded ? "Read less" : "Read more"}
      </button>
    </div>
  );
}

function HeroVideoBackground() {
  const [leftVideoIndex, setLeftVideoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLeftVideoIndex((prevIndex) => (prevIndex + 2) % heroVideos.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);
  const rightVideoIndex = (leftVideoIndex + 1) % heroVideos.length;

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-10 inset-x-0 bottom-0 grid grid-cols-2">
        {[leftVideoIndex, rightVideoIndex].map((videoIndex, index) => (
          <video
            key={`${heroVideos[videoIndex]}-${index}`}
            src={heroVideos[videoIndex]}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            style={{
              filter: "brightness(0.86) contrast(1.08) saturate(1.12)",
              transform: index === 0 ? "scale(1.08)" : "scale(1.12)",
              objectPosition: videoIndex === 0 || videoIndex === 3 ? "center 20%" : "center 35%",
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.18) 0%, rgba(10,10,10,0.28) 60%, rgba(10,10,10,0.44) 100%)",
        }}
      />
    </div>
  );
}

function GalleryShowcase() {
  const loopedImages = [...galleryShowcaseImages, ...galleryShowcaseImages];

  return (
    <section className="py-14 relative overflow-hidden" style={{ background: "#111111" }}>
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <h2 className="font-oswald text-4xl md:text-5xl tracking-wider font-semibold text-center" style={{ color: "#FF4500" }}>
          Gallery
        </h2>
        <p className="text-center mt-2 text-sm md:text-base" style={{ color: "rgba(255,245,224,0.72)" }}>
          Fresh work from our artists, always moving.
        </p>
      </div>

      <div className="gallery-marquee">
        <div className="gallery-marquee-track">
          {loopedImages.map((image, index) => (
            <div key={`${image}-${index}`} className="gallery-marquee-item">
              <img
                src={image}
                alt={`Gallery showcase ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 50% 60%, rgba(255,69,0,0.12) 0%, rgba(255,179,71,0.04) 40%, #0A0A0A 70%)",
        }}
      >
        <HeroVideoBackground />
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,69,0,0.5) 40px, rgba(255,69,0,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,69,0,0.5) 40px, rgba(255,69,0,0.5) 41px)",
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <img
            src="/logo.png"
            alt="Inkline Tattoo"
            className="h-64 w-auto mx-auto object-contain -mt-24 relative top-8 md:top-0"
            style={{ filter: "drop-shadow(0 0 30px rgba(255,69,0,0.7))" }}
          />

          <h1
            className="font-barlow text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-6 -mt-4 uppercase"
            style={{
              color: "#FFF5E0",
              textShadow: "0 0 40px rgba(255,69,0,0.3)",
            }}
          >
            San Antonio's Favourite
            <br />
            <span
              className="neon-red-glow"
              style={{
                color: "#FF4500",
                textShadow: "0 0 6px rgba(255,69,0,0.55), 0 0 12px rgba(255,69,0,0.35)",
              }}
            >
              Tattoo & Piercing
            </span>
            <br />
            Studio
          </h1>

          <p
            className="text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,245,224,0.8)" }}
          >
            Custom ink, expert piercings, and crazy deals — all under one roof on Loop 1604.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book"
              className="btn-primary-neon px-8 py-4 rounded text-white font-bold text-lg tracking-wider uppercase w-full sm:w-auto text-center"
              style={{ background: "#FF4500" }}
            >
              Book Your Session
            </Link>
            <Link
              href="/specials"
              className="px-8 py-4 rounded font-bold text-lg tracking-wider uppercase w-full sm:w-auto text-center border-2 hover:bg-[#FFB347] hover:border-[#FFB347] hover:text-black transition-all"
              style={{
                borderColor: "#FFB347",
                color: "#FFB347",
              }}
            >
              See Our Specials
            </Link>
          </div>
        </div>

        {/* Bottom glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #0A0A0A 0%, transparent 100%)",
          }}
        />
      </section>

      {/* TRUST BAR */}
      <section
        className="hidden md:block py-6 border-y"
        style={{
          background: "#181818",
          borderColor: "rgba(255,69,0,0.3)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 items-center text-center">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex gap-1 justify-center">
                {[1,2,3,4,5].map(i => <span key={i} className="text-2xl text-[#FFB347]">★</span>)}
              </div>
              <p className="font-bold text-[#FFF5E0] mt-1">
                <span className="text-2xl" style={{ color: "#FFB347" }}>4.9</span>
                <span className="text-sm ml-1 opacity-70">/ 978 Google Reviews</span>
              </p>
            </div>
          </div>
          <div className="w-px h-12 hidden md:block" style={{ background: "rgba(255,69,0,0.3)" }} />
          <div className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>
            <span className="text-[#FFB347] font-bold">5 Talented Artists</span> + <span className="text-[#FFB347] font-bold">2 Expert Piercers</span>
          </div>
          <div className="w-px h-12 hidden md:block" style={{ background: "rgba(255,69,0,0.3)" }} />
          <div className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>
            📍 Loop 1604, <span className="font-bold text-[#FFF5E0]">San Antonio, TX</span>
          </div>
          <div className="w-px h-12 hidden md:block" style={{ background: "rgba(255,69,0,0.3)" }} />
          <div className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>
            🔥 <span className="text-[#FFB347] font-bold">$10 Piercing Days</span> — Follow us to stay in the loop
          </div>
        </div>
      </section>

      <GalleryShowcase />

      {/* REVIEWS */}
      <section 
        className="py-20 px-4 relative"
        style={{ 
          backgroundColor: "#0F0F0F",
          backgroundImage: "url('https://i.postimg.cc/fbg3pdms/image.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        {/* Dark overlay for readability */}
        <div 
          className="absolute inset-0" 
          style={{ 
            background: "linear-gradient(rgba(15, 15, 15, 0.75), rgba(15, 15, 15, 0.85))"
          }}
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => <span key={i} className="text-4xl text-[#FFB347]">★</span>)}
              </div>
              <span className="font-barlow text-7xl md:text-8xl font-black" style={{ color: "#FFF5E0" }}>4.9</span>
            </div>
            <p className="text-xl md:text-2xl font-medium" style={{ color: "rgba(255,245,224,0.8)" }}>
              Google Reviews (978 reviews)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="card-hover rounded-xl overflow-hidden border backdrop-blur-sm"
                style={{
                  background: "rgba(26, 26, 26, 0.9)",
                  borderColor: "rgba(255,179,71,0.3)",
                }}
              >
                {/* Customer Photo */}
                <div className="h-48 overflow-hidden">
                  <img 
                    src={r.image} 
                    alt={`Photo from ${r.name}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23FF4500'/%3E%3Ctext x='200' y='150' text-anchor='middle' dy='0.3em' font-family='Arial, sans-serif' font-size='24' fill='white'%3ECustomer Photo%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                
                {/* Review Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-bold text-base md:text-lg" style={{ color: "#FFB347" }}>
                      {r.name}
                    </p>
                    <p className="text-sm" style={{ color: "rgba(255,245,224,0.72)" }}>
                      {r.timeAgo}
                    </p>
                  </div>
                  <StarRating count={r.stars} />
                  <ReviewText text={r.text} />
                </div>
              </div>
            ))}
          </div>

          {/* All Reviews Button */}
          <div className="text-center">
            <a
              href="https://www.google.com/search?q=Inkline+Tattoo+San+Antonio+Reviews&client=firefox-b-lm&hs=meB&sca_esv=6e72ffa629272dce&hl=en-IE&biw=1920&bih=934&sxsrf=ANbL-n7aslV24WF8UttoOlLf_Jk2uU9nrA%3A1773503974649&ei=5oW1acOsJ9eihbIP8a632Qo&ved=0ahUKEwjDt6qT4Z-TAxVXUUEAHXHXLasQ4dUDCBE&uact=5&oq=Inkline+Tattoo+San+Antonio+Reviews&gs_lp=Egxnd3Mtd2l6LXNlcnAiIklua2xpbmUgVGF0dG9vIFNhbiBBbnRvbmlvIFJldmlld3MyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyDRAAGLADGNYEGEcYyQMyChAAGLADGNYEGEcyChAAGLADGNYEGEcyDhAAGIAEGLADGJIDGIoFMg4QABiABBiwAxiSAxiKBTINEAAYgAQYsAMYQxiKBTIOEAAYsAMY5AIY1gTYAQEyDhAAGLADGOQCGNYE2AEBMhcQLhiwAxi4BhjYAhjIAxjaBhjcBtgBATIXEC4YsAMYuAYY2AIYyAMY2gYY3AbYAQFI3QRQAFgAcAF4AZABAJgBAKABAKoBALgBA8gBAJgCAaACH5gDAIgGAZAGD7oGBggBEAEYCZIHATGgBwCyBwC4BwDCBwM0LTHIBxqACAA&sclient=gws-wiz-serp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full font-semibold tracking-wide transition-all"
              style={{
                background: "linear-gradient(135deg, #2E73FF 0%, #2A55E6 45%, #2D7BFF 100%)",
                color: "#FFFFFF",
                boxShadow: "0 10px 24px rgba(30, 95, 255, 0.35)",
                opacity: 1,
              }}
            >
              <span
                aria-hidden="true"
                className="text-3xl font-black leading-none"
                style={{
                  background: "conic-gradient(#EA4335 0 25%, #FBBC05 25% 50%, #34A853 50% 75%, #4285F4 75% 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                G
              </span>
              <span className="text-base tracking-[0.1em]" style={{ color: "#FFD54F" }}>★★★★☆</span>
              <span className="text-xs md:text-sm uppercase">4.9 Stars! Read Our Reviews On Google</span>
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED ARTISTS PREVIEW */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{ background: "#1A1A1A" }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://i.postimg.cc/3xh3BFSL/image.png"
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.82) contrast(1.05)", objectPosition: "center 20%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, rgba(26,26,26,0.34) 0%, rgba(26,26,26,0.52) 100%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-oswald text-5xl md:text-6xl tracking-wider font-semibold" style={{ color: "#FF4500" }}>
              Meet Our Artists
            </h2>
            <p className="mt-3 text-base" style={{ color: "rgba(255,245,224,0.7)" }}>
              Five incredible tattooers, five unique styles. Find your perfect match.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {["Lets Molina", "Dominique", "Fernando", "Colin Radick", "Larry"].map((name, i) => (
              <Link
                key={name}
                href="/artists"
                className="card-hover rounded-lg overflow-hidden border text-center"
                style={{
                  background: "#1A1A1A",
                  borderColor: "rgba(255,69,0,0.15)",
                }}
              >
                <div
                  className="h-48 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, rgba(255,69,0,${0.05 + i * 0.02}) 0%, rgba(255,179,71,${0.03 + i * 0.01}) 100%)`,
                  }}
                >
                  <div className="text-5xl">🎨</div>
                </div>
                <div className="p-4">
                  <p className="font-oswald text-2xl md:text-3xl tracking-wider font-medium" style={{ color: "#FFF5E0" }}>{name}</p>
                  <p className="text-sm md:text-base mt-2 font-semibold" style={{ color: "#FF4500" }}>VIEW WORK →</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/artists"
              className="inline-block px-8 py-3 rounded border-2 font-bold tracking-wider uppercase hover:bg-[#FF4500] hover:border-[#FF4500] transition-all"
              style={{ borderColor: "#FF4500", color: "#FF4500" }}
            >
              See All Artists
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className="py-24 px-4 relative overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,69,0,0.08) 0%, rgba(10,10,10,0.95) 60%, #0A0A0A 100%)",
        }}
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(255,69,0,0.3) 30px, rgba(255,69,0,0.3) 31px), repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(255,69,0,0.3) 30px, rgba(255,69,0,0.3) 31px)",
          }}
        />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-4" style={{ background: "rgba(255,179,71,0.2)", color: "#FFB347" }}>
              Start Your Journey
            </span>
            <h2 className="font-barlow text-5xl md:text-6xl font-black tracking-wider mb-6 uppercase" style={{ color: "#FFF5E0" }}>
              ready to get inked?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(255,245,224,0.8)" }}>
              <span className="block font-medium" style={{ color: "#FFB347" }}>
                Free consultations • Custom designs • Walk-ins welcome
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book"
              className="btn-primary-neon px-8 py-4 rounded-lg text-white font-bold text-lg tracking-wider uppercase min-w-[200px]"
              style={{ background: "#FF4500" }}
            >
              Book Consultation
            </Link>
            <Link
              href="/artists"
              className="px-8 py-4 rounded-lg font-bold text-lg tracking-wider uppercase border-2 hover:bg-[#FFB347] hover:text-black transition-all min-w-[200px]"
              style={{
                borderColor: "#FFB347",
                color: "#FFB347",
              }}
            >
              See Artists
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-black" style={{ color: "#FF4500" }}>5</div>
              <p className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>Talented Artists</p>
            </div>
            <div>
              <div className="text-2xl font-black" style={{ color: "#FFB347" }}>10+</div>
              <p className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>Years Experience</p>
            </div>
            <div>
              <div className="text-2xl font-black" style={{ color: "#FF4500" }}>2000+</div>
              <p className="text-sm font-medium" style={{ color: "rgba(255,245,224,0.7)" }}>Happy Customers</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
