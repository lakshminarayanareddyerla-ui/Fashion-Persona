import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export function ParallaxImage({ src, alt, className, aspectRatio = "aspect-[3/4]" }: ParallaxImageProps) {
  return (
    <div className={cn("overflow-hidden relative group", aspectRatio, className)}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
