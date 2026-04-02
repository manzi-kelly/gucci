// ================================
import GlowButton from "../components/GlowButton";
import { assets, partnerLogos } from "../data/siteData";

export default function TrustedCompaniesSection() {
  return (
    <section className="border-t border-white/5 bg-[#010b14] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-orbitron text-4xl font-semibold leading-tight text-white md:text-5xl">
              <span className="text-cyan-400">Trusted By</span>
              <br />
              Big Company
            </h2>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-6 text-center md:grid-cols-4">
            {partnerLogos.map((logo) => (
              <div key={logo} className="font-orbitron text-3xl font-semibold tracking-wide text-slate-700">
                {logo}
              </div>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <img src={assets.factoryTeam} alt="Factory team" className="w-full rounded-[26px] object-cover shadow-2xl" />
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_260px] lg:items-end">
            <div>
              <h3 className="font-orbitron text-5xl font-semibold leading-[1.2] text-white md:text-6xl">
                Transform Your Business
                <br />
                With <span className="text-cyan-400">AI Technology</span>
              </h3>
              <p className="mt-8 max-w-xl text-xl leading-10 text-slate-400">
                Lorem veniam, quis nostrud exercitation ullamco laboris. Sed uteniri perspiciatis unde omnis iste natus error sit voluptatem accusant doloremque laudantium.
              </p>
              <div className="mt-10">
                <GlowButton>Learn More</GlowButton>
              </div>
            </div>

            <img src={assets.laptopAi} alt="AI technology" className="w-full rounded-[20px] object-cover shadow-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}