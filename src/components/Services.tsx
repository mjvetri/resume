import { motion } from "motion/react";
import { ArrowUpRight, Code, Palette, PenTool, TrendingUp, Cpu, Rocket } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "01",
      title: "Web Development",
      description: "Conducting qualitative and quantitative research to understand user needs, behaviors, and pain points. Utilizing methods...",
      icon: <Code className="w-6 h-6" />,
    },
    {
      id: "02",
      title: "UI/UX Design",
      description: "Conducting qualitative and quantitative research to understand user needs, behaviors, and pain points. Utilizing methods...",
      icon: <Palette className="w-6 h-6" />,
    },
    {
      id: "03",
      title: "Application Developer",
      description: "Expertise in building high-performance mobile and desktop applications using Java and Flutter for a seamless cross-platform experience.",
      icon: <Cpu className="w-6 h-6" />,
    },
    {
      id: "04",
      title: "AI Integration",
      description: "Conducting qualitative and quantitative research to understand user needs, behaviors, and pain points. Utilizing methods...",
      icon: <Cpu className="w-6 h-6" />,
    },
    {
      id: "05",
      title: "Startup Strategy",
      description: "Conducting qualitative and quantitative research to understand user needs, behaviors, and pain points. Utilizing methods...",
      icon: <Rocket className="w-6 h-6" />,
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-brand-deep/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">My Quality services</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We put your ideas and thus your wishes in the form of a unique web project that inspires you and your customers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col md:flex-row items-center justify-between p-8 border-b border-slate-800 hover:bg-brand-purple/5 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-8 mb-4 md:mb-0">
                <span className="text-2xl font-bold text-slate-700 group-hover:text-brand-purple transition-colors">
                  {service.id}
                </span>
                <h3 className="text-2xl font-bold group-hover:text-brand-purple transition-colors">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-slate-500 text-sm max-w-md mb-4 md:mb-0 md:mx-8">
                {service.description}
              </p>

              <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center group-hover:bg-brand-purple group-hover:border-brand-purple transition-all duration-300">
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
