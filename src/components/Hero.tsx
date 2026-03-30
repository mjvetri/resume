import { motion } from "motion/react";
import { Linkedin } from "lucide-react";
import myImage from "./public/me.jpeg";
 


export default function Hero() {
  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/vetrivel-manigandan-0890a52a0/" },
  ];

  const stats = [
    { label: "Year of Experience", value: "1+" },
    { label: "Projects Completed", value: "10+" },
    { label: "Happy Clients", value: "10+" },
    { label: "Success Rate", value: "100%" },
  ];

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/10 blur-[120px] -z-10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/10 blur-[100px] -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-purple font-semibold tracking-widest uppercase text-sm mb-4 block">
            AI Web Developer
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            I am <span className="gradient-text">Vetrivel</span> <br />
            Manigandan
          </h1>
          <p className="text-slate-400 text-lg mb-10 max-w-lg leading-relaxed">
            I break down complex user experience problems to create integrity
            focussed solutions that connect billions of people. Helping startup
            founders develop their product from idea into real world product.
          </p>

          <div className="flex flex-wrap items-center gap-6 mb-12">
            <div className="flex items-center gap-4">
              {socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-brand-purple hover:border-brand-purple transition-all duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold font-display mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-slate-800 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <img
              src={myImage}
              alt="Vetrivel Manigandan"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 glass-card p-6 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium">Available for new projects</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
