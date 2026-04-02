import GlowButton from "../components/GlowButton";
import { services } from "../data/siteData";

export default function ServicesSection() {
  return (
    <section className="bg-[#010b14] py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-10">

        {/* LEFT */}
        <div>
          <h2 className="text-5xl font-orbitron text-white">
            Explore Best <br />
            <span className="text-cyan-400">AI Services</span>
          </h2>

          <p className="mt-6 text-slate-400 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod tempor.
          </p>

          <div className="mt-8">
            <GlowButton>All Services</GlowButton>
          </div>
        </div>

        {/* RIGHT (SCROLLABLE CARDS) */}
        <div className="max-h-[800px] overflow-y-auto pr-2 space-y-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="relative rounded-xl overflow-hidden border border-cyan-400/10 bg-[#04111b]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover opacity-60"
                />

                <div className="p-6">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-cyan-400 text-black mb-4">
                    <Icon size={20} />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-slate-400">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}