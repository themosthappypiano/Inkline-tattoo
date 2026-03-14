import { Link, useRoute } from "wouter";
import { useState } from "react";

// Artist data with gallery images
const artists = [
  {
    id: "lets-molina",
    name: "Lets Molina",
    specialty: "Traditional & Neo-Traditional",
    instagram: "@lets_molina_tattoo",
    bio: "Lets brings bold lines and vibrant colour to every piece. Known for iconic traditional flash and custom neo-trad designs that pop.",
    gallery: [
      "https://i.postimg.cc/ZKX8Q1PT/491459865-2043201496171593-4993426047389188550-n.jpg",
      "https://i.postimg.cc/Qd5QZ0Sx/503822244-1206700620916526-642748985563295270-n.jpg",
      "https://i.postimg.cc/NjT6vpbB/504124829-758530780036248-7635589870282750775-n.jpg",
      "https://i.postimg.cc/3xpXQn93/504442112-1082604070598745-4073063193379528721-n.jpg",
      "https://i.postimg.cc/NjT6vpbt/505476222-737322605454133-5363427256277733113-n.jpg",
      "https://i.postimg.cc/9QTdHJ1Q/506039158-2738331863030705-8032006992725756082-n.jpg",
      "https://i.postimg.cc/kg8QPfwD/516770883-18122542543461685-2339361066787689346-n.jpg",
      "https://i.postimg.cc/wjJXY0FM/542305104-1183634363782798-5315636487451950032-n.jpg",
      "https://i.postimg.cc/XYFf6QxZ/553300164-18130525855461685-6654335819694498432-n.jpg",
      "https://i.postimg.cc/sgSYCwKW/572870989-18135408127461685-9099337603365662265-n.jpg"
    ]
  },
  {
    id: "dominique",
    name: "Dominique",
    specialty: "Watercolour & Floral",
    instagram: "@seethebadaddiction",
    bio: "Dominique creates delicate, colourful watercolour tattoos and gorgeous botanical designs. Soft but unforgettable.",
    gallery: [
      "https://i.postimg.cc/k4Cwpkd0/seethebadaddiction-2025-06-07T165213-000Z.jpg",
      "https://i.postimg.cc/B63NVd03/seethebadaddiction-2025-07-19T181432-000Z.jpg",
      "https://i.postimg.cc/tTbDMLjj/seethebadaddiction-2025-08-05T214833-000Z.jpg",
      "https://i.postimg.cc/NMtbzWcY/seethebadaddiction-2025-08-26T202731-000Z.jpg",
      "https://i.postimg.cc/Hxm3hfgd/seethebadaddiction-2025-08-31T213016-000Z.jpg",
      "https://i.postimg.cc/mD4V50s2/seethebadaddiction-2025-08-31T213016-000Z-1.jpg",
      "https://i.postimg.cc/wvzFGSpj/seethebadaddiction-2025-08-31T213016-000Z-2.jpg",
      "https://i.postimg.cc/LXSvbrps/seethebadaddiction-2025-10-01T235525-000Z.jpg",
      "https://i.postimg.cc/B63NVd06/seethebadaddiction-2025-11-05T215632-000Z.jpg",
      "https://i.postimg.cc/fLs5r6N0/seethebadaddiction-2025-12-03T003845-000Z.jpg",
      "https://i.postimg.cc/W3VSHQvZ/seethebadaddiction-2025-12-07T185456-000Z.jpg",
      "https://i.postimg.cc/TwxQ4Z6r/seethebadaddiction-2025-12-09T204820-000Z.jpg",
      "https://i.postimg.cc/ZRLjtVbn/seethebadaddiction-2025-12-09T204820-000Z-1.jpg",
      "https://i.postimg.cc/xCPgDtfc/seethebadaddiction-2025-12-09T204820-000Z-2.jpg",
      "https://i.postimg.cc/ZRLjtVbW/seethebadaddiction-2026-02-21T185422-000Z.jpg",
      "https://i.postimg.cc/G2jzwqLG/seethebadaddiction-2026-02-21T185422-000Z-1.jpg",
      "https://i.postimg.cc/bJRLc3y1/seethebadaddiction-2026-02-27T182845-000Z.jpg",
      "https://i.postimg.cc/ZRLjtVbP/seethebadaddiction-2026-02-28T215518-000Z.jpg",
      "https://i.postimg.cc/DZc5kBvr/seethebadaddiction-2026-03-04T030525-000Z.jpg",
      "https://i.postimg.cc/SsGVFDS1/seethebadaddiction-2026-03-04T211717-000Z.jpg",
      "https://i.postimg.cc/1tKMhJmY/seethebadaddiction-2026-03-04T211717-000Z-1.jpg"
    ]
  },
  {
    id: "fernando",
    name: "Fernando",
    specialty: "Bold Traditional",
    instagram: "@alvarez_1045",
    bio: "Fernando delivers powerful traditional tattoos with crisp lines and bold colors. His work honors classic American tattooing traditions.",
    gallery: [
      "https://i.postimg.cc/mrG9c2zZ/alvarez-1045-2024-10-01T174055-000Z.jpg",
      "https://i.postimg.cc/9XhjtGQF/alvarez-1045-2024-10-01T174055-000Z-1.jpg",
      "https://i.postimg.cc/L6vz3xtG/alvarez-1045-2024-10-01T174055-000Z-2.jpg",
      "https://i.postimg.cc/Mp2VTy4r/alvarez-1045-2024-11-04T195653-000Z.jpg",
      "https://i.postimg.cc/mDf18zft/alvarez-1045-2024-11-04T195653-000Z-1.jpg",
      "https://i.postimg.cc/dQKm4J7z/alvarez-1045-2024-12-09T193947-000Z.jpg",
      "https://i.postimg.cc/T3NLz3Z1/alvarez-1045-2024-12-09T193947-000Z-1.jpg",
      "https://i.postimg.cc/P5VShWjZ/alvarez-1045-2024-12-09T193947-000Z-2.jpg",
      "https://i.postimg.cc/j2PJ5jc4/alvarez-1045-2024-12-09T193947-000Z-3.jpg",
      "https://i.postimg.cc/kgLJjqnn/alvarez-1045-2025-01-07T210954-000Z.jpg"
    ]
  },
  {
    id: "colin-radick",
    name: "Colin Radick",
    specialty: "Japanese & Oriental",
    instagram: "@lets_molina_tattoo",
    bio: "Colin's Japanese-inspired work is bold, fluid, and deeply researched. Koi, dragons, and motifs done with cultural reverence.",
    gallery: [
      "https://i.postimg.cc/XqPdCX51/lets-molina-tattoo-2024-10-01T174136-000Z.jpg",
      "https://i.postimg.cc/dtLQGS7B/lets-molina-tattoo-2024-10-01T174136-000Z-1.jpg",
      "https://i.postimg.cc/wTkpqx0m/lets-molina-tattoo-2024-10-01T174136-000Z-2.jpg",
      "https://i.postimg.cc/zBdGvg2c/lets-molina-tattoo-2024-11-04T195734-000Z.jpg",
      "https://i.postimg.cc/PxBPK3fR/lets-molina-tattoo-2024-11-04T195734-000Z-1.jpg",
      "https://i.postimg.cc/rskSLCq2/lets-molina-tattoo-2024-12-09T194027-000Z.jpg",
      "https://i.postimg.cc/6pJJMYTM/lets-molina-tattoo-2024-12-09T194027-000Z-1.jpg",
      "https://i.postimg.cc/ZqLDHPCt/lets-molina-tattoo-2024-12-09T194027-000Z-2.jpg",
      "https://i.postimg.cc/nVxGJ87F/lets-molina-tattoo-2024-12-09T194027-000Z-3.jpg",
      "https://i.postimg.cc/0yNHNdR8/lets-molina-tattoo-2024-12-09T194027-000Z-4.jpg",
      "https://i.postimg.cc/L5vXgf9X/lets-molina-tattoo-2025-01-07T211034-000Z.jpg"
    ]
  },
  {
    id: "larry",
    name: "Larry",
    specialty: "Fine Line & Geometric",
    instagram: "@bigdogtatt",
    bio: "Larry's precision fine-line work and geometric designs have earned him a following across San Antonio and beyond.",
    gallery: [
      "https://i.postimg.cc/KYT3dTyL/bigdogtatt-2024-10-01T174214-000Z.jpg",
      "https://i.postimg.cc/3NqQZkcm/bigdogtatt-2024-11-04T195814-000Z.jpg",
      "https://i.postimg.cc/15ktKBZw/bigdogtatt-2024-12-09T194107-000Z.jpg",
      "https://i.postimg.cc/XqPTrPYg/bigdogtatt-2024-12-09T194107-000Z-1.jpg",
      "https://i.postimg.cc/GmMWW00C/bigdogtatt-2025-01-07T211114-000Z.jpg"
    ]
  },
];

const styleEmojis = ["🔥", "🌸", "⚡", "🐉", "💎"];

// Individual Artist Gallery Component
function ArtistGallery({ artist, onBack }: { artist: any; onBack: () => void }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[#FFB347] hover:text-[#FF4500] transition-colors"
        >
          ← Back to All Artists
        </button>

        {/* Artist Header */}
        <div className="text-center mb-12">
          <h1 className="font-oswald text-5xl md:text-6xl tracking-wider font-semibold" style={{ color: "#FF4500" }}>
            {artist.name}
          </h1>
          <p className="text-xl font-semibold mt-2" style={{ color: "#FFB347" }}>
            {artist.specialty}
          </p>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.8)" }}>
            {artist.bio}
          </p>
          <a
            href={`https://instagram.com/${artist.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#FFB347] hover:text-[#FF4500] transition-colors"
          >
            📸 {artist.instagram}
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {artist.gallery.map((image: string, i: number) => (
            <div
              key={i}
              className="card-hover rounded-xl overflow-hidden border cursor-pointer"
              style={{ borderColor: "rgba(255,179,71,0.3)" }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`${artist.name} artwork ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Booking CTA */}
        <div className="text-center">
          <Link
            href={`/book?artist=${artist.id}`}
            className="inline-block px-8 py-4 rounded text-white font-bold text-lg tracking-wider uppercase transition-all btn-primary-neon"
            style={{ background: "#FF4500" }}
          >
            Book with {artist.name}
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
              alt="Enlarged artwork"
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

export default function Artists() {
  // Check if we're viewing a specific artist
  const [, params] = useRoute("/artists/:artistId");
  const [selectedArtist, setSelectedArtist] = useState<any>(null);

  // Find artist by URL param or selectedArtist state
  const currentArtist = params?.artistId 
    ? artists.find(a => a.id === params.artistId)
    : selectedArtist;

  if (currentArtist) {
    return (
      <ArtistGallery 
        artist={currentArtist} 
        onBack={() => {
          setSelectedArtist(null);
          window.history.pushState({}, '', '/artists');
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
            Our Artists
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,245,224,0.75)" }}>
            Five unique voices. One incredible studio. Browse their work, find your match, and let's make something together.
          </p>
        </div>

        {/* Artist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artists.map((artist, i) => (
            <div
              key={artist.name}
              className="card-hover rounded-xl overflow-hidden border flex flex-col"
              style={{
                background: "#111111",
                borderColor: "rgba(255,69,0,0.2)",
              }}
            >
              {/* Photo placeholder */}
              <div
                className="h-56 flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, rgba(255,69,0,${0.08 + i * 0.015}) 0%, rgba(255,179,71,${0.05 + i * 0.01}) 100%)`,
                }}
              >
                <div className="text-6xl mb-2">{styleEmojis[i]}</div>
                <div
                  className="absolute bottom-0 left-0 right-0 h-12"
                  style={{ background: "linear-gradient(to top, #111111, transparent)" }}
                />
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1">
                <h2
                  className="font-oswald text-xl tracking-wider font-medium"
                  style={{ color: "#FFF5E0" }}
                >
                  {artist.name}
                </h2>
                <p className="text-xs font-bold uppercase tracking-wider mt-0.5 mb-3" style={{ color: "#FF4500" }}>
                  {artist.specialty}
                </p>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(255,245,224,0.7)" }}>
                  {artist.bio}
                </p>
                <a
                  href={`https://instagram.com/${artist.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-xs font-semibold hover:text-[#FFB347] transition-colors"
                  style={{ color: "rgba(255,179,71,0.7)" }}
                >
                  📸 {artist.instagram}
                </a>
                
                {/* View Gallery Button */}
                <button
                  onClick={() => setSelectedArtist(artist)}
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
                  href={`/book?artist=${artist.id}`}
                  className="mt-2 block text-center py-2.5 rounded text-sm font-bold tracking-wider uppercase hover:brightness-110 transition-all"
                  style={{
                    background: "rgba(255,69,0,0.15)",
                    border: "1px solid rgba(255,69,0,0.4)",
                    color: "#FF4500",
                  }}
                >
                  Book with {artist.name.split(" ")[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg mb-6" style={{ color: "rgba(255,245,224,0.75)" }}>
            Not sure who to book with? Send us a message — we'll match you with the perfect artist for your idea.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 rounded border-2 font-bold tracking-wider uppercase hover:bg-[#FFB347] hover:border-[#FFB347] hover:text-black transition-all"
            style={{ borderColor: "#FFB347", color: "#FFB347" }}
          >
            Ask Us Anything
          </Link>
        </div>
      </div>
    </main>
  );
}
