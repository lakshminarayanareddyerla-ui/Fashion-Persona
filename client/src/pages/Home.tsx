import { PageTransition } from "@/components/PageTransition";
import { ParallaxImage } from "@/components/ParallaxImage";
import { VideoBackground } from "@/components/VideoBackground";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Briefcase, GraduationCap, MapPin, Heart } from "lucide-react";
import { useProfile } from "@/hooks/use-profile";

export default function Home() {
  const { data: profile } = useProfile();

  return (
    <PageTransition>
      {/* Video Background */}
      <VideoBackground />
      
      {/* Hero Section - Full Screen Video Focus */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="max-w-4xl mx-auto w-full text-center z-10">
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-mono text-sm tracking-[0.3em] uppercase text-gray-300 mb-8"
          >
            Portfolio 2024
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="font-display text-6xl sm:text-7xl md:text-9xl font-bold leading-[0.85] text-white mb-6"
          >
            {profile?.name?.split(' ')[0] || "Lakshmi"} <br/>
            <span className="text-gray-400 italic">{profile?.name?.split(' ')[1] || "Narayana"}</span> <br/>
            {profile?.name?.split(' ')[2] || "Reddy"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xl text-gray-300 max-w-xl mx-auto mb-12 leading-relaxed"
          >
            {profile?.title || "Fashion Enthusiast & Tech Professional"}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link 
              href="/gallery" 
              className="bg-white text-black px-10 py-4 font-mono text-sm uppercase tracking-widest transition-all hover:bg-gray-100 flex items-center gap-2"
              data-testid="link-gallery"
            >
              View Collection <ArrowRight size={16} />
            </Link>
            <Link 
              href="/about"
              className="border border-white/30 text-white px-10 py-4 font-mono text-sm uppercase tracking-widest transition-all hover:bg-white/10"
              data-testid="link-about"
            >
              Bio Data
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
          </motion.div>
        </div>
      </section>

      {/* Portrait Showcase Section */}
      <section className="relative py-24 md:py-32 bg-black px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Blue Suit Photo */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative z-10">
                <ParallaxImage 
                  src="/images/hero-blue-suit.jpg" 
                  alt="Portrait in Blue Suit"
                  aspectRatio="aspect-[3/4]"
                  className="w-full max-w-lg mx-auto"
                  priority
                />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -top-6 -right-6 w-full h-full border border-white/10 z-0 hidden md:block max-w-lg mx-auto" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-zinc-900 z-20 hidden md:flex items-center justify-center border border-white/10">
                <span className="font-display text-3xl text-white">29</span>
              </div>
            </motion.div>

            {/* Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">About Me</p>
                <h2 className="font-display text-4xl md:text-5xl text-white mb-6">A Life of Style & Substance</h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {profile?.bio || "Bridging the gap between technology and high fashion. Based in the USA, with roots in India."}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="bg-zinc-900/50 border border-white/5 p-6" data-testid="stat-location">
                  <MapPin className="text-white/70 mb-3" size={24} />
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-white font-display text-lg">{profile?.location || "Phoenix, AZ"}</p>
                </div>
                <div className="bg-zinc-900/50 border border-white/5 p-6" data-testid="stat-career">
                  <Briefcase className="text-white/70 mb-3" size={24} />
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">Career</p>
                  <p className="text-white font-display text-lg">Tech Professional</p>
                </div>
                <div className="bg-zinc-900/50 border border-white/5 p-6" data-testid="stat-education">
                  <GraduationCap className="text-white/70 mb-3" size={24} />
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">Education</p>
                  <p className="text-white font-display text-lg">PhD in AI</p>
                </div>
                <div className="bg-zinc-900/50 border border-white/5 p-6" data-testid="stat-passion">
                  <Heart className="text-white/70 mb-3" size={24} />
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">Passion</p>
                  <p className="text-white font-display text-lg">Fashion & Fitness</p>
                </div>
              </div>

              <Link 
                href="/career"
                className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-white border-b border-white/30 pb-1 transition-opacity hover:opacity-70 mt-4"
                data-testid="link-career"
              >
                View Full Career <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro / Statement */}
      <section className="py-24 md:py-32 bg-zinc-950 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl leading-tight text-white mb-8"
          >
            "Style is a way to say who you are without having to speak. I believe in elegance that is bold, and simplicity that speaks volumes."
          </motion.h2>
          <div className="h-20 w-[1px] bg-white/20 mx-auto" />
        </div>
      </section>

      {/* Featured Gallery Preview */}
      <section className="py-24 bg-black px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">Featured</p>
            <h2 className="font-display text-4xl md:text-5xl text-white">The Collection</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { src: "/images/high_res/me_1.jpg", label: "Fashion" },
              { src: "/images/high_res/me_4.jpg", label: "Lifestyle" },
              { src: "/images/high_res/me_6.jpg", label: "Portrait" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden"
              >
                <ParallaxImage 
                  src={item.src} 
                  alt={item.label}
                  aspectRatio="aspect-[3/4]"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <span className="font-mono text-xs tracking-widest uppercase text-white">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/gallery"
              className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-white border-b border-white/30 pb-1 transition-opacity hover:opacity-70"
              data-testid="link-view-all"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
