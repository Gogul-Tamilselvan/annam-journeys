"use client";
import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-3">
      
      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex size-12 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-black/5 transition hover:bg-secondary hover:text-navy"
          >
            <ChevronUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Google Review button */}
      <motion.a
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        href={brand.reviewsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Leave a Google Review"
        title="Google Reviews"
        className="flex size-12 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-black/8 transition hover:scale-110 hover:shadow-glow"
      >
        <svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          <path fill="none" d="M0 0h48v48H0z"/>
        </svg>
      </motion.a>

      {/* Phone call button */}
      <motion.a
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        href={`tel:${brand.primaryPhone}`}
        aria-label="Call now"
        title={`Call ${brand.primaryPhone}`}
        className="flex size-[52px] items-center justify-center rounded-full bg-navy shadow-soft ring-1 ring-black/10 transition hover:scale-110 hover:shadow-glow"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"
            fill="white"
          />
        </svg>
      </motion.a>

      {/* WhatsApp button */}
      <motion.a
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        href={brand.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className="flex size-[58px] items-center justify-center rounded-full transition hover:scale-110"
        style={{ backgroundColor: "#25D366", boxShadow: "0 8px 24px -4px #25D36670" }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.56 1.68 6.48L2.667 29.333l7.04-1.653A13.267 13.267 0 0016.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667z"
            fill="white"
          />
          <path
            d="M16.004 4.8C9.814 4.8 4.8 9.814 4.8 16c0 2.16.587 4.187 1.6 5.92l.267.453-1.12 4.08 4.213-1.093.44.253A11.147 11.147 0 0016.004 27.2C22.187 27.2 27.2 22.187 27.2 16S22.187 4.8 16.004 4.8z"
            fill="#25D366"
          />
          <path
            d="M11.76 9.867c-.267-.587-.547-.6-.8-.613-.213-.013-.453-.013-.693-.013s-.64.08-.973.4c-.333.32-1.28 1.253-1.28 3.053s1.307 3.547 1.493 3.787c.187.24 2.547 4.053 6.267 5.52 3.093 1.227 3.72 1.013 4.387.947.667-.067 2.16-.88 2.467-1.733.307-.853.307-1.587.213-1.733-.093-.147-.333-.24-.693-.427-.36-.187-2.16-1.067-2.493-1.187-.333-.12-.573-.187-.813.187-.24.373-.933 1.187-1.147 1.427-.213.24-.427.267-.787.08-.36-.187-1.52-.56-2.893-1.787-1.067-.96-1.787-2.147-2-2.507-.213-.36-.013-.547.16-.733.16-.16.36-.427.547-.64.187-.213.24-.36.36-.6.12-.24.067-.453-.013-.64-.08-.187-.787-1.987-1.107-2.707z"
            fill="white"
          />
        </svg>
      </motion.a>
    </div>
  );
}
