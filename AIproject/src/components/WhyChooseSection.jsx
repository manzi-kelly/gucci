import SectionTitle from "../components/SectionTitle";
import { whyChooseCards } from "../data/siteData";

export default function WhyChooseSection() {
  return (
    <section id="about" className="border-t border-white/5 bg-[#010b14] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          title="Why Choose"
          titleAccent="Artifice?"
          description="Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group rounded-[22px] border border-cyan-400/15 bg-[linear-gradient(120deg,rgba(6,31,44,0.98),rgba(3,47,60,0.86))] p-10 transition duration-300 hover:-translate-y-5 hover:border-cyan-400/35 hover:shadow-card"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-400 text-[#02111a] shadow-[0_0_20px_rgba(0,229,255,0.25)]">
                  <Icon size={34} />
                </div>
                <h3 className="font-orbitron text-[32px] font-semibold leading-tight text-white">{card.title}</h3>
                <p className="mt-6 text-xl leading-10 text-slate-400">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
