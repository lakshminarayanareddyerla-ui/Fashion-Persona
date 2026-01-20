import { PageTransition } from "@/components/PageTransition";
import { ParallaxImage } from "@/components/ParallaxImage";
import { VideoBackground } from "@/components/VideoBackground";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useProfile } from "@/hooks/use-profile";

export default function Home() {
  const { data: profile } = useProfile();

  return (
    <PageTransition>
      {/* Video Background */}
      <VideoBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 z-10 pt-20 lg:pt-0">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="font-mono text-sm tracking-[0.3em] uppercase text-gray-400 mb-6"
            >
              Portfolio 2024
            </motion.p>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="font-display text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.9] text-white mb-8"
            >
              {profile?.name?.split(' ')[0] || "Lakshmi"} <br/>
              <span className="text-gray-500 italic">{profile?.name?.split(' ')[1] || "Narayana"}</span> <br/>
              {profile?.name?.split(' ')[2] || "Reddy"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-gray-400 max-w-md mb-10 leading-relaxed"
            >
              {profile?.title || "Fashion enthusiast, professional, and dreamer. Crafting a life of style and substance in the USA."}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-wrap gap-6"
            >
              <Link 
                href="/gallery" 
                className="bg-white text-black px-8 py-4 font-mono text-sm uppercase tracking-widest transition-opacity hover:opacity-90 flex items-center gap-2"
                data-testid="link-gallery"
              >
                View Collection <ArrowRight size={16} />
              </Link>
              <Link 
                href="/about"
                className="border border-white/20 text-white px-8 py-4 font-mono text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
                data-testid="link-about"
              >
                Bio Data
              </Link>
            </motion.div>
          </div>

          {/* Hero Image - Updated to use your actual photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10">
              <ParallaxImage 
                src="/images/hero-blue-suit.jpg" 
                alt="Portrait"
                aspectRatio="aspect-[3/4]"
                className="w-full"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-full h-full border border-white/10 z-0 hidden md:block" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-zinc-900 z-20 hidden md:flex items-center justify-center border border-white/10">
              <span className="font-display text-4xl text-white">29</span>
            </div>
          </motion.div>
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
