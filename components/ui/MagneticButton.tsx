"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function MagneticButton({ children, className, onClick, href }: MagneticButtonProps) {
  const Component = href ? "a" : "button";
  
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        className={cn(
          "relative px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium overflow-hidden group",
          className
        )}
      >
        <span className="relative z-10">{children}</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gold to-peach opacity-0 group-hover:opacity-100 transition-opacity"
          initial={{ x: "-100%" }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3 }}
        />
      </Component>
    </motion.div>
  );
}
