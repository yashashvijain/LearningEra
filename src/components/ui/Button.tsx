import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

/* Buttons use the Learning Era 3D button styles from learning-era.css. */
type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "btn",
  secondary: "btn btn-ghost",
  ghost: "btn btn-ghost",
  danger: "btn btn-danger",
};

const sizes: Record<Size, string> = { sm: "btn-sm", md: "", lg: "btn-lg" };

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(variants[variant], sizes[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
