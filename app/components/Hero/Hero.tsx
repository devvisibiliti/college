"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import {slides}  from "./slides";
import Slide from "./Slide";

// import { slides } from "./slides";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden z-10">

      <AnimatePresence mode="wait">
        <Slide key={slides[index].id} slide={slides[index]} />
      </AnimatePresence>

      {/* ARROWS (hidden on small screens) */}
      <button
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white text-4xl"
      >
        ‹
      </button>

      <button
        onClick={() => setIndex((index + 1) % slides.length)}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 text-white text-4xl"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 w-full flex justify-center gap-3 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* SCROLL INDICATOR (desktop only) */}
      <div className="hidden md:block absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <span className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
