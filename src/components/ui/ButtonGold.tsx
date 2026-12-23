"use client";

import { motion } from "framer-motion";
import { ArrowIcon } from "./ArrowIcon";

interface ButtonGoldProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

const BASE =
  "group inline-flex items-center justify-center gap-2 font-body text-[13px] font-bold tracking-[0.12em] uppercase text-brand-deep bg-brand-yellow border-2 border-brand-deep shadow-pop hover:shadow-[-6px_7px_0_var(--color-brand-deep)] active:shadow-[-1px_1px_0_var(--color-brand-deep)] hover:bg-gold-400 px-10 py-4 rounded-full transition-[background-color,box-shadow] duration-200 cursor-pointer";

// Lifts off its hard shadow on hover, presses into it on tap.
const HOVER = { y: -2 };
const TAP = { y: 3 };
const TRANSITION = { duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

export function ButtonGold({
  children,
  href,
  onClick,
  className = "",
  showArrow = true,
  type = "button",
  disabled = false,
}: ButtonGoldProps) {
  const disabledCls = disabled ? "opacity-50 cursor-not-allowed" : "";

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BASE} ${disabledCls} ${className}`}
        whileHover={disabled ? undefined : HOVER}
        whileTap={disabled ? undefined : TAP}
        transition={TRANSITION}
      >
        {children}
        {showArrow && <ArrowIcon className="group-hover:translate-x-1" />}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${BASE} ${disabledCls} ${className}`}
      whileHover={disabled ? undefined : HOVER}
      whileTap={disabled ? undefined : TAP}
      transition={TRANSITION}
    >
      {children}
      {showArrow && <ArrowIcon className="group-hover:translate-x-1" />}
    </motion.button>
  );
}
