"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQ_DATA = [
  {
    q: "What if the weather is bad on our wedding day?",
    a: "No worries! We always come prepared with backup plans for rain or any other unexpected conditions. Some of our most beautiful and dramatic shots have been captured in the rain. We can still create amazing memories, rain or shine.",
  },
  {
    q: "Can you help us with planning our timeline?",
    a: "Absolutely! We're here to help make your day run as smoothly as possible. We can discuss your schedule in advance to ensure we get the best shots without interrupting your celebration. Timing is everything in photography.",
  },
  {
    q: "How many photos will we receive?",
    a: "For a full-day wedding, you can expect to receive 500-700 beautifully edited photos. We make sure to capture everything from the major moments to the small details that make your day unique.",
  },
  {
    q: "How far will you travel for weddings?",
    a: "We're based in Easton, Pennsylvania and cover the entire Lehigh Valley, Poconos, Philadelphia, New Jersey, and New York areas. We're happy to travel further — travel costs may apply depending on the location, but we'll be upfront about this in our initial consultation.",
  },
  {
    q: "Do you offer both photo and video services?",
    a: "While we specialize in photography, we have a network of skilled videographers who share a similar style. If you'd like, we can help coordinate a seamless photo and video package for your special day.",
  },
  {
    q: "What happens if you can't make it to our wedding?",
    a: "In the rare event that we're unable to attend, we'll personally arrange for another talented photographer to take our place and make sure you're introduced to them well in advance. Your day is our priority.",
  },
  {
    q: "How do we book your services?",
    a: "Simply reach out through our contact form or give us a call. We'll discuss your needs and create a package that suits you. Once we connect and finalize the details, we'll sign a contract and secure your date with a deposit.",
  },
  {
    q: "Will we receive unedited images?",
    a: "We only provide professionally edited, high-quality images. We want you to have the best possible photos that truly reflect the special moments of your day. Every image is carefully curated and enhanced.",
  },
  {
    q: "Can we meet before booking?",
    a: "Definitely! We always offer a video call or an in-person meeting at a local Easton café to make sure we're the right fit for each other. Chemistry matters when someone is capturing your most intimate moments.",
  },
  {
    q: "How long will it take to receive our photos?",
    a: "Your final edited photos will be delivered within 3-4 weeks. We'll also send you a few teaser shots within a few days of your wedding so you can start reliving those moments right away.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemRefs.current.forEach((item, i) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.06,
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="faq-list" ref={listRef}>
      {FAQ_DATA.map((item, i) => (
        <div
          key={i}
          className="faq-item"
          data-open={openIndex === i ? "true" : "false"}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
        >
          <button
            className="faq-question"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{item.q}</span>
            <span className="faq-icon" />
          </button>
          <div className="faq-answer">
            <div className="faq-answer-inner">
              <p className="faq-answer-text">{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
