import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  className?: string;
  charClassName?: string;
  baseDelayMs?: number;
  stepMs?: number;
  as?: "span" | "p" | "h1" | "h2" | "h3";
};

export function SplitText({
  text,
  className,
  charClassName,
  baseDelayMs = 0,
  stepMs = 38,
  as: Tag = "span",
}: SplitTextProps) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={`${char}-${i}`}
          className={cn("split-char", char === " " && "split-char--space", charClassName)}
          style={{ animationDelay: `${baseDelayMs + i * stepMs}ms` }}
          aria-hidden={char === " "}
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </Tag>
  );
}

type DriftStampProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function DriftStamp({ children, className, style }: DriftStampProps) {
  return (
    <span className={cn("drift-stamp", className)} style={style}>
      {children}
    </span>
  );
}
