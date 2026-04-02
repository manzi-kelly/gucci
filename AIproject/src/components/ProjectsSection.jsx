// ================================
import { ArrowRight } from "lucide-react";
import GlowButton from "../components/GlowButton";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../data/siteData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-white/5 bg-[#010b14] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          title="Take A Look At Our"
          titleAccent="Completed Projects"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-[26px] border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(6,29,39,1),rgba(4,20,31,1))]">
              <img src={project.image} alt={project.title} className="h-[430px] w-full object-cover" />
              <div className="mx-10 -mt-14 rounded-[20px] bg-[#02111b] px-8 py-8 shadow-2xl">
                <h3 className="font-orbitron text-4xl font-semibold text-white">{project.title}</h3>
                <p className="mt-5 text-xl leading-10 text-slate-400">{project.description}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-3 font-orbitron text-xl font-medium text-cyan-400 transition hover:gap-4">
                  View Details <ArrowRight size={20} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <GlowButton>View All Projects</GlowButton>
        </div>
      </div>
    </section>
  );
}