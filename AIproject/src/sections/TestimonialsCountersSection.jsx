import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { testimonials, counters } from "../data/siteData";

function CounterItem({ value, suffix, label, icon: Icon, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1400;
    const stepTime = 16;
    const increment = value / (duration / stepTime);

    const timer = setInterval(() => {
      current += increment;

      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="flex items-center gap-6 rounded-xl border border-cyan-400/10 bg-[#04111b] px-6 py-5">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-black">
        <Icon size={24} />
      </div>

      <div>
        <h3 className="font-orbitron text-3xl font-semibold text-white">
          {count}
          {suffix}
        </h3>
        <p className="mt-1 text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export default function TestimonialsCountersSection() {
  const sectionRef = useRef(null);
  const [startCounter, setStartCounter] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounter(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-white/5 bg-[#010b14] py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 text-center">
          <h2 className="font-orbitron text-4xl font-semibold text-white md:text-5xl">
            What people say about our{" "}
            <span className="text-cyan-400">AI services & technology</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-cyan-400/10 bg-[#04111b] p-8"
            >
              <Quote className="text-cyan-400" size={42} />

              <p className="mt-6 leading-8 text-slate-400">{item.text}</p>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-orbitron text-xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="text-slate-400">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {counters.map((counter) => (
            <CounterItem
              key={counter.label}
              value={counter.value}
              suffix={counter.suffix}
              label={counter.label}
              icon={counter.icon}
              start={startCounter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}