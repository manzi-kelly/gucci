import { whyChooseCards } from "../data/siteData";

export default function WhyChooseSection() {
  return (
    <section className="bg-[#010b14] py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* TITLE */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-orbitron text-white">
            Why Choose <span className="text-cyan-400">Artifice?</span>
          </h2>
          <p className="mt-5 text-slate-400 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {whyChooseCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="p-8 rounded-xl bg-[#04111b] border border-cyan-400/10 transition hover:-translate-y-3 hover:shadow-lg"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-cyan-400 text-black mb-6">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {card.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}