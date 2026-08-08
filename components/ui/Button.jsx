"use client";

// Polymorphic button: renders as its own element via the `as` prop instead of
// ever being wrapped inside (or wrapping) another interactive element.
// e.g. <Button as={Link} href="/book">Book now</Button> renders one real <a>,
// not a <button> nested inside an <a> -- invalid HTML that browsers handle
// inconsistently (the exact bug documented in manual-improvements.md).
const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-dim shadow-glow border border-transparent",
  secondary:
    "bg-surface-2 text-text border border-border hover:border-primary-soft hover:text-primary-soft",
  ghost: "bg-transparent text-text-muted hover:text-text hover:bg-surface-2",
  danger: "bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20",
};

const SIZES = {
  sm: "text-sm px-3 py-1.5 rounded-lg",
  md: "text-sm px-5 py-2.5 rounded-xl",
  lg: "text-base px-7 py-3.5 rounded-xl",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  title,
  children,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-accent";

  return (
    <Component
      className={`${base} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={Component === "button" ? disabled : undefined}
      aria-disabled={disabled || undefined}
      title={title}
      {...props}
    >
      {children}
    </Component>
  );
}
