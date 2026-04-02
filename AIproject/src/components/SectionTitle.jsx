export default function SectionTitle({ title, highlight }) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-orbitron text-white">
        {title}{" "}
        <span className="text-cyan-400">{highlight}</span>
      </h2>
    </div>
  );
}