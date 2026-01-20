import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { ParallaxImage } from "@/components/ParallaxImage";
import { useProfile } from "@/hooks/use-profile";
import { FileText, MapPin, Calendar, Heart, GraduationCap, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function About() {
  const { data: profile, isLoading } = useProfile();
  const [showSalary, setShowSalary] = useState(false);

  // Fallback data if loading or no data
  const details = profile?.details || {
    dob: "August 15, 1995",
    zodiac: "Leo",
    family: { father: "Business", mother: "Homemaker", sister: "Software Engineer" },
    education: []
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Bio Data" 
            subtitle="Personal Information" 
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            
            {/* Image Card */}
            <div className="lg:col-span-1 md:row-span-2">
              <ParallaxImage 
                src="/images/portrait_1.jpg" 
                alt="Profile" 
                aspectRatio="aspect-[3/4]"
                className="h-full min-h-[500px]"
              />
            </div>

            {/* Info Cards */}
            <StatCard label="Full Name" value={profile?.name || "Lakshmi Narayana Reddy"} delay={0.1} />
            <StatCard label="Height" value={profile?.height || "5' 11\""} delay={0.2} />
            <StatCard label="Date of Birth" value={details.dob} delay={0.3} />
            <StatCard label="Zodiac Sign" value={details.zodiac} delay={0.4} />
            <StatCard label="Location" value={profile?.location || "Michigan, USA"} delay={0.5} />
            
            {/* Salary Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-zinc-900/50 border border-white/5 p-6 md:p-8 backdrop-blur-sm relative overflow-hidden group hover:border-white/20 transition-colors"
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Financial Status</h3>
              
              <AnimatePresence mode="wait">
                {showSalary ? (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-2xl font-display font-medium text-green-400">
                      {profile?.salary || "$120,000 / Year"}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Verified Employment</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-start gap-4"
                  >
                    <div className="flex gap-2 text-2xl font-display text-white blur-sm select-none">
                      $1XX,000 / Year
                    </div>
                    <button 
                      onClick={() => setShowSalary(true)}
                      className="px-4 py-2 text-xs font-mono uppercase border border-white/20 hover:bg-white hover:text-black transition-colors"
                    >
                      Reveal Details
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

          {/* Family Section */}
          <div className="mt-24">
            <h3 className="text-2xl font-display text-white mb-8 border-l-2 border-white pl-6">Family Background</h3>
            
            {/* Family Photo Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* Family Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative h-80 overflow-hidden group"
              >
                <img 
                  src="/images/family-photo.jpg" 
                  alt="Family" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">Family</span>
                  <span className="text-2xl font-display text-white">The Reddy Family</span>
                </div>
              </motion.div>

              {/* Sister Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative h-80 overflow-hidden group"
              >
                <img 
                  src="/images/sister-photo.jpg" 
                  alt="With Sister" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">Siblings</span>
                  <span className="text-2xl font-display text-white">With Sister</span>
                </div>
              </motion.div>
            </div>

            {/* Family Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-zinc-900/30 border border-white/5 backdrop-blur-sm">
                <span className="block text-xs font-mono text-gray-500 mb-2 uppercase">Father</span>
                <span className="text-lg text-white">{details.family.father}</span>
              </div>
              <div className="p-6 bg-zinc-900/30 border border-white/5 backdrop-blur-sm">
                <span className="block text-xs font-mono text-gray-500 mb-2 uppercase">Mother</span>
                <span className="text-lg text-white">{details.family.mother}</span>
              </div>
              <div className="p-6 bg-zinc-900/30 border border-white/5 backdrop-blur-sm">
                <span className="block text-xs font-mono text-gray-500 mb-2 uppercase">Sister</span>
                <span className="text-lg text-white">{details.family.sister}</span>
              </div>
            </div>
          </div>

          {/* Download Action */}
          <div className="mt-24 flex justify-center">
            <a 
              href="/LakshmiNarayanaReddy_BioData_1768926637765.pdf" 
              download
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-mono uppercase tracking-widest text-sm hover:bg-gray-200 transition-all"
            >
              <FileText size={18} />
              <span>Download Full Bio Data</span>
              <div className="absolute inset-0 border border-white translate-x-1 translate-y-1 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
