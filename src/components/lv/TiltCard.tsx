"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const MotionLink = motion.create(Link);

/** A link card that tilts in 3D toward the pointer, with a soft glare and layered depth. */
export function TiltCard({
  href,
  className = "",
  style,
  children,
  label,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  label?: string;
}) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 });
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);

  return (
    <MotionLink
      href={href}
      aria-label={label}
      className={`tilt ${className}`}
      style={{ ...style, rotateX: rx, rotateY: ry, "--gx": gx, "--gy": gy } as never}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </MotionLink>
  );
}
