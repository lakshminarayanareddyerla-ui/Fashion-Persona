import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const careerHistory = [
  {
    role: "State of Michigan",
    period: "Current",
    title: "Senior IT Professional",
    description: "Leading development initiatives and modernizing state infrastructure.",
    type: "work"
  },
  {
    role: "Infosys",
    period: "Past",
    title: "Software Engineer",
    description: "Worked on large scale enterprise applications for global clients.",
    type: "work"
  },
  {
    role: "Education",
    period: "2019",
    title: "Masters in Information Technology",
    description: "Specialized in Enterprise Architecture and Database Systems.",
    type: "education"
  },
];

export default function Career() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black">
        <div className="max-w-5xl mx-auto">
          <SectionHeader 
            title="Career & Education" 
            subtitle="Professional Journey"
            align="left"
          />

          <div className="relative border-l border-white/10 ml-4 md:ml-12 space-y-12">
            {careerHistory.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 md:pl-16"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white rounded-full border-4 border-black" />
                
                <div className="bg-zinc-900/40 p-8 border border-white/5 hover:border-white/20 transition-all group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {item.type === 'work' ? (
                        <Briefcase className="w-5 h-5 text-gray-500" />
                      ) : (
                        <GraduationCap className="w-5 h-5 text-gray-500" />
                      )}
                      <h3 className="text-2xl font-display text-white">{item.role}</h3>
                    </div>
                    <span className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-2 md:mt-0 px-3 py-1 border border-white/10 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  
                  <h4 className="text-lg text-gray-300 font-medium mb-2">{item.title}</h4>
                  <p className="text-gray-500 leading-relaxed font-body">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interests Section */}
          <div className="mt-32">
            <h3 className="text-3xl font-display text-white mb-12 text-center">Professional Interests</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Fashion', 'Technology', 'Travel', 'Photography'].map((interest, i) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="aspect-square flex items-center justify-center border border-white/10 hover:bg-white hover:text-black transition-all cursor-default"
                >
                  <span className="font-mono uppercase tracking-widest text-sm">{interest}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
