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
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card md:p-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.name}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-balance text-xl leading-9 text-slate-800 md:text-2xl">&ldquo;{testimonial.quote}&rdquo;</p>
          <div className="mt-6">
            <p className="font-extrabold text-[#19CFFC]">{testimonial.name}</p>
            <p className="text-sm font-semibold text-slate-500">{testimonial.role}</p>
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
            className={`h-2.5 rounded-full transition-all ${index === itemIndex ? "w-8 bg-[#19CFFC]" : "w-2.5 bg-slate-200"}`}
          />
        ))}
      </div>
    </div>
  );
}
