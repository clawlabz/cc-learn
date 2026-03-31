import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-lg p-6",
        hover && "bg-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
