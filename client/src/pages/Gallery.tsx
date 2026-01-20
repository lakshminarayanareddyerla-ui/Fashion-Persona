import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { ParallaxImage } from "@/components/ParallaxImage";
import { useGallery } from "@/hooks/use-profile";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Fallback images if API fails or is empty (using uploaded images)
const staticImages = [
  { id: 1, url: "/images/portrait_7.jpg", category: "fashion", caption: "Urban Leather" },
  { id: 2, url: "/images/portrait_1.jpg", category: "portrait", caption: "Winter Coat" },
  { id: 3, url: "/images/portrait_3.jpg", category: "lifestyle", caption: "Casual Day" },
  { id: 4, url: "/images/fashion_1.jpg", category: "fashion", caption: "Street Style" },
  { id: 5, url: "/images/fashion_4.jpg", category: "lifestyle", caption: "Vibes" },
  { id: 6, url: "/images/fashion_2.jpg", category: "fashion", caption: "Confidence" },
];

const categories = ["all", "fashion", "portrait", "lifestyle"];

export default function Gallery() {
  const { data: galleryItems } = useGallery();
  const [activeCategory, setActiveCategory] = useState("all");

  const items = (galleryItems && galleryItems.length > 0) ? galleryItems : staticImages;
  
  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="The Collection" 
            subtitle="Curated Moments" 
            align="center"
          />

          {/* Filter Tabs */}
          <div className="flex justify-center gap-6 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-xs uppercase tracking-[0.2em] font-mono transition-all pb-2 border-b",
                  activeCategory === cat 
                    ? "text-white border-white" 
                    : "text-gray-600 border-transparent hover:text-gray-400"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="break-inside-avoid relative group"
              >
                <ParallaxImage 
                  src={item.imageUrl || (item as any).url} 
                  alt={item.caption || "Gallery Image"} 
                  aspectRatio="aspect-auto"
                />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/90 to-transparent">
                  <p className="text-white font-display text-xl">{item.caption}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
