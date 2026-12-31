import { FlowerIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const buttonStyles = {
  solid: "bg-ink text-ivory hover:bg-rose",
  outline: "border border-current hover:bg-ink hover:text-ivory",
  light: "border border-ivory text-ivory hover:bg-ivory hover:text-ink",
};

export const buttonStyle = (look: keyof typeof buttonStyles = "solid") =>
  `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 px-7 py-3 font-semibold transition-colors ${buttonStyles[look]}`;

export function ButtonLink({ look, ...props }: ComponentProps<typeof Link> & { look?: keyof typeof buttonStyles }) {
  return <Link {...props} className={buttonStyle(look)} />;
}

/** A photo that fills its frame, or a plain flower until there is one. The caller sets the shape with an aspect-ratio class. */
export function Photo({ path, alt, sizes, priority, className = "" }: {
  path: string | null; alt: string | null; sizes: string; priority?: boolean; className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {path ? (
        <Image
          src={path} alt={alt ?? ""} fill sizes={sizes} className="object-cover"
          loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <FlowerIcon aria-hidden strokeWidth={1} className="absolute inset-0 m-auto size-20 text-rose opacity-60" />
      )}
    </div>
  );
}

/** The second part of a heading, in rose italics. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="text-rose">{children}</em>;
}

export function PageIntro({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-width pt-16 pb-12 md:pt-24 md:pb-16">
      <h1 className="text-5xl leading-none md:text-7xl">{title}</h1>
      {children && <div className="mt-6 max-w-prose text-lg text-muted">{children}</div>}
    </div>
  );
}
