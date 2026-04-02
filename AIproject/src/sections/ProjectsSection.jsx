import { projects } from "../data/siteData";

export default function ProjectsSection() {
  return (
    <section className="bg-[#010b14] py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron text-white">
            Take a look at our{" "}
            <span className="text-cyan-400">completed projects</span>
          </h2>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-xl border border-cyan-400/10 bg-[#04111b]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-slate-400">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}