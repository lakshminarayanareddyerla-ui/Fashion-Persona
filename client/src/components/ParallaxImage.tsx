import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export function ParallaxImage({ src, alt, className, aspectRatio = "aspect-[3/4]" }: ParallaxImageProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.2]);

  return (
    <div ref={ref} className={cn("overflow-hidden relative group", aspectRatio, className)}>
      <motion.div style={{ y, scale }} className="w-full h-full absolute inset-0">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
    </div>
  );
}
