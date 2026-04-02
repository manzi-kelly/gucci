import { Menu, Search } from "lucide-react";
import { navItems } from "../data/siteData";
import NavDropdown from "./NavDropdown";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#010b14]/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-400">
            <div className="h-6 w-6 rounded-full border border-cyan-400" />
          </div>
          <span className="font-orbitron text-3xl font-semibold tracking-wide text-white">Artifice</span>
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) =>
            item.dropdown ? (
              <NavDropdown key={item.label} item={item} />
            ) : (
              <a
                key={item.label}
                href={item.href}
                className={`font-orbitron text-[15px] font-medium transition ${
                  item.active ? "text-artifice-active" : "text-white hover:text-cyan-400"
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-5 text-white">
          <button className="transition hover:text-cyan-400">
            <Search size={22} />
          </button>
          <div className="h-8 w-px bg-white/10" />
          <button className="transition hover:text-cyan-400">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}