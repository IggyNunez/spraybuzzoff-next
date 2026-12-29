"use client";

import { useState, useRef } from "react";
import { LeafDecor } from "@/components/ui/LeafDecor";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FAQS } from "@/lib/constants";
import { ArchedEyebrow } from "@/components/ui/ArchedEyebrow";
import { trackContact } from "@/lib/fbpixel";

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-white" ref={ref}>
      <LeafDecor variant="mosquito-right" top="15%" size={160} opacity={0.22} className="hidden md:block" />
      <div className="max-w-[900px] mx-auto px-[clamp(20px,4vw,80px)]">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            <ArchedEyebrow>Got Questions?</ArchedEyebrow>
          </motion.div>
          <motion.h2
            className="section-title mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Questions We Actually Get
          </motion.h2>
          <motion.div
            className="gold-divider mx-auto mb-6"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
        </div>

        {/* Accordion */}
        <div className="divide-y divide-brand-deep/15 bg-white rounded-2xl border-2 border-brand-deep shadow-pop-lg px-4 md:px-8 py-2">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
              >
                <button
                  className="w-full flex items-center justify-between py-5 px-2 text-left cursor-pointer transition-colors hover:bg-brand-light-green rounded-lg"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-body text-[0.9rem] font-bold text-brand-dark pr-4 leading-snug">
                    {faq.question}
                  </span>
                  {/* Badge-style toggle: yellow disc and deep plus, springing into a
                      deep disc with a yellow cross when open. */}
                  <motion.svg
                    viewBox="0 0 40 40"
                    aria-hidden
                    className="w-8 h-8 shrink-0"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r="18"
                      strokeWidth="2"
                      className={`stroke-brand-deep transition-colors duration-300 ${isOpen ? "fill-brand-deep" : "fill-brand-yellow"}`}
                    />
                    <path
                      d="M20 12.5 V27.5 M12.5 20 H27.5"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      className={`transition-colors duration-300 ${isOpen ? "stroke-brand-yellow" : "stroke-brand-deep"}`}
                    />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-[0.85rem] leading-relaxed text-brand-dark/70 px-2 pb-5">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="font-body text-[0.9rem] text-brand-dark/50 mb-2">
            Still have questions?
          </p>
          <a
            href="tel:9098988955"
            onClick={() => trackContact()}
            className="font-body text-[0.95rem] font-bold text-brand-deep hover:text-brand-deeper transition-colors"
          >
            Call the Team - 909.898.8955
          </a>
        </motion.div>
      </div>
    </section>
  );
}
