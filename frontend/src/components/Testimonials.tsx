"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";

const REVIEWS = [
  {
    couple: "Sarah & Michael",
    location: "Hotel Bethlehem, PA",
    quote:
      "They captured the most beautiful and personal photos of our wedding, making the day even more special with their professionalism. Communication was seamless, and the turnaround time was fantastic. We couldn't be happier with the stunning results!",
  },
  {
    couple: "Jessica & David",
    location: "The Poconos, PA",
    quote:
      "Truly the artist of wedding photography! They struck the perfect balance of capturing amazing shots while staying completely unobtrusive, and their unique setups made our photos unforgettable. Worth every penny and an absolute joy to work with.",
  },
  {
    couple: "Amanda & Chris",
    location: "Easton, PA",
    quote:
      "Working with them was a pleasure. They listened to our wishes and ensured every important moment was beautifully captured. Their professionalism and talent shone through, and the final photos let us relive our big day perfectly.",
  },
  {
    couple: "Rachel & James",
    location: "Delaware Water Gap, PA",
    quote:
      "Their warm and friendly approach made our engagement shoot a delight, capturing natural and candid moments effortlessly. Their creativity and artistic vision resulted in breathtaking photos that exceeded all expectations.",
  },
  {
    couple: "Emily & Daniel",
    location: "Philadelphia, PA",
    quote:
      "An absolute legend — seamlessly blending into our wedding day to capture breathtaking and creative shots without ever being intrusive. From careful planning to beautifully edited final photos, every moment exceeded our expectations.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  const animateTo = useCallback((newIndex: number) => {
    if (isAnimating.current || !cardRef.current) return;
    isAnimating.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    // Exit: card flips/fades out
    tl.to(cardRef.current, {
      opacity: 0,
      rotateY: -8,
      scale: 0.95,
      duration: 0.4,
      ease: "power2.in",
    });

    // Update index mid-animation
    tl.call(() => setActiveIndex(newIndex));

    // Enter: card flips/fades in from other side
    tl.fromTo(
      cardRef.current,
      { opacity: 0, rotateY: 8, scale: 0.95 },
      {
        opacity: 1,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
      }
    );
  }, []);

  const goNext = useCallback(() => {
    animateTo((activeIndex + 1) % REVIEWS.length);
  }, [activeIndex, animateTo]);

  const goPrev = useCallback(() => {
    animateTo((activeIndex - 1 + REVIEWS.length) % REVIEWS.length);
  }, [activeIndex, animateTo]);

  // Initial entrance
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  // Auto-advance every 6s
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating.current) {
        animateTo((activeIndex + 1) % REVIEWS.length);
      }
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, animateTo]);

  const review = REVIEWS[activeIndex];

  return (
    <div className="testimonial-carousel">
      {/* The "invitation" card */}
      <div className="testimonial-card" ref={cardRef}>
        <div className="testimonial-card-inner">
          {/* Ornamental top */}
          <div className="testimonial-ornament">
            <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
              <path
                d="M0 10C10 10 10 2 20 2C30 2 30 18 40 18C50 18 50 10 60 10"
                stroke="currentColor"
                strokeWidth="0.8"
              />
            </svg>
          </div>

          <p className="testimonial-card-quote">
            &ldquo;{review.quote}&rdquo;
          </p>

          {/* Ornamental divider */}
          <div className="testimonial-divider">
            <span className="testimonial-divider-line" />
            <span className="testimonial-divider-diamond" />
            <span className="testimonial-divider-line" />
          </div>

          <h4 className="testimonial-card-couple">{review.couple}</h4>
          <span className="testimonial-card-location">{review.location}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="testimonial-controls">
        <button
          className="testimonial-arrow"
          onClick={goPrev}
          aria-label="Previous review"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>

        <div className="testimonial-dots">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={`testimonial-dot ${i === activeIndex ? "active" : ""}`}
              onClick={() => animateTo(i)}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>

        <button
          className="testimonial-arrow"
          onClick={goNext}
          aria-label="Next review"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
      </div>
    </div>
  );
}
