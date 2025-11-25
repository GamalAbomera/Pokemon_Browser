import React, { type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}
export default function Button({
  children,
  active,
  className,
  ...props
}: ButtonProps) {
  const baseClassName =
    "cursor-pointer text-sm font-bold px-4 py-2 rounded border border-gray-200 hover:bg-black hover:text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-black";
  const activeClassName = active
    ? "bg-black text-white"
    : "bg-white text-black";
  const classes = [baseClassName, activeClassName, className].join(" ");
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
