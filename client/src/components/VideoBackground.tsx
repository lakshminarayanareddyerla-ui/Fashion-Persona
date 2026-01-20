import { useRef, useEffect } from "react";

import video1 from "@assets/VID_20260120_112540_233_1768937417105.mp4";
import video2 from "@assets/VID_20260120_112602_947_1768937417107.mp4";
import video3 from "@assets/VID_20260120_112615_063_1768937417107.mp4";
import video4 from "@assets/VID_20260120_112702_110_1768937417106.mp4";

const videos = [video1, video2, video3, video4];

export function VideoBackground() {
  const videoRefs = [
    useRef<HTMLVideoElement>(null),
    useRef<HTMLVideoElement>(null),
    useRef<HTMLVideoElement>(null),
  ];

  useEffect(() => {
    videoRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.play().catch(() => {});
      }
    });
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60 z-10" />
      
      {/* 3-column video grid */}
      <div className="absolute inset-0 grid grid-cols-3 gap-0">
        {/* Left Video */}
        <div className="relative overflow-hidden">
          <video
            ref={videoRefs[0]}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            data-testid="video-left"
          >
            <source src={videos[0]} type="video/mp4" />
          </video>
        </div>

        {/* Center Video */}
        <div className="relative overflow-hidden">
          <video
            ref={videoRefs[1]}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            data-testid="video-center"
          >
            <source src={videos[1]} type="video/mp4" />
          </video>
        </div>

        {/* Right Video */}
        <div className="relative overflow-hidden">
          <video
            ref={videoRefs[2]}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            data-testid="video-right"
          >
            <source src={videos[2]} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
}
