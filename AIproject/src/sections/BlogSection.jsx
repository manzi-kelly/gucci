// ================================
import SectionTitle from "../components/SectionTitle";
import { blogs } from "../data/siteData";

export default function BlogSection() {
  return (
    <section id="blog" className="border-t border-white/5 bg-[#010b14] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          title="Latest Blog &"
          titleAccent="Articles"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article key={blog.title} className="group overflow-hidden rounded-[22px] bg-[#04111b]">
              <div className="relative overflow-hidden">
                <img src={blog.image} alt={blog.title} className="h-[560px] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,27,0.08),rgba(4,17,27,0.92))]" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-orbitron text-3xl font-semibold leading-snug text-white">{blog.title}</h3>
                  <p className="mt-5 text-lg leading-9 text-slate-400">{blog.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
