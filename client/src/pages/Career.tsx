import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useProfile } from "@/hooks/use-profile";

interface CareerItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

interface EducationItem {
  degree: string;
  year: string;
  school: string;
}

export default function Career() {
  const { data: profile, isLoading } = useProfile();
  
  const details = (profile?.details as Record<string, unknown>) || {};
  const careerHistory: CareerItem[] = Array.isArray(details.career) ? details.career : [];
  const educationHistory: EducationItem[] = Array.isArray(details.education) ? details.education : [];

  // Combine career and education for timeline display
  const timelineItems = [
    ...careerHistory.map(item => ({ ...item, type: 'work' as const })),
    ...educationHistory.map(item => ({ 
      company: item.school,
      role: item.degree,
      period: item.year,
      description: '',
      type: 'education' as const 
    })),
  ];

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black">
        <div className="max-w-5xl mx-auto">
          <SectionHeader 
            title="Career & Education" 
            subtitle="Professional Journey"
            align="left"
          />

          {isLoading && (
            <div className="text-center py-20">
              <div className="inline-block w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          )}

          {!isLoading && timelineItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 font-mono text-sm">No career or education information added yet.</p>
            </div>
          )}

          <div className="relative border-l border-white/10 ml-4 md:ml-12 space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-16"
                data-testid={`timeline-item-${index}`}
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
                      <h3 className="text-2xl font-display text-white">{item.company}</h3>
                    </div>
                    <span className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-2 md:mt-0 px-3 py-1 border border-white/10 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  
                  <h4 className="text-lg text-gray-300 font-medium mb-2">{item.role}</h4>
                  {item.description && (
                    <p className="text-gray-500 leading-relaxed font-body">
                      {item.description}
                    </p>
                  )}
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
                  data-testid={`interest-${interest.toLowerCase()}`}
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
