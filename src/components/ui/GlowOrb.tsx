import { cn } from "@/lib/utils";

export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse-slow",
        className
      )}
    />
  );
}
