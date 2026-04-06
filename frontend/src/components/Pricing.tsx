"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TIERS = [
  {
    label: "ceremony",
    duration: "2 Hours",
    price: "$800",
    tagline: "The most important moments of the ceremony.",
    photos: "+100",
    delivery: "2 weeks",
    features: [
      "Ceremony coverage",
      "Portraits & family photos",
      "Candid guest moments",
      "Group photos",
      "Venue & decoration details",
      "High-resolution digital gallery",
    ],
  },
  {
    label: "half day",
    duration: "6 Hours",
    price: "$1,800",
    tagline: "From getting ready through the reception.",
    photos: "+300",
    delivery: "3 weeks",
    features: [
      "Getting ready coverage",
      "Ceremony & reception",
      "Portraits & family photos",
      "Candid guest moments",
      "First dance & speeches",
      "Venue & decoration details",
      "Cake cutting",
      "High-resolution digital gallery",
    ],
  },
  {
    label: "full day",
    duration: "12 Hours",
    price: "$2,800",
    tagline: "The whole story, from dawn to the last dance.",
    photos: "+600",
    delivery: "4 weeks",
    features: [
      "Full day coverage",
      "Getting ready to party",
      "Portraits & family photos",
      "Candid guest moments",
      "First dance & speeches",
      "Venue & decoration details",
      "Cake cutting & traditions",
      "Group photos",
      "Teaser delivery within 48hrs",
      "High-resolution digital gallery",
    ],
  },
];

export default function Pricing() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, i) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: i * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // Animate features list items
        const items = card.querySelectorAll(".pricing-features li");
        gsap.fromTo(
          items,
          { x: -15, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef}>
      <div className="pricing-grid">
        {TIERS.map((tier, i) => (
          <div
            key={tier.label}
            className="pricing-card"
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
          >
            <span className="pricing-label">{tier.label}</span>
            <h3 className="pricing-duration">{tier.duration}</h3>
            <div className="pricing-price">{tier.price}</div>
            <p className="pricing-tagline">{tier.tagline}</p>

            <div className="pricing-meta">
              <div className="pricing-meta-item">
                <span className="pricing-meta-value">{tier.photos}</span>
                <span className="pricing-meta-label">photos</span>
              </div>
              <div className="pricing-meta-item">
                <span className="pricing-meta-value">{tier.delivery}</span>
                <span className="pricing-meta-label">delivery</span>
              </div>
            </div>

            <ul className="pricing-features">
              {tier.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="pricing-cta">
              <a href="#contact" className="btn" style={{ display: "block", textAlign: "center" }}>
                check availability
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Custom package */}
      <div className="custom-package">
        <h3 className="section-title-sm" style={{ marginBottom: "1.5rem" }}>
          tailor your own package
        </h3>
        <p className="section-text" style={{ margin: "0 auto 2.5rem", textAlign: "center" }}>
          Let&rsquo;s start a conversation and fit your needs. From full weekend weddings
          to intimate engagement sessions, elopements, and vow renewals &mdash;
          we&rsquo;ll find a solution that fits perfectly.
        </p>
        <a href="#contact" className="btn">
          let&rsquo;s talk
        </a>
      </div>
    </div>
  );
}
