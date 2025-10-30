import React from "react";

export  function Button({
  variant = "default",
  size = "default",
  className = "",
  children,
  disabled,
  onClick,
  type = "button",
  ...props
}) {
  // Basic style groups
  const baseStyles =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none";

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer",
    destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
    outline: "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
    link: "text-primary underline-offset-4 hover:underline",
  };

  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 text-sm",
    lg: "h-10 px-6 text-base",
    icon: "h-9 w-9 p-0 flex items-center justify-center",
  };

  const allClasses = [
    baseStyles,
    variants[variant] || variants.default,
    sizes[size] || sizes.default,
    className,
  ].join(" ");

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={allClasses}
      {...props}
    >
      {children}
    </button>
  );
}
