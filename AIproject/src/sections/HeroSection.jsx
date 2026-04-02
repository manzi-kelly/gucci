import { Play } from "lucide-react";
import { assets } from "../data/siteData";
import GlowButton from "../components/GlowButton";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_center,#043544_0%,#031621_38%,#010b14_100%)]"
    >
      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.1fr_1fr_0.8fr] lg:px-10">
        
        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-xl">
          <h1 className="font-orbitron text-5xl font-semibold leading-[1.15] text-white md:text-6xl xl:text-7xl">
            <span className="text-cyan-400">Empowering</span>
            <br />
            The Future With
            <br />
            AI &amp; Robotics
          </h1>

          <div className="mt-12 flex flex-wrap items-center gap-10">
            <GlowButton>Explore Now</GlowButton>

            <div>
              <div className="font-orbitron text-5xl font-semibold text-white">
                200 +
              </div>
              <div className="mt-2 text-2xl text-slate-500">
                Trusted Companies
              </div>
            </div>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="relative flex justify-center">
          <div className="absolute inset-x-10 top-20 h-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <img
            src={assets.heroRobot}
            alt="AI Robot"
            className="relative z-10 max-h-[620px] w-full max-w-[540px] object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative z-10 max-w-sm justify-self-end">
          <div className="mb-10 flex items-center gap-5">
            <button className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-lg transition hover:scale-105">
              <Play size={28} fill="currentColor" />
            </button>

            <span className="font-orbitron text-3xl font-medium text-white">
              Watch Intro
            </span>
          </div>

          <p className="text-xl leading-10 text-slate-400">
            Our AI and robotics company specializes in the development of
            cutting-edge technology for a wide range of industries.
          </p>
        </div>
      </div>
    </section>
  );
}