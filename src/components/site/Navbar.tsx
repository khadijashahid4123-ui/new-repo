import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#home" className="flex items-center gap-2 text-black">
          <Shield className="h-6 w-6" />
          <span className="font-display text-lg tracking-wide">Engaging Security</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-black/80 transition-colors hover:text-black relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#contact" className="rounded-full border border-black/40 px-4 py-2 text-xs text-black transition hover:bg-black hover:text-white">
            Request Security Quote
          </a>
          <a href="tel:+1234567890" className="rounded-full bg-black px-4 py-2 text-xs text-white transition hover:bg-black/90">
            (123) 456-7890
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="text-black md:hidden" aria-label="Menu">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-black" />
            <span className="block h-0.5 w-6 bg-black" />
            <span className="block h-0.5 w-6 bg-black" />
          </div>
        </button>
      </div>
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mx-6 rounded-2xl bg-white/95 p-6 shadow-lg backdrop-blur md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-black">
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
