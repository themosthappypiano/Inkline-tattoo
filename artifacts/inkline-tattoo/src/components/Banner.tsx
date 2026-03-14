export default function Banner() {
  return (
    <div
      className="neon-flicker w-full py-2.5 px-4 text-center text-sm font-semibold tracking-wide z-50"
      style={{ background: "linear-gradient(90deg, #7A2000 0%, #CC3700 50%, #7A2000 100%)" }}
    >
      <span style={{ color: "#FFB347" }}>
        🔥 Follow us for $10 Piercing Days + Special Events —
        <a
          href="https://www.instagram.com/inklinetattoosanantonio/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline ml-1 font-bold"
          style={{ color: "#FFFFFF" }}
        >
          @inklinetattoosanantonio
        </a>
      </span>
    </div>
  );
}
