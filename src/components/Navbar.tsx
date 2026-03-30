import { motion } from "motion/react";
import { Cpu } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-brand-deep/80 backdrop-blur-lg border-b border-slate-800/50"
    >
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold font-display tracking-tight">
          Vetrivel<span className="text-brand-purple">.</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a key={item.name} href={item.href} className="nav-link">
            {item.name}
          </a>
        ))}
      </div>

      <a 
        href="https://wa.me/917200018500" 
        target="_blank" 
        rel="noopener noreferrer"
        className="btn-primary text-sm px-5 py-2 inline-block"
      >
        Hire me!
      </a>
    </motion.nav>
  );
}
