import { useState } from "react";

const artists = ["All", "Lets Molina", "James", "Larry", "Travis", "Colin", "Vince", "Porkchop", "Dominique"];
const styles = ["All Styles", "Traditional", "Black & Grey", "Fine Line", "Japanese", "Watercolour", "Illustrative", "Flash"];

const galleryItems = [
  { id: 1, artist: "Lets Molina", style: "Traditional", emoji: "🦅", title: "Eagle Banner", height: "h-56" },
  { id: 2, artist: "James", style: "Black & Grey", emoji: "🐺", title: "Wolf Portrait", height: "h-72" },
  { id: 3, artist: "Larry", style: "Fine Line", emoji: "🔶", title: "Sacred Geometry", height: "h-48" },
  { id: 4, artist: "Travis", style: "Traditional", emoji: "⚓", title: "Anchor & Rose", height: "h-64" },
  { id: 5, artist: "Colin", style: "Japanese", emoji: "🐉", title: "Full Dragon Sleeve", height: "h-80" },
  { id: 6, artist: "Vince", style: "Illustrative", emoji: "🌀", title: "Surreal Clock", height: "h-52" },
  { id: 7, artist: "Porkchop", style: "Flash", emoji: "⚡", title: "Flash Set #13", height: "h-44" },
  { id: 8, artist: "Dominique", style: "Watercolour", emoji: "🌸", title: "Botanical Bouquet", height: "h-68" },
  { id: 9, artist: "Lets Molina", style: "Traditional", emoji: "🗡️", title: "Traditional Dagger", height: "h-60" },
  { id: 10, artist: "James", style: "Black & Grey", emoji: "🦁", title: "Lion Realism", height: "h-48" },
  { id: 11, artist: "Larry", style: "Fine Line", emoji: "🌿", title: "Delicate Fern", height: "h-56" },
  { id: 12, artist: "Colin", style: "Japanese", emoji: "🎏", title: "Koi Pond Back Piece", height: "h-76" },
  { id: 13, artist: "Vince", style: "Illustrative", emoji: "🔮", title: "Crystal Skull", height: "h-52" },
  { id: 14, artist: "Porkchop", style: "Flash", emoji: "🍀", title: "Lucky Clover", height: "h-44" },
  { id: 15, artist: "Dominique", style: "Watercolour", emoji: "🦋", title: "Watercolour Butterfly", height: "h-60" },
  { id: 16, artist: "Travis", style: "Traditional", emoji: "🌹", title: "Classic Rose", height: "h-48" },
];

export default function Gallery() {
  const [activeArtist, setActiveArtist] = useState("All");
  const [activeStyle, setActiveStyle] = useState("All Styles");

  const filtered = galleryItems.filter(item => {
    const artistMatch = activeArtist === "All" || item.artist === activeArtist;
    const styleMatch = activeStyle === "All Styles" || item.style === activeStyle;
    return artistMatch && styleMatch;
  });

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-bebas text-6xl md:text-7xl tracking-widest" style={{ color: "#FF4500" }}>
            Gallery
          </h1>
          <p className="mt-4 text-lg" style={{ color: "rgba(255,245,224,0.75)" }}>
            A look at what we've been creating on Loop 1604. Filter by artist or style.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Artist filter */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#FF4500" }}>Filter by Artist</p>
            <div className="flex flex-wrap gap-2">
              {artists.map(artist => (
                <button
                  key={artist}
                  onClick={() => setActiveArtist(artist)}
                  className="px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all"
                  style={{
                    background: activeArtist === artist ? "#FF4500" : "rgba(255,69,0,0.1)",
                    color: activeArtist === artist ? "#fff" : "rgba(255,245,224,0.7)",
                    border: `1px solid ${activeArtist === artist ? "#FF4500" : "rgba(255,69,0,0.25)"}`,
                  }}
                >
                  {artist}
                </button>
              ))}
            </div>
          </div>

          {/* Style filter */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#FFB347" }}>Filter by Style</p>
            <div className="flex flex-wrap gap-2">
              {styles.map(style => (
                <button
                  key={style}
                  onClick={() => setActiveStyle(style)}
                  className="px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all"
                  style={{
                    background: activeStyle === style ? "#FFB347" : "rgba(255,179,71,0.1)",
                    color: activeStyle === style ? "#0A0A0A" : "rgba(255,245,224,0.7)",
                    border: `1px solid ${activeStyle === style ? "#FFB347" : "rgba(255,179,71,0.25)"}`,
                  }}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm" style={{ color: "rgba(255,245,224,0.5)" }}>
          Showing {filtered.length} of {galleryItems.length} pieces
        </p>

        {/* Masonry Grid */}
        {filtered.length > 0 ? (
          <div className="masonry-grid">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`masonry-item card-hover rounded-xl overflow-hidden border ${item.height}`}
                style={{
                  background: `linear-gradient(135deg, rgba(255,69,0,0.08) 0%, rgba(255,179,71,0.05) 100%)`,
                  borderColor: "rgba(255,69,0,0.15)",
                }}
              >
                <div className="h-full flex flex-col items-center justify-center p-6 relative">
                  <div className="text-6xl mb-3">{item.emoji}</div>
                  <div className="text-center">
                    <p className="font-bold text-sm" style={{ color: "#FFF5E0" }}>{item.title}</p>
                    <p className="text-xs mt-1" style={{ color: "#FF4500" }}>{item.artist}</p>
                    <span
                      className="inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        background: "rgba(255,179,71,0.12)",
                        color: "#FFB347",
                      }}
                    >
                      {item.style}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg" style={{ color: "rgba(255,245,224,0.5)" }}>No pieces match that filter.</p>
            <button
              onClick={() => { setActiveArtist("All"); setActiveStyle("All Styles"); }}
              className="mt-4 text-sm underline"
              style={{ color: "#FF4500" }}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Instagram CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg mb-4" style={{ color: "rgba(255,245,224,0.75)" }}>
            See hundreds more pieces on our Instagram
          </p>
          <a
            href="https://www.instagram.com/inklinetattoosanantonio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-lg tracking-wider uppercase"
            style={{
              background: "linear-gradient(135deg, #FF4500, #FFB347)",
              color: "#fff",
            }}
          >
            📸 Follow @inklinetattoosanantonio
          </a>
        </div>
      </div>
    </main>
  );
}
