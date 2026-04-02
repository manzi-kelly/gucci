import GlowButton from "../components/GlowButton";
import { services } from "../data/siteData";

export default function ServicesSection() {
  return (
    <section id="services" className="border-t border-white/5 bg-[#010b14] py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-orbitron text-5xl font-semibold leading-[1.15] text-white md:text-6xl">
            Explore Best
            <br />
            <span className="text-cyan-400">AI Services</span>
          </h2>

          <p className="mt-8 max-w-md text-xl leading-10 text-slate-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod tempor.
          </p>

          <div className="mt-10">
            <GlowButton>All Services</GlowButton>
          </div>
        </div>

        <div className="max-h-[980px] overflow-y-auto pr-2 [scrollbar-color:#00d9ff_#041723] [scrollbar-width:thin]">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group relative flex min-h-[420px] overflow-hidden rounded-[22px] border border-cyan-400/10 bg-[#04111b]"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,17,27,0.2),rgba(3,17,27,0.9))]" />

                  <div className="relative z-10 mt-auto flex w-full flex-col justify-end p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
                      <Icon size={24} />
                    </div>

                    <h3 className="font-orbitron text-3xl font-semibold leading-snug text-white">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-lg leading-9 text-slate-300">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}