"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";

gsap.registerPlugin(ScrollTrigger);

/* ── Portfolio items with hover images ── */
const PORTFOLIO = [
  { title: "Naja & Rasmus", image: "/images/wedding-naja-1.webp" },
  { title: "Dana & Kuda", image: "/images/wedding-dana-1.webp" },
  { title: "Emilie & Daniel", image: "/images/wedding-emilie-1.webp" },
  { title: "Sarah & Michael", image: "/images/wedding-1.webp" },
  { title: "The Lehigh Valley", image: "/images/hero-2.jpg" },
];

/* ── Marquee items ── */
const MARQUEE_ITEMS = [
  "weddings",
  "engagements",
  "elopements",
  "intimate",
  "candid",
  "timeless",
];

export default function Home() {
  /* ── Refs ── */
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const aboutTitleRef = useRef<HTMLHeadingElement>(null);
  const aboutTextRef = useRef<HTMLParagraphElement>(null);
  const collage1Ref = useRef<HTMLDivElement>(null);
  const collage2Ref = useRef<HTMLDivElement>(null);
  const fullImg1Ref = useRef<HTMLDivElement>(null);
  const fullImg2Ref = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const hoverImgRef = useRef<HTMLDivElement>(null);
  const hoverImgInnerRef = useRef<HTMLImageElement>(null);
  const [hoverImgSrc, setHoverImgSrc] = useState<string | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Portfolio hover follow ── */
  const handlePortfolioEnter = useCallback(
    (e: React.MouseEvent, image: string) => {
      if (!hoverImgRef.current) return;
      setHoverImgSrc(image);
      gsap.to(hoverImgRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.set(hoverImgRef.current, {
        x: e.clientX,
        y: e.clientY - 180,
      });
    },
    []
  );

  const handlePortfolioMove = useCallback((e: React.MouseEvent) => {
    if (!hoverImgRef.current) return;
    gsap.to(hoverImgRef.current, {
      x: e.clientX,
      y: e.clientY - 180,
      duration: 0.6,
      ease: "power3.out",
    });
  }, []);

  const handlePortfolioLeave = useCallback(() => {
    if (!hoverImgRef.current) return;
    gsap.to(hoverImgRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      ease: "power2.in",
    });
  }, []);

  /* ── All GSAP animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero title words */
      if (heroTitleRef.current) {
        const words = heroTitleRef.current.querySelectorAll(".word-inner");
        gsap.fromTo(
          words,
          { yPercent: 140, opacity: 0, rotateX: -25 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.6,
            stagger: 0.1,
            ease: "expo.out",
            delay: 0.15,
          }
        );
      }

      /* Hero subtitle + CTA */
      gsap.fromTo(
        heroSubRef.current,
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.7 }
      );
      gsap.fromTo(
        heroCtaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 1.0 }
      );

      /* About section */
      if (aboutTitleRef.current) {
        gsap.fromTo(
          aboutTitleRef.current,
          { yPercent: 35, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: aboutTitleRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }
      if (aboutTextRef.current) {
        gsap.fromTo(
          aboutTextRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: aboutTextRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Collage image reveals */
      [collage1Ref, collage2Ref].forEach((ref) => {
        if (!ref.current) return;
        const imgs = ref.current.querySelectorAll(".collage-img");
        imgs.forEach((img, i) => {
          const inner = img.querySelector("img");
          if (!inner) return;

          gsap.fromTo(
            inner,
            { scale: 1.08, clipPath: "inset(12% 0%)" },
            {
              scale: 1,
              clipPath: "inset(0% 0%)",
              duration: 1.6,
              ease: "power2.out",
              delay: i * 0.2,
              scrollTrigger: {
                trigger: img,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });

      /* Full-width image parallax — gentle movement, no scale change */
      [fullImg1Ref, fullImg2Ref].forEach((ref) => {
        if (!ref.current) return;
        const img = ref.current.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      /* Portfolio items */
      if (portfolioRef.current) {
        const items = portfolioRef.current.querySelectorAll(".portfolio-item");
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: portfolioRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        /* Hover dim siblings effect */
        items.forEach((item) => {
          item.addEventListener("mouseenter", () => {
            gsap.to(items, { opacity: 0.3, duration: 0.3 });
            gsap.to(item, { opacity: 1, duration: 0.3 });
          });
          item.addEventListener("mouseleave", () => {
            gsap.to(items, { opacity: 1, duration: 0.3 });
          });
        });
      }

      /* Section titles/texts scroll reveal */
      sectionRefs.current.forEach((section) => {
        if (!section) return;
        const titles = section.querySelectorAll(".section-title, .section-title-sm");
        const texts = section.querySelectorAll(".section-text");

        titles.forEach((title) => {
          gsap.fromTo(
            title,
            { yPercent: 30, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: title,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        texts.forEach((text) => {
          gsap.fromTo(
            text,
            { y: 25, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: text,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });

      /* Marquee infinite scroll */
      if (marqueeRef.current) {
        const inner = marqueeRef.current.querySelector(".marquee-inner");
        if (inner) {
          const width = (inner as HTMLElement).offsetWidth / 2;
          gsap.to(inner, {
            x: -width,
            duration: 25,
            ease: "none",
            repeat: -1,
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <h1 ref={heroTitleRef} className="hero-title">
          <span className="word-wrap">
            <span className="word-inner">capturing</span>
          </span>{" "}
          <span className="word-wrap">
            <span className="word-inner">moments</span>
          </span>
          <br />
          <span className="word-wrap">
            <span className="word-inner">between</span>
          </span>{" "}
          <span className="word-wrap">
            <span className="word-inner" style={{ fontStyle: "italic" }}>
              moments
            </span>
          </span>
        </h1>
        <p ref={heroSubRef} className="hero-subtitle">
          easton, pennsylvania based wedding photographer
          <br />
          dedicated to intimate, candid & timeless photography
        </p>
        <div ref={heroCtaRef} className="hero-cta">
          <a href="#contact" className="btn">
            check availability
          </a>
          <a href="#portfolio" className="btn">
            browse work
          </a>
        </div>
      </section>

      {/* ── About ── */}
      <section className="section section-xl">
        <div style={{ maxWidth: "850px" }}>
          <span className="eyebrow">about us</span>
          <h2 ref={aboutTitleRef} className="section-title">
            life&rsquo;s beauty lies in
            <br />
            the unspoken moments.
            <br />
            <em>the quiet smiles</em>
          </h2>
          <p
            ref={aboutTextRef}
            className="section-text"
            style={{ marginTop: "3rem" }}
          >
            The fleeting glances, the laughter that lingers. We believe the most
            beautiful moments are the ones that happen naturally. Our approach is
            simple &mdash; we observe, we feel, and we capture the essence of
            your day as it unfolds. No poses, no scripts. Just real emotions,
            real connections, and real love.
          </p>
        </div>
      </section>

      {/* ── Collage 1: Offset duo ── */}
      <div
        className="section"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div className="collage collage-offset" ref={collage1Ref}>
          <div className="collage-img" style={{ aspectRatio: "3/4" }}>
            <img src="/images/wedding-naja-2.webp" alt="Wedding moment" loading="lazy" />
          </div>
          <div className="collage-img" style={{ aspectRatio: "4/5" }}>
            <img src="/images/wedding-dana-2.webp" alt="Wedding couple" loading="lazy" />
          </div>
        </div>
      </div>

      {/* ── Full width image 1 ── */}
      <div style={{ marginTop: "14vh" }}>
        <div className="full-image" ref={fullImg1Ref}>
          <img src="/images/hero-1.jpg" alt="Wedding photography" loading="lazy" />
        </div>
      </div>

      {/* ── Marquee ── */}
      <div className="marquee" ref={marqueeRef}>
        <div className="marquee-inner">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i}>
              <span className="marquee-text">{item}</span>
              <span className="marquee-dot"> &bull; </span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Services intro ── */}
      <section
        className="section section-xl"
        ref={(el) => {
          sectionRefs.current[0] = el;
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: "6vw",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1", minWidth: "300px" }}>
            <span className="eyebrow">what we do</span>
            <h2 className="section-title">
              weddings,
              <br />
              engagements
              <br />& <em>elopements</em>
            </h2>
          </div>
          <div style={{ flex: "1", minWidth: "300px", paddingTop: "2rem" }}>
            <p className="section-text">
              Serving Easton and the Lehigh Valley, the Poconos, Philadelphia,
              New Jersey, and beyond. Every love story deserves to be told
              beautifully &mdash; whether it&rsquo;s an intimate elopement at
              Bushkill Falls or a grand celebration at a historic Pennsylvania
              estate.
            </p>
            <p className="section-text" style={{ marginTop: "1.5rem" }}>
              We capture the in-between &mdash; the stolen glances, the nervous
              hands, the tears of joy. The moments you&rsquo;ll want to remember
              forever.
            </p>
          </div>
        </div>
      </section>

      {/* ── Collage 2: Trio ── */}
      <div className="section" style={{ maxWidth: "1300px", margin: "0 auto" }}>
        <div className="collage collage-trio" ref={collage2Ref}>
          <div className="collage-img" style={{ aspectRatio: "3/4" }}>
            <img src="/images/wedding-emilie-2.webp" alt="Wedding details" loading="lazy" />
          </div>
          <div
            className="collage-img"
            style={{ aspectRatio: "3/4", marginTop: "8vh" }}
          >
            <img src="/images/services-1.webp" alt="Wedding ceremony" loading="lazy" />
          </div>
          <div className="collage-img" style={{ aspectRatio: "4/5" }}>
            <img src="/images/wedding-naja-3.webp" alt="Wedding portrait" loading="lazy" />
          </div>
        </div>
      </div>

      {/* ── Full width image 2 ── */}
      <div className="full-image" ref={fullImg2Ref}>
        <img src="/images/hero-4.jpg" alt="Wedding celebration" loading="lazy" />
      </div>

      {/* ── Testimonials ── */}
      <section
        className="section section-xl"
        ref={(el) => {
          sectionRefs.current[2] = el;
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "6vh" }}>
          <span className="eyebrow">reviews</span>
          <h2 className="section-title">
            words from
            <br />
            <em>happy couples</em>
          </h2>
        </div>
        <Testimonials />
      </section>

      {/* ── Pricing ── */}
      <section
        id="pricing"
        className="section-full section-beige"
        style={{ padding: "14vh 4vw" }}
        ref={(el) => {
          sectionRefs.current[3] = el;
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "8vh" }}>
            <span className="eyebrow">investment</span>
            <h2 className="section-title">pricing</h2>
          </div>
          <Pricing />
        </div>
      </section>

      {/* ── Collage 3: another offset with different images ── */}
      <div
        className="section"
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        <div className="collage collage-offset" ref={null}>
          <div className="collage-img" style={{ aspectRatio: "4/5" }}>
            <img
              src="/images/wedding-dana-3.webp"
              alt="Wedding candid"
              loading="lazy"
            />
          </div>
          <div className="collage-img" style={{ aspectRatio: "3/4" }}>
            <img
              src="/images/services-2.webp"
              alt="Wedding details"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* ── Stories / Blog teasers ── */}
      <section
        className="section section-xl"
        ref={(el) => {
          sectionRefs.current[4] = el;
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            marginBottom: "5vh",
          }}
        >
          <div>
            <span className="eyebrow">stories</span>
            <h2 className="section-title-sm">from the blog</h2>
          </div>
          <a href="/blog" className="btn">
            all stories
          </a>
        </div>

        <div className="stories-grid">
          <a href="/blog" className="story-card">
            <div className="story-card-image">
              <img
                src="/images/wedding-emilie-1.webp"
                alt="Micro weddings guide"
                loading="lazy"
              />
            </div>
            <h3 className="story-card-title">
              The Beauty of Micro Weddings in the Lehigh Valley
            </h3>
            <p className="story-card-excerpt">
              Discover why intimate celebrations are becoming the most meaningful
              way to say &ldquo;I do&rdquo; in Pennsylvania&rsquo;s most charming venues.
            </p>
            <span className="story-card-link">read story</span>
          </a>
          <a href="/blog" className="story-card">
            <div className="story-card-image">
              <img
                src="/images/hero-2.jpg"
                alt="Getting married in Easton"
                loading="lazy"
              />
            </div>
            <h3 className="story-card-title">
              Getting Married in Easton &mdash; A Complete Guide
            </h3>
            <p className="story-card-excerpt">
              From stunning venues to the best photo locations, dining
              recommendations, and everything you need to plan your perfect
              Easton wedding.
            </p>
            <span className="story-card-link">read story</span>
          </a>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        className="section-full"
        style={{ padding: "14vh 4vw", background: "var(--color-cream)" }}
        ref={(el) => {
          sectionRefs.current[5] = el;
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "6vh" }}>
            <span className="eyebrow">questions</span>
            <h2 className="section-title">faq</h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section
        id="contact"
        className="section-full section-dark"
        style={{ padding: "20vh 4vw", textAlign: "center" }}
        ref={(el) => {
          sectionRefs.current[6] = el;
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span className="eyebrow" style={{ color: "#666" }}>
            get in touch
          </span>
          <h2
            className="section-title"
            style={{ color: "var(--color-cream)", marginBottom: "2rem" }}
          >
            let&rsquo;s create something
            <br />
            <em>beautiful together</em>
          </h2>
          <p
            className="section-text section-text-light"
            style={{ margin: "0 auto 3rem", textAlign: "center" }}
          >
            Ready to tell your story? Whether you&rsquo;re planning an intimate
            elopement in the Poconos or a grand celebration in Philadelphia,
            we&rsquo;d love to be part of your day.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:hello@oneph.co" className="btn btn-light">
              hello@oneph.co
            </a>
            <a href="#pricing" className="btn btn-light">
              view pricing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
