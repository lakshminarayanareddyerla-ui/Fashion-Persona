import { useState, useRef, useEffect } from "react";

import video1 from "@assets/VID_20260120_112540_233_1768937417105.mp4";
import video2 from "@assets/VID_20260120_112602_947_1768937417107.mp4";
import video3 from "@assets/VID_20260120_112615_063_1768937417107.mp4";
import video4 from "@assets/VID_20260120_112702_110_1768937417106.mp4";

const videos = [video1, video2, video3, video4];

export function VideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
    };

    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      video.play().catch(() => {});
    }
  }, [currentIndex]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
      <div className="absolute inset-0 bg-black/70 z-10" />
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-top"
        autoPlay
        muted
        playsInline
        data-testid="video-background"
      >
        <source src={videos[currentIndex]} type="video/mp4" />
      </video>
    </div>
  );
}
