import GlowButton from "../components/GlowButton";
import { assets, partnerLogos } from "../data/siteData";

export default function TrustedCompaniesSection() {
  return (
    <section className="bg-[#010b14] py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* TITLE + LOGOS */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-16 gap-10">
          <h2 className="text-4xl md:text-5xl font-orbitron text-white">
            <span className="text-cyan-400">Trusted By</span>
            <br />
            Big Company
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-slate-500 font-orbitron text-xl">
            {partnerLogos.map((logo) => (
              <div key={logo}>{logo}</div>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <img
            src={assets.factoryTeam}
            alt="team"
            className="rounded-xl w-full"
          />

          {/* RIGHT CONTENT */}
          <div>
            <h3 className="text-4xl font-orbitron text-white">
              Transform Your Business With{" "}
              <span className="text-cyan-400">AI Technology</span>
            </h3>

            <p className="mt-6 text-slate-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="mt-8">
              <GlowButton>Learn More</GlowButton>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}