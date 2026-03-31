import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "cyan" | "amber" | "green";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-opacity-10 border-opacity-30 text-cyan-400 border-cyan-400",
    cyan: "bg-opacity-10 border-opacity-30 text-cyan-400 border-cyan-400",
    amber:
      "bg-amber-500 bg-opacity-10 border-opacity-30 text-amber-400 border-amber-400",
    green:
      "bg-green-500 bg-opacity-10 border-opacity-30 text-green-400 border-green-400",
  };

  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider border rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
