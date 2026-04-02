// ================================
import { ChevronDown } from "lucide-react";

export default function NavDropdown({ item }) {
  return (
    <div className="group relative">
      <a
        href={item.href}
        className="flex items-center gap-1 font-orbitron text-[15px] font-medium text-white transition hover:text-cyan-400"
      >
        {item.label}
        <ChevronDown size={16} />
      </a>

      <div className="invisible absolute left-0 top-full z-30 mt-4 min-w-[220px] rounded-2xl border border-cyan-400/20 bg-[#02141d]/95 p-3 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover:visible group-hover:opacity-100">
        {item.dropdown?.map((sub) => (
          <a
            key={sub.label}
            href={sub.href}
            className="block rounded-xl px-4 py-3 font-orbitron text-sm text-slate-200 transition hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            {sub.label}
          </a>
        ))}
      </div>
    </div>
  );
}