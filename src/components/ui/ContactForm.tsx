"use client";

import { useRef, useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { BrandBadge } from "@/components/ui/BrandBadge";
import { ButtonGold } from "./ButtonGold";
import type { LeadApiResponse } from "@/types";
import { ArrowIcon } from "./ArrowIcon";
import { useBooking } from "./BookingDrawer";
import { trackLead } from "@/lib/fbpixel";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";

const REFERRAL_OPTIONS = [
  "Google Search",
  "Instagram",
  "Neighbor / Friend",
  "Nextdoor",
  "Facebook",
  "Other",
];

const SERVICE_OPTIONS = [
  "Buzz Natural Home",
  "Buzz Natural Home Plus",
  "Buzz Natural Mosquito",
  "Buzz Natural Bundle",
  "Buzz Natural Bundle Plus",
  "Not sure - help me choose",
];

const inputClasses =
  "w-full bg-white border-2 border-brand-deep/60 rounded-[10px] px-4 py-3 font-body text-sm text-brand-dark placeholder:text-brand-dark/55 focus:outline-none focus:border-brand-deep focus:ring-2 focus:ring-brand-yellow transition-colors duration-200";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { open: openBooking } = useBooking();
  const turnstile = useRef<TurnstileHandle>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    referral: "",
    service: "",
    message: "",
  });

  const handleChange =
    (field: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, turnstileToken: turnstile.current?.token() ?? "" }),
      });

      const data: LeadApiResponse = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      trackLead({ content_name: form.service || "Contact Form" });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
      turnstile.current?.reset();
    }
  };

  if (submitted) {
    return (
      <motion.div
        className="bg-brand-cream border-2 border-brand-deep shadow-pop-on-dark rounded-[20px] p-6 sm:p-10 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <BrandBadge glyph="check" size={64} onMount className="mx-auto mb-4" />
        <p className="font-body font-bold text-[0.72rem] tracking-[0.22em] uppercase mb-2" style={{ color: "#FA4616" }}>
          Step 1 Complete
        </p>
        <h3 className="font-display text-2xl text-brand-deep mb-3">
          You&apos;re In!
        </h3>
        <p className="font-body text-[0.95rem] text-brand-dark/80 mb-6">
          Your info has been received. Now pick your preferred date &amp; time to lock in your first visit.
        </p>
        <button
          onClick={openBooking}
          className="group inline-flex items-center justify-center gap-2 font-body font-bold text-[0.82rem] tracking-[0.12em] uppercase text-brand-deep px-8 py-3.5 rounded-full transition-colors duration-200 hover:opacity-90"
          style={{ background: "#FA4616" }}
        >
          Pick Your Date &amp; Time
          <ArrowIcon className="group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="font-body text-[0.78rem] text-brand-dark/70 mt-4">
          Or we&apos;ll call you within 1 business day to schedule.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-brand-cream border-2 border-brand-deep shadow-pop-on-dark rounded-[20px] p-6 sm:p-10">
      <h3 className="font-display text-2xl text-brand-deep mb-6">
        Book Your First Service
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
              First Name
            </label>
            <input
              type="text"
              className={inputClasses}
              placeholder="Jane"
              value={form.firstName}
              onChange={handleChange("firstName")}
              required
            />
          </div>
          <div>
            <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
              Last Name
            </label>
            <input
              type="text"
              className={inputClasses}
              placeholder="Smith"
              value={form.lastName}
              onChange={handleChange("lastName")}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
              Email
            </label>
            <input
              type="email"
              className={inputClasses}
              placeholder="jane@email.com"
              value={form.email}
              onChange={handleChange("email")}
              required
            />
          </div>
          <div>
            <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
              Phone
            </label>
            <input
              type="tel"
              className={inputClasses}
              placeholder="(909) 555-0123"
              value={form.phone}
              onChange={handleChange("phone")}
            />
          </div>
        </div>

        <div>
          <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
            Street Address
          </label>
          <input
            type="text"
            className={inputClasses}
            placeholder="123 Main St, Rancho Cucamonga, CA"
            value={form.address}
            onChange={handleChange("address")}
          />
        </div>

        <div>
          <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
            Service Interested In
          </label>
          <select
            aria-label="Service Interested In"
            className={`${inputClasses} appearance-none`}
            value={form.service}
            onChange={handleChange("service")}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="text-gray-900">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
            How did you hear about us?
          </label>
          <select
            aria-label="How did you hear about us?"
            className={`${inputClasses} appearance-none`}
            value={form.referral}
            onChange={handleChange("referral")}
          >
            <option value="" disabled>
              Select one...
            </option>
            {REFERRAL_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="text-gray-900">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-body text-[0.82rem] font-bold uppercase tracking-wider text-brand-deep mb-1.5 block">
            Message (Optional)
          </label>
          <textarea
            className={`${inputClasses} min-h-[100px] resize-y`}
            placeholder="Tell us about your pest situation..."
            value={form.message}
            onChange={handleChange("message")}
          />
        </div>

        <TurnstileWidget theme="light" ref={turnstile} />

        {error && (
          <p className="font-body text-sm text-red-700 bg-red-100 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <ButtonGold
          type="submit"
          className="w-full justify-center"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Book Now"}
        </ButtonGold>
      </form>
    </div>
  );
}
