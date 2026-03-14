import { Link, useRoute } from "wouter";
import { useState } from "react";

const piercers = [
  {
    id: "shye",
    name: "Shye",
    instagram: "@shyestabz",
    specialty: "Ear Curation & Cartilage",
    bio: "Shye is a master of ear curation — building cohesive, stunning ear stacks that fit your vibe perfectly. Gentle, precise, and endlessly creative.",
    note: "Known for painless industrials and complex helix combos.",
    gallery: [
      "https://i.postimg.cc/QxGr9tjd/shyestabz-2024-10-01T174249-000Z.jpg",
      "https://i.postimg.cc/j5Dm3mNm/shyestabz-2024-10-01T174249-000Z-1.jpg",
      "https://i.postimg.cc/xCkGk6qD/shyestabz-2024-10-01T174249-000Z-2.jpg",
      "https://i.postimg.cc/RZs8j5NX/shyestabz-2024-11-04T195854-000Z.jpg",
      "https://i.postimg.cc/3x4Bvddw/shyestabz-2024-11-04T195854-000Z-1.jpg",
      "https://i.postimg.cc/DfMN6ZNx/shyestabz-2024-11-04T195854-000Z-2.jpg",
      "https://i.postimg.cc/kMY9FJzT/shyestabz-2024-12-09T194148-000Z.jpg",
      "https://i.postimg.cc/P54DjMZW/shyestabz-2024-12-09T194148-000Z-1.jpg",
      "https://i.postimg.cc/rsHNHh5K/shyestabz-2024-12-09T194148-000Z-2.jpg",
      "https://i.postimg.cc/L6vG94Vx/shyestabz-2024-12-09T194148-000Z-3.jpg",
      "https://i.postimg.cc/bNwdPkTJ/shyestabz-2024-12-09T194148-000Z-4.jpg",
      "https://i.postimg.cc/8P9d3ZXq/shyestabz-2025-01-07T211154-000Z.jpg"
    ]
  },
  {
    id: "gummy",
    name: "Gummy",
    instagram: "@gummypokesyousilly",
    specialty: "Body & Advanced Piercings",
    bio: "Gummy brings a playful energy and a seriously skilled hand to all body piercing. Nothing scares her — the more adventurous the placement, the better.",
    note: "Ask about her $10 piercing day specials!",
    gallery: [
      "https://i.postimg.cc/cJ4CqNxK/gummypokesyousilly-2024-10-01T174327-000Z.jpg",
      "https://i.postimg.cc/htNfJ2dp/gummypokesyousilly-2024-10-01T174327-000Z-1.jpg",
      "https://i.postimg.cc/SNcH7ksQ/gummypokesyousilly-2024-10-01T174327-000Z-2.jpg",
      "https://i.postimg.cc/ht0pGfVL/gummypokesyousilly-2024-10-01T174327-000Z-3.jpg",
      "https://i.postimg.cc/K8Px1t3M/gummypokesyousilly-2024-11-04T195934-000Z.jpg",
      "https://i.postimg.cc/05kR6nZm/gummypokesyousilly-2024-11-04T195934-000Z-1.jpg",
      "https://i.postimg.cc/qv4xLnWk/gummypokesyousilly-2024-11-04T195934-000Z-2.jpg",
      "https://i.postimg.cc/q7VGvmFh/gummypokesyousilly-2024-11-04T195934-000Z-3.jpg",
      "https://i.postimg.cc/zfQczrD9/gummypokesyousilly-2024-12-09T194228-000Z.jpg",
      "https://i.postimg.cc/TY44D4Dk/gummypokesyousilly-2024-12-09T194228-000Z-1.jpg",
      "https://i.postimg.cc/m2hY47K7/gummypokesyousilly-2024-12-09T194228-000Z-2.jpg",
      "https://i.postimg.cc/FK9ymYJv/gummypokesyousilly-2024-12-09T194228-000Z-3.jpg",
      "https://i.postimg.cc/NFG9VfGm/gummypokesyousilly-2024-12-09T194228-000Z-4.jpg",
      "https://i.postimg.cc/yxWg8mzH/gummypokesyousilly-2024-12-09T194228-000Z-5.jpg",
      "https://i.postimg.cc/JhZqJd7g/gummypokesyousilly-2024-12-09T194228-000Z-6.jpg",
      "https://i.postimg.cc/HkXP5d9k/gummypokesyousilly-2024-12-09T194228-000Z-7.jpg",
      "https://i.postimg.cc/L5vVhGN5/gummypokesyousilly-2024-12-09T194228-000Z-8.jpg",
      "https://i.postimg.cc/FsjYKVW6/gummypokesyousilly-2024-12-09T194228-000Z-9.jpg",
      "https://i.postimg.cc/26vnDJr0/gummypokesyousilly-2025-01-07T211234-000Z.jpg"
    ]
  },
];

// Individual Piercer Gallery Component
function PiercerGallery({ piercer, onBack }: { piercer: any; onBack: () => void }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[#FFB347] hover:text-[#FF4500] transition-colors"
        >
          ← Back to All Piercers
        </button>

        {/* Piercer Header */}
        <div className="text-center mb-12">
          <h1 className="font-oswald text-5xl md:text-6xl tracking-wider font-semibold" style={{ color: "#FF4500" }}>
            {piercer.name}
          </h1>
          <p className="text-xl font-semibold mt-2" style={{ color: "#FFB347" }}>
            {piercer.specialty}
          </p>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.8)" }}>
            {piercer.bio}
          </p>
          <div
            className="mt-6 inline-block px-4 py-2 rounded text-sm italic"
            style={{
              background: "rgba(255,179,71,0.08)",
              borderLeft: "3px solid #FFB347",
              color: "#FFB347",
            }}
          >
            💡 {piercer.note}
          </div>
          <a
            href={`https://instagram.com/${piercer.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 text-[#FFB347] hover:text-[#FF4500] transition-colors"
          >
            📸 {piercer.instagram}
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {piercer.gallery.map((image: string, i: number) => (
            <div
              key={i}
              className="card-hover rounded-xl overflow-hidden border cursor-pointer"
              style={{ borderColor: "rgba(255,179,71,0.3)" }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`${piercer.name} piercing work ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Booking CTA */}
        <div className="text-center">
          <Link
            href={`/book?piercer=${piercer.id}`}
            className="inline-block px-8 py-4 rounded text-white font-bold text-lg tracking-wider uppercase transition-all btn-primary-neon"
            style={{ background: "#FFB347" }}
          >
            Book with {piercer.name}
          </Link>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage}
              alt="Enlarged piercing work"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white text-2xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Piercers() {
  // Check if we're viewing a specific piercer
  const [, params] = useRoute("/piercers/:piercerId");
  const [selectedPiercer, setSelectedPiercer] = useState<any>(null);

  // Find piercer by URL param or selectedPiercer state
  const currentPiercer = params?.piercerId 
    ? piercers.find(p => p.id === params.piercerId)
    : selectedPiercer;

  if (currentPiercer) {
    return (
      <PiercerGallery 
        piercer={currentPiercer} 
        onBack={() => {
          setSelectedPiercer(null);
          window.history.pushState({}, '', '/piercers');
        }}
      />
    );
  }

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-oswald text-5xl md:text-6xl tracking-wider font-semibold" style={{ color: "#FF4500" }}>
            Our Piercers
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Expert hands, gentle technique, and zero judgment. Whether it's your first or your fiftieth, we've got you.
          </p>
        </div>

        {/* Piercer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {piercers.map((piercer, i) => (
            <div
              key={piercer.name}
              className="card-hover rounded-xl overflow-hidden border flex flex-col"
              style={{
                background: "#111111",
                borderColor: "rgba(255,179,71,0.25)",
              }}
            >
              {/* Photo placeholder */}
              <div
                className="h-64 flex flex-col items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, rgba(255,179,71,${0.08 + i * 0.02}) 0%, rgba(255,69,0,${0.05 + i * 0.015}) 100%)`,
                }}
              >
                <div className="text-7xl">💎</div>
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="font-oswald text-2xl tracking-wider font-medium" style={{ color: "#FFF5E0" }}>
                  {piercer.name}
                </h2>
                <p className="text-xs font-bold uppercase tracking-wider mt-0.5 mb-1" style={{ color: "#FFB347" }}>
                  {piercer.specialty}
                </p>
                <a
                  href={`https://instagram.com/${piercer.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs hover:text-[#FF4500] transition-colors mb-4"
                  style={{ color: "rgba(255,179,71,0.6)" }}
                >
                  📸 {piercer.instagram}
                </a>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(255,245,224,0.75)" }}>
                  {piercer.bio}
                </p>
                <div
                  className="mt-4 px-3 py-2 rounded text-xs italic"
                  style={{
                    background: "rgba(255,179,71,0.08)",
                    borderLeft: "3px solid #FFB347",
                    color: "#FFB347",
                  }}
                >
                  💡 {piercer.note}
                </div>

                {/* View Gallery Button */}
                <button
                  onClick={() => setSelectedPiercer(piercer)}
                  className="mt-3 block text-center py-2 rounded text-sm font-bold tracking-wider uppercase hover:brightness-110 transition-all"
                  style={{
                    background: "rgba(255,179,71,0.15)",
                    border: "1px solid rgba(255,179,71,0.4)",
                    color: "#FFB347",
                  }}
                >
                  View Gallery
                </button>
                
                <Link
                  href={`/book?piercer=${piercer.id}`}
                  className="mt-2 block text-center py-3 rounded font-bold tracking-wider uppercase text-sm hover:brightness-110 transition-all"
                  style={{
                    background: "rgba(255,69,0,0.15)",
                    border: "1px solid rgba(255,69,0,0.4)",
                    color: "#FF4500",
                  }}
                >
                  Book with {piercer.name}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Info section */}
        <div
          className="mt-16 rounded-2xl p-8 md:p-12 border text-center max-w-3xl mx-auto"
          style={{
            background: "#111111",
            borderColor: "rgba(255,69,0,0.2)",
          }}
        >
          <h2 className="font-bebas text-4xl tracking-widest mb-4" style={{ color: "#FFB347" }}>
            Safe, Sterile & Welcoming
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "rgba(255,245,224,0.8)" }}>
            All our piercers use single-use, sterile equipment and implant-grade jewellery. We follow the highest APP (Association of Professional Piercers) standards. We'll always walk you through aftercare and check in on your healing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {["Implant-Grade Jewellery", "Single-Use Needles", "APP Standards", "Aftercare Guidance", "Walk-Ins Welcome"].map(tag => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
                style={{
                  background: "rgba(255,69,0,0.12)",
                  border: "1px solid rgba(255,69,0,0.3)",
                  color: "#FF4500",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
