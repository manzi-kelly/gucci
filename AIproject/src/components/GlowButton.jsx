export default function GlowButton({ children }) {
  return (
    <button className="rounded-full border border-cyan-400 px-6 py-3 text-white hover:bg-cyan-400 hover:text-black transition">
      {children}
    </button>
  );
}