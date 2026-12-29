"use client";

import { useRef, useEffect } from "react";
import { preload } from "react-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ButtonGold } from "@/components/ui/ButtonGold";
import { StatsBar } from "@/components/sections/StatsBar";
import { useBooking } from "@/components/ui/BookingDrawer";
import { HERO_TYPE, HeroOverlay, HeroTitle } from "@/components/ui/PageHero";
import { trackContact } from "@/lib/fbpixel";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * The hero clip is only 5.4s long, so looping it back to back felt frantic.
 * It now plays once, rests on its last frame, dips to green, and starts over.
 * The final ~0.4s of the file is never shown, same as before.
 */
const CLIP_END_S = 5;
const HOLD_MS = 3500;
const FADE_MS = 700;

export function Hero() {
  preload("/assets/hero-poster.webp", { as: "image", fetchPriority: "high" });
  const sectionRef = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const { open: openBooking } = useBooking();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let resting = false;

    const rest = () => {
      if (resting || video.currentTime < CLIP_END_S) return;
      resting = true;
      video.pause();
      // With reduced motion, play once and stay on the last frame.
      if (reduceMotion) return;
      timers.push(
        window.setTimeout(() => {
          video.style.opacity = "0";
          timers.push(
            window.setTimeout(() => {
              video.currentTime = 0;
              void video.play().catch(() => {});
              video.style.opacity = "1";
              resting = false;
            }, FADE_MS),
          );
        }, HOLD_MS),
      );
    };

    // The still frame only covers the wait for the video; after that the loop dips to green between plays.
    const hidePoster = () => posterRef.current?.style.setProperty("display", "none");
    video.addEventListener("playing", hidePoster, { once: true });
    // Start the video after the page has loaded, so it never competes with the first paint.
    const start = () => void video.play().catch(() => {});
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    video.addEventListener("timeupdate", rest);
    video.addEventListener("ended", rest);
    return () => {
      window.removeEventListener("load", start);
      video.removeEventListener("playing", hidePoster);
      video.removeEventListener("timeupdate", rest);
      video.removeEventListener("ended", rest);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70svh] md:h-[100svh] overflow-hidden bg-brand-green"
    >
      {/* Video Background. The clip ends with the truck left of center, behind the
          copy, so on computers the footage sits 24% to the right. The overlay is
          solid over the strip that leaves. */}
      <motion.div
        className="absolute inset-0 lg:left-[24%] w-full h-[120%] z-0"
        style={{ y: videoY }}
      >
        {/* First frame as a plain image: phones paint it at once (it is the Largest Contentful Paint) instead of waiting for the video. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={posterRef}
          src="/assets/hero-poster.webp"
          alt=""
          aria-hidden
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <video
          ref={videoRef}
          preload="none"
          muted
          playsInline
          className="relative w-full h-full object-cover transition-opacity duration-700 ease-out"
          aria-label="Buzz Off plant-based pest control technicians treating a family home in the Inland Empire"
        >
          {/* Phones get a 720p copy (0.8 MB) instead of the 1080p file (3.9 MB). */}
          <source src="/assets/hero-video-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/assets/hero-video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <HeroOverlay variant="video" />

      {/* Content. Padding is tuned so the gap between the logo and the copy
          matches the gap between the buttons and the stats bar (measured at
          about 138px each at 1440x900), instead of the old 250px over 160px. */}
      <motion.div
        className="hero-gutter relative z-10 flex flex-col justify-center h-full max-w-[1920px] mx-auto pt-[110px] pb-[96px] md:pt-[clamp(120px,18.5svh,200px)] md:pb-[clamp(100px,11.5svh,140px)]"
        style={{ y: textY }}
      >
        <HeroTitle
          variant="home"
          lines={[
            <>Ingredients matter</>,
            <span key="accent" className={HERO_TYPE.accent}>
              outside, too.
            </span>,
          ]}
          delay={0.2}
        />

        {/* Hero tagline in the brand display face, upright. */}
        <motion.p
          className={HERO_TYPE.tagline}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
        >
          Yes, it&rsquo;s natural. Yes, it works.
        </motion.p>

        <motion.p
          className="font-body font-bold text-[1.05rem] lg:text-[1.2rem] leading-relaxed text-white [text-shadow:-1px_1px_0_var(--color-brand-deep)] [text-wrap:balance] md:whitespace-nowrap mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
        >
          100% plant-based pest control. Safe for kids, pets, and the people you love.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
        >
          <ButtonGold onClick={openBooking} className="w-full sm:w-auto justify-center">
            Book Your First Service
          </ButtonGold>
          <a
            href="tel:9098988955"
            onClick={() => trackContact()}
            className="inline-flex items-center justify-center font-body text-[13px] font-bold tracking-[0.12em] uppercase text-white border-2 border-white/40 bg-white/[0.08] backdrop-blur-md hover:bg-white/[0.16] hover:border-white/70 px-10 py-4 rounded-full transition-all duration-300"
          >
            Call the Team 909.898.8955
          </a>
        </motion.div>
      </motion.div>

      {/* Frosted stats bar overlaying bottom of hero video */}
      <StatsBar />
    </section>
  );
}
