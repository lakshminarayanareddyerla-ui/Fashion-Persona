import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { ParallaxImage } from "@/components/ParallaxImage";
import { useGallery } from "@/hooks/use-profile";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import type { GalleryItem } from "@shared/schema";

const categories = ["all", "fashion", "portrait", "lifestyle"];

export default function Gallery() {
  const { data: galleryItems, isLoading } = useGallery();
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const items: GalleryItem[] = galleryItems || [];
  
  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter((item: GalleryItem) => item.category === activeCategory);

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
                data-testid={`filter-${cat}`}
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

          {isLoading && (
            <div className="text-center py-20">
              <div className="inline-block w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          )}

          {!isLoading && filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 font-mono text-sm">No images in this category yet.</p>
            </div>
          )}

          {/* Masonry-style Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredItems.map((item: GalleryItem, index: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="break-inside-avoid relative group cursor-pointer"
                onClick={() => setSelectedImage(item.imageUrl)}
                data-testid={`gallery-item-${item.id}`}
              >
                <ParallaxImage 
                  src={item.imageUrl} 
                  alt={item.caption || "Gallery Image"} 
                  aspectRatio="aspect-[4/5]"
                  priority={index < 3}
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

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 z-50 text-white/70 hover:text-white"
              data-testid="button-close-lightbox"
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Full size" 
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
