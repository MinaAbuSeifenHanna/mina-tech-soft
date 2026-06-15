"use client";

import { Mail, MessageCircle } from "lucide-react";
import { whatsappUrl, contactInfo } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function FloatingSocials() {
  const [hovered, setHovered] = useState<string | null>(null);

  const bubbleVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: (custom: number) => ({
      scale: 1,
      opacity: 1,
      transition: { delay: custom * 0.15, type: "spring" as const, stiffness: 260, damping: 20 }
    }),
    hover: {
      scale: 1.08,
      y: -4,
      transition: { duration: 0.2, ease: "easeOut" as const }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      {/* Email Floating Button */}
      <motion.div
        custom={1}
        initial="initial"
        animate="animate"
        whileHover="hover"
        variants={bubbleVariants}
        className="relative group"
        onMouseEnter={() => setHovered("email")}
        onMouseLeave={() => setHovered(null)}
      >
        <AnimatePresence>
          {hovered === "email" && (
            <motion.span
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.9 }}
              className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-panel/90 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-glow backdrop-blur-md"
            >
              Email Us
            </motion.span>
          )}
        </AnimatePresence>
        <a
          href={`mailto:${contactInfo.email}`}
          aria-label="Email Mina Tech"
          className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink/80 text-slate-300 backdrop-blur-xl transition hover:border-cyanGlow hover:text-cyanGlow shadow-lg"
        >
          <Mail className="h-5 w-5" />
        </a>
      </motion.div>

      {/* WhatsApp Floating Button */}
      <motion.div
        custom={0}
        initial="initial"
        animate="animate"
        whileHover="hover"
        variants={bubbleVariants}
        className="relative group"
        onMouseEnter={() => setHovered("whatsapp")}
        onMouseLeave={() => setHovered(null)}
      >
        <AnimatePresence>
          {hovered === "whatsapp" && (
            <motion.span
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.9 }}
              className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-[#25D366]/20 bg-[#070c18]/90 px-3 py-1.5 text-xs font-semibold text-[#25D366] shadow-lg backdrop-blur-md"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pulsing Green Rings */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/35"
        />
        <motion.div
          animate={{
            scale: [1, 1.45, 1],
            opacity: [0.35, 0, 0.35]
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6
          }}
          className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/15"
        />

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open WhatsApp chat"
          className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] transition duration-300"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </motion.div>
    </div>
  );
}
