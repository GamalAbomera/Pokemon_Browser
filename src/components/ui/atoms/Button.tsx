import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}
export default function Button({ children, active, className }: ButtonProps) {
  const baseClassName =
    "cursor-pointer text-sm font-bold px-4 py-2 rounded border border-gray-200 hover:bg-black hover:text-white";
  const activeClassName = active
    ? "bg-black text-white"
    : "bg-white text-black";
  const classes = [baseClassName, activeClassName, className].join(" ");
  return <button className={classes}>{children}</button>;
}
