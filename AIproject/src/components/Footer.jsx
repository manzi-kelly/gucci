// ================================
import React from "react";
import { Facebook, Instagram, Youtube } from "lucide-react";

const socials = [
  { key: "facebook", node: <Facebook size={18} /> },
  { key: "x", node: <span className="text-lg font-bold">X</span> },
  { key: "instagram", node: <Instagram size={18} /> },
  { key: "youtube", node: <Youtube size={18} /> },
];

export default function Footer() {
  return (
    <footer className="bg-[#010b14] pt-16 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex flex-wrap items-center gap-8 lg:gap-10">
            {["Home", "Services", "Projects", "Contact"].map((item) => (
              <a key={item} href="#" className="font-orbitron text-xl transition hover:text-cyan-400">
                {item}
              </a>
            ))}
          </div>

          <a href="#home" className="flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-400">
              <div className="h-6 w-6 rounded-full border border-cyan-400" />
            </div>
            <span className="font-orbitron text-3xl font-semibold tracking-wide text-white">Artifice</span>
          </a>

          <div className="flex flex-wrap items-center justify-start gap-8 lg:justify-end lg:gap-10">
            <a href="#" className="font-orbitron text-xl transition hover:text-cyan-400">
              Privacy & Policy
            </a>
            <a href="#" className="font-orbitron text-xl transition hover:text-cyan-400">
              Terms Condition
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg text-slate-500">
            AI & Robotics WordPress Theme Powered by <span className="font-semibold text-white">Gutenverse Blocks Addons.</span>
          </p>
          <div className="flex items-center gap-4">
            {socials.map((item) => (
              <a
                key={item.key}
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400 text-cyan-400 transition hover:bg-cyan-400 hover:text-[#02111b]"
              >
                {item.node}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
