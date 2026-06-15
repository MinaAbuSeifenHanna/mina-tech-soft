"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 4200);
    return () => window.clearInterval(timer);
  }, []);

  const testimonial = testimonials[index];

  return (
    <div className="glass mx-auto max-w-3xl rounded-3xl p-8 text-center md:p-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.name}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-balance text-xl leading-9 text-white md:text-2xl">&ldquo;{testimonial.quote}&rdquo;</p>
          <div className="mt-8">
            <p className="font-semibold text-cyanGlow">{testimonial.name}</p>
            <p className="text-sm text-slate-400">{testimonial.role}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((item, itemIndex) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Show testimonial ${itemIndex + 1}`}
            onClick={() => setIndex(itemIndex)}
            className={`h-2.5 rounded-full transition ${index === itemIndex ? "w-8 bg-cyanGlow" : "w-2.5 bg-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
