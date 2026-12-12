import { cn } from "@/lib/cn";
import React from "react";

const Tile = ({
  className,
  children,
  ...rest
}: React.ComponentProps<"div">) => {
  return (
    <div
      data-card
      className={cn(
        "group bg-black-100 relative overflow-hidden rounded-3xl border border-white/10 transition-colors duration-300 will-change-transform hover:border-violet-400/30",
        className,
      )}
      {...rest}
    >
      {children}
      <div className="pointer-events-none absolute inset-0 z-50 rounded-3xl bg-[radial-gradient(500px_circle_at_var(--mx,50%)_var(--my,50%),rgba(139,92,246,0.14),transparent_45%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
};
export default Tile;
