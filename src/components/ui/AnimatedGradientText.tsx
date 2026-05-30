import { cn } from "@/lib/utils";

export function AnimatedGradientText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 bg-clip-text text-transparent animate-gradient bg-300%",
        className
      )}
    >
      {text}
    </span>
  );
}
