import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  description,
  children,
  className
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx("py-16", className)}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6">
        <div className="max-w-3xl">
          <h2 id={id ? `${id}-title` : undefined} className="text-3xl font-bold">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
