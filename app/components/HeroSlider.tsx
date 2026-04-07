'use client';

import React, { useCallback, useEffect, useState, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
    Fade()
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);

    // If the selected slide is the video slide (index 3), play it and pause autoplay
    if (index === 3 && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => {
        setIsPlayingVideo(true);
        const autoplay = emblaApi.plugins().autoplay;
        if (autoplay) autoplay.stop();
      }).catch(e => console.log("Video play was interrupted", e));
    } else if (videoRef.current) {
      videoRef.current.pause();
      setIsPlayingVideo(false);
      const autoplay = emblaApi.plugins().autoplay;
      if (autoplay) autoplay.play();
    }
  }, [emblaApi, setSelectedIndex]);

  // Handle video end to resume carousel
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement || !emblaApi) return;

    // Ensure loop is false so 'ended' event fires
    videoElement.loop = false;

    const handleVideoEnd = () => {
      setIsPlayingVideo(false);
      emblaApi.scrollNext();
      const autoplay = emblaApi.plugins().autoplay;
      if (autoplay) autoplay.play();
    };

    videoElement.addEventListener('ended', handleVideoEnd);
    return () => videoElement.removeEventListener('ended', handleVideoEnd);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  const slides = [
    {
      type: "image",
      title: "Temperature",
      subtitle: "0.2℃",
      desc: "我遇到过很多人。有人让我发烧，我以为那是爱情，结果烧坏了所有。有人让我觉得温暖，但仅仅是温暖而已。只有你，让我的体温上升0.2℃。",
      author: "——《巴黎野玫瑰》",
      img: "/hero-images/img_v2_a9cfb217-e5a5-4bf9-b4f6-a948478cb16g_MIDDLE_WEBP.webp",
      theme: "light"
    },
    {
      type: "image",
      title: "Curiosity",
      subtitle: "BEGINNING",
      desc: "初恋就是一点点笨拙外加许许多多好奇。",
      author: "——萧伯纳",
      img: "/hero-images/img_v2_5cf3e868-d597-490e-88ac-3bf2235e9e6g_MIDDLE_WEBP.webp",
      theme: "dark"
    },
    {
      type: "image",
      title: "Instinct",
      subtitle: "HEART",
      desc: "当你为爱情而钓鱼时，要用你的心当作饵，而不是用你的脑筋。",
      author: "——马克·吐温",
      img: "/hero-images/img_v2_d6f86f60-18de-4218-bd25-7009e4dd5b7g_MIDDLE_WEBP.webp",
      theme: "light"
    },
    {
      type: "video",
      title: "Resonance",
      subtitle: "MOMENT",
      desc: "光影交错间，我们捕捉到了爱最初的模样。那不是轰轰烈烈，而是静默中的心意相通。",
      author: "——0.2℃ Library",
      videoSrc: "/videos/hero-video.mov",
      theme: "dark"
    }
  ];

  return (
    <div className="relative w-full h-[95vh] min-h-[700px] bg-stone-100 overflow-hidden group" ref={emblaRef}>
      <div className="flex h-full touch-pan-y">
        {slides.map((slide, index) => (
          <div className="flex-[0_0_100%] min-w-0 relative h-full" key={index}>
            <div className="absolute inset-0 w-full h-full">
              {slide.type === "image" ? (
                <Image
                  src={slide.img!}
                  alt={slide.title}
                  fill
                  className="object-cover object-center scale-105"
                  priority={index === 0}
                  quality={90}
                />
              ) : (
                <video
                  ref={videoRef}
                  src={slide.videoSrc}
                  className="w-full h-full object-cover scale-105"
                  controls={false} // Hidden controls for better aesthetic, played programmatically
                  playsInline
                  loop
                />
              )}
              {slide.type === "image" && (
                <div className={`absolute inset-0 ${slide.theme === 'dark' ? 'bg-gradient-to-r from-stone-900/90 via-stone-900/70 to-transparent' : 'bg-gradient-to-r from-stone-50/95 via-stone-50/80 to-transparent'}`}></div>
              )}

              <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\\"0 0 200 200\\" xmlns=\\"http://www.w3.org/2000/svg\\"%3E%3Cfilter id=\\"noiseFilter\\"%3E%3CfeTurbulence type=\\"fractalNoise\\" baseFrequency=\\"0.65\\" numOctaves=\\"3\\" stitchTiles=\\"stitch\\"/>%3C/filter%3E%3Crect width=\\"100%25\\" height=\\"100%25\\" filter=\\"url(%23noiseFilter)\\"/%3E%3C/svg%3E")' }}></div>
            </div>

            <div className="absolute inset-0 flex items-center pointer-events-none">
              <div className="max-w-screen-2xl w-full mx-auto px-6 md:px-12 md:pl-24 pointer-events-auto">
                <div className="max-w-2xl relative z-10">
                  <AnimatePresence mode="wait">
                    {selectedIndex === index && (
                      <motion.div
                        key={`content-${index}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="overflow-hidden mb-4">
                          {slide.type !== 'video' && (
                            <motion.p
                              initial={{ y: "100%" }}
                              animate={{ y: 0 }}
                              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className={`font-mono text-xs tracking-[0.3em] uppercase ${slide.theme === 'dark' ? 'text-rose-400' : 'text-rose-700'}`}
                            >
                              {slide.subtitle}
                            </motion.p>
                          )}
                        </div>

                        {slide.type !== 'video' && (
                          <>
                            <h1 className={`text-6xl md:text-8xl lg:text-[8rem] font-serif tracking-tighter leading-[0.85] mb-8 -ml-1 ${slide.theme === 'dark' ? 'text-white' : 'text-stone-900'}`}>
                              {slide.title}
                            </h1>

                            <div className={`w-12 h-[2px] mb-8 ${slide.theme === 'dark' ? 'bg-rose-500' : 'bg-rose-700'}`}></div>

                            <p className={`text-lg md:text-xl font-serif italic leading-relaxed mb-4 max-w-lg ${slide.theme === 'dark' ? 'text-stone-300' : 'text-stone-700'}`}>
                              "{slide.desc}"
                            </p>
                            <p className={`text-sm tracking-widest font-medium mb-12 uppercase ${slide.theme === 'dark' ? 'text-stone-400' : 'text-stone-500'}`}>
                              {slide.author}
                            </p>

                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.8, duration: 1 }}
                              className="flex items-center gap-6"
                            >
                              <Link
                                href="/books"
                                className={`group inline-flex items-center gap-4 text-sm font-medium tracking-widest uppercase transition-all ${slide.theme === 'dark' ? 'text-white hover:text-rose-400' : 'text-stone-900 hover:text-rose-700'}`}
                              >
                                <span>Explore Archive</span>
                                <span className="w-12 h-[1px] bg-current group-hover:w-20 transition-all duration-500 ease-out"></span>
                              </Link>
                            </motion.div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-12 left-6 md:left-24 flex items-center gap-6 z-30 pointer-events-auto">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className="relative w-12 h-12 flex items-center justify-center group focus:outline-none"
            >
              <span className={`block h-[1px] transition-all duration-500 ease-out ${
                index === selectedIndex
                  ? 'w-full bg-rose-600'
                  : 'w-4 bg-stone-400 group-hover:w-8 group-hover:bg-stone-600'
              }`}></span>
              <span className="sr-only">Go to slide {index + 1}</span>
            </button>
          ))}
        </div>
        <div className="text-xs font-mono tracking-widest text-stone-500">
          0{selectedIndex + 1} / 0{slides.length}
        </div>
      </div>

      <div className="absolute bottom-12 right-6 md:right-12 hidden md:flex flex-col items-center gap-4 z-30 pointer-events-auto">
        <span className="text-[10px] font-mono tracking-widest uppercase text-stone-500 [writing-mode:vertical-lr]">Scroll</span>
        <div className="w-[1px] h-12 bg-stone-300 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-stone-600"
            animate={{ top: ['-50%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  );
}