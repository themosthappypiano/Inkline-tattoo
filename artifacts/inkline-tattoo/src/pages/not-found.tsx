import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-bebas text-9xl leading-none neon-red-glow" style={{ color: "#FF4500" }}>
          404
        </div>
        <h1 className="font-bebas text-4xl tracking-widest mt-4 mb-4" style={{ color: "#FFF5E0" }}>
          Page Not Found
        </h1>
        <p className="text-base mb-8" style={{ color: "rgba(255,245,224,0.65)" }}>
          Looks like this page got covered up. Let's get you back to the good stuff.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-4 rounded font-bold text-lg tracking-wider uppercase text-white"
          style={{ background: "#FF4500" }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
