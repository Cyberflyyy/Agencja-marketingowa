"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

const Work = () => {
  const [hovered1, setHovered1] = useState(false);
  const [hovered2, setHovered2] = useState(false);
  const [hovered3, setHovered3] = useState(false);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const videoRef3 = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef1.current) videoRef1.current.load();
    if (videoRef2.current) videoRef2.current.load();
    if (videoRef3.current) videoRef3.current.load();
  }, []);

  useEffect(() => {
    if (videoRef1.current) {
      if (hovered1) {
        videoRef1.current.currentTime = 0;
        videoRef1.current.play().catch((err) => {
          console.error("Video play failed:", err);
        });
      } else {
        videoRef1.current.pause();
      }
    }
  }, [hovered1]);

  useEffect(() => {
    if (videoRef2.current) {
      if (hovered2) {
        videoRef2.current.currentTime = 0;
        videoRef2.current.play().catch((err) => {
          console.error("Video play failed:", err);
        });
      } else {
        videoRef2.current.pause();
      }
    }
  }, [hovered2]);

  useEffect(() => {
    if (videoRef3.current) {
      if (hovered3) {
        videoRef3.current.currentTime = 0;
        videoRef3.current.play().catch((err) => {
          console.error("Video play failed:", err);
        });
      } else {
        videoRef3.current.pause();
      }
    }
  }, [hovered3]);

  return (
    <section
      id="jak-dzialamy"
      className="py-20 px-4 md:px-8 bg-black text-white"
    >
      <div className="container mx-auto">
        <h2 className="text-6xl font-bold tracking-tighter mb-12 font-manrope">
          JAK DZIAŁAMY
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="group">
            <div
              className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-lg mb-4"
              onMouseEnter={() => setHovered1(true)}
              onMouseLeave={() => setHovered1(false)}
            >
              <Image
                src="/image.jpg"
                alt="Live photo"
                fill
                className={`object-cover absolute inset-0 transition-opacity duration-300 ${
                  hovered1 ? "opacity-0" : "opacity-100"
                }`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              <video
                ref={videoRef1}
                src="/video.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  hovered1 ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Analiza i strategia</h3>
            <p className="text-neutral-400">
              Poznajemy Twoją firmę, analizujemy rynek i konkurencję, ustalamy
              cele i strategię działania
            </p>
          </div>

          {/* Step 2 */}
          <div className="group">
            <div
              className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-lg mb-4"
              onMouseEnter={() => setHovered2(true)}
              onMouseLeave={() => setHovered2(false)}
            >
              <Image
                src="/image.jpg"
                alt="Live photo"
                fill
                className={`object-cover absolute inset-0 transition-opacity duration-300 ${
                  hovered2 ? "opacity-0" : "opacity-100"
                }`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              <video
                ref={videoRef2}
                src="/video.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  hovered2 ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Realizacja i wdrożenie</h3>
            <p className="text-neutral-400">
              Tworzymy materiały, uruchamiamy kampanie i wdrażamy zaplanowane
              działania marketingowe
            </p>
          </div>

          {/* Step 3 */}
          <div className="group">
            <div
              className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-lg mb-4"
              onMouseEnter={() => setHovered3(true)}
              onMouseLeave={() => setHovered3(false)}
            >
              <Image
                src="/image.jpg"
                alt="Live photo"
                fill
                className={`object-cover absolute inset-0 transition-opacity duration-300 ${
                  hovered3 ? "opacity-0" : "opacity-100"
                }`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              <video
                ref={videoRef3}
                src="/video.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  hovered3 ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Monitoring i optymalizacja
            </h3>
            <p className="text-neutral-400">
              Śledzimy wyniki, analizujemy efektywność i optymalizujemy
              działania dla lepszych rezultatów
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
