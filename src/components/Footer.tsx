import { Cpu, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 bg-brand-deep border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xl font-bold font-display tracking-tight">
              Vetrivel<span className="text-brand-purple">.</span>
            </span>
          </div>
          <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
            Helping startup founders develop their product from idea into real world product. Let's build something amazing together.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/917200018500" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Let's Talk
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-slate-400">
              <Mail className="w-5 h-5 text-brand-purple" />
              <span>kjvetrivel2005@gmail.com</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <Phone className="w-5 h-5 text-brand-purple" />
              <span>7200018500</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © 2026 Vetrivel Manigandan. All rights reserved.
        </p>
        <p className="text-sm text-slate-500">
          Designed by <span className="text-brand-purple">Florix</span>
        </p>
      </div>
    </footer>
  );
}
