"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ContactForm } from "@/components/ui/ContactForm";
import { CTA_STATS } from "@/lib/constants";


export function CTAContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-brand-green" ref={ref}>

      <div className="relative z-[2] max-w-[1920px] mx-auto px-[clamp(20px,4vw,80px)] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left - text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="inline-block font-body text-[0.75rem] font-bold tracking-[0.14em] uppercase text-brand-deep bg-brand-cream border-2 border-brand-deep shadow-pop-sm rounded-full px-4 py-1.5 mb-5">
            Get Started
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-white mb-6">
            Ready to Say Goodbye to Pests &amp; Harsh Chemicals?
          </h2>
          <p className="font-body text-[1.2rem] font-bold leading-relaxed text-white mb-10">
            Natural pest protection for your family&apos;s playground. Book
            your first service in minutes. No contracts. No pressure. Just
            safer pest control.
          </p>

          <div className="inline-flex gap-6 sm:gap-8 bg-brand-cream border-2 border-brand-deep shadow-pop rounded-2xl px-6 py-5">
            {CTA_STATS.map((stat) => (
              <div key={stat.label}>
                <strong className="font-display text-2xl text-brand-deep block">
                  {stat.value}
                </strong>
                <span className="font-body text-[0.82rem] text-brand-dark/80">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
