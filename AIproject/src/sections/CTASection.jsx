// ================================
import GlowButton from "../components/GlowButton";
import { assets } from "../data/siteData";

export default function CTASection() {
  return (
    <section id="contact" className="border-t border-white/5 bg-[#010b14] pt-16">
      <div className="mx-auto max-w-[1800px] overflow-hidden bg-[linear-gradient(90deg,#010b14_0%,#051d28_55%,#031520_100%)]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex justify-center lg:justify-start">
            <img src={assets.ctaRobot} alt="Call to action robot" className="max-h-[560px] w-full max-w-[860px] object-contain" />
          </div>
          <div className="px-6 py-16 lg:px-12 xl:px-16">
            <h2 className="font-orbitron text-4xl font-semibold leading-[1.22] text-white md:text-5xl xl:text-6xl">
              Unlock The Potential Of AI
              <br />
              And Robotics With <span className="text-cyan-400">Artifice</span>
            </h2>
            <p className="mt-8 max-w-2xl text-xl leading-10 text-slate-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="mt-10">
              <GlowButton>Contact Us</GlowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
