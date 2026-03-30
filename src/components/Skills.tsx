import { motion } from "motion/react";
import { Figma, Layers, Chrome, Database, Code2, Cpu } from "lucide-react";

export default function Skills() {
  const skills = [
    { name: "Figma", level: 92, icon: <Figma className="w-8 h-8 text-pink-500" /> },
    { name: "React", level: 98, icon: <Code2 className="w-8 h-8 text-blue-400" /> },
    { name: "AI APIs", level: 95, icon: <Cpu className="w-8 h-8 text-brand-purple" /> },
    { name: "Node.js", level: 88, icon: <Database className="w-8 h-8 text-green-500" /> },
    { name: "Tailwind", level: 99, icon: <Chrome className="w-8 h-8 text-cyan-400" /> },
    { name: "TypeScript", level: 96, icon: <Code2 className="w-8 h-8 text-blue-600" /> },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">My Skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We put your ideas and thus your wishes in the form of a unique web project that inspires you and your customers.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col items-center justify-center hover:border-brand-purple transition-all duration-300 group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <div className="text-2xl font-bold mb-1">{skill.level}%</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-medium">
                {skill.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
