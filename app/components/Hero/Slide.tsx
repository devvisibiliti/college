import { motion } from "framer-motion";
import Image from "next/image";
import { HeroSlide } from "./types";

type SlideProps = {
  slide: HeroSlide;
};

export default function Slide({ slide }: SlideProps) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {slide.type === "image" ? (
        <Image
          src={slide.src}
          alt={slide.title}
          fill
          priority
          className="object-cover scale-110"
        />
      ) : (
        <video
          src={slide.src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-white">
          <h1 className="text-2xl md:text-5xl font-bold">
            {slide.title}
          </h1>
          <p className="mt-4 text-base md:text-xl">
            {slide.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
