"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const PRELOADER_IMAGES = [
  "/images/wedding-naja-1.webp",
  "/images/wedding-dana-1.webp",
  "/images/wedding-emilie-1.webp",
  "/images/home-1.webp",
];

export default function Preloader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // Phase 1: Logo fade in
      tl.fromTo(
        logoRef.current,
        { opacity: 0, yPercent: 30 },
        { opacity: 1, yPercent: 0, duration: 0.8, ease: "power3.out" }
      );

      // Phase 2: Counter animation 0 -> 100
      tl.to(
        { val: 0 },
        {
          val: 100,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: function () {
            setCounter(Math.round(this.targets()[0].val));
          },
        },
        0.3
      );

      // Phase 3: Image clip reveals (staggered)
      tl.to(
        imagesRef.current,
        {
          clipPath: "inset(0%)",
          opacity: 1,
          duration: 1.2,
          stagger: 0.25,
          ease: "expo.inOut",
        },
        0.6
      );

      // Phase 4: Hold for a moment
      tl.to({}, { duration: 0.4 });

      // Phase 5: Logo and counter exit
      tl.to(
        logoRef.current,
        {
          yPercent: -100,
          opacity: 0,
          duration: 0.6,
          ease: "power3.inOut",
        },
        "-=0.2"
      );

      tl.to(
        counterRef.current,
        {
          yPercent: -100,
          opacity: 0,
          duration: 0.4,
          ease: "power3.inOut",
        },
        "<"
      );

      // Phase 6: Images scale up slightly and fade
      tl.to(
        imagesRef.current,
        {
          scale: 1.1,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.inOut",
        },
        "<0.1"
      );

      // Phase 7: Overlay wipe up to reveal site
      tl.to(
        overlayRef.current,
        {
          scaleY: 1,
          duration: 0.8,
          ease: "expo.inOut",
        },
        "-=0.3"
      );

      // Phase 8: Fade out entire preloader
      tl.to(preloaderRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }, preloaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="preloader">
      {/* Background images */}
      <div className="preloader-images">
        {PRELOADER_IMAGES.map((src, i) => (
          <img
            key={i}
            ref={(el) => {
              imagesRef.current[i] = el;
            }}
            src={src}
            alt=""
            className="preloader-image"
            draggable={false}
          />
        ))}
      </div>

      {/* Logo */}
      <div ref={logoRef} className="preloader-logo">
        oneph.co
      </div>

      {/* Counter */}
      <div className="preloader-counter">
        <span ref={counterRef}>{counter}%</span>
      </div>

      {/* Overlay for transition */}
      <div ref={overlayRef} className="preloader-overlay" />
    </div>
  );
}
