"use client";

import { motion } from "framer-motion";
import Hero from "./components/Hero/Hero";
// import { Hero } from "./components/Hero/Hero"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-blue-600"
      >
        Welcome to Our College
      </motion.h1>
      <Hero />
    </main>
  );
}
