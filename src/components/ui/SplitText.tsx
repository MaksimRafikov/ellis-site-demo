import { Fragment, type ElementType, type ReactNode } from "react";

type SplitTextProps = {
  as?: ElementType;
  /** Each entry is rendered on its own line (block span). */
  lines: string[];
  className?: string;
  lineClassNames?: string[];
  /** Extra delay in ms before the first letter. */
  delay?: number;
  id?: string;
  /** Reveal on scroll (default) or wait for a parent to add `.is-in`. */
  trigger?: "scroll" | "parent";
};

/**
 * Letters rise from under a per-word mask. Words never break, so wrapping
 * stays natural at every width; the full text stays readable to screen readers.
 */
export function SplitText({
  as: Tag = "h2",
  lines,
  className,
  lineClassNames,
  delay = 0,
  id,
  trigger = "scroll",
}: SplitTextProps) {
  let ci = 0;
  const content: ReactNode[] = lines.map((line, li) => (
    <span key={li} className={["split-row", lineClassNames?.[li]].filter(Boolean).join(" ")} aria-hidden="true">
      {line.split(" ").map((word, wi, arr) => (
        <Fragment key={wi}>
          <span className="split-word">
            {[...word].map((ch, k) => (
              <span key={k} className="split-char" style={{ ["--ci" as string]: ci++ }}>
                {ch}
              </span>
            ))}
          </span>
          {wi < arr.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  ));

  return (
    <Tag
      id={id}
      className={["split", className].filter(Boolean).join(" ")}
      style={{ ["--d" as string]: delay }}
      {...(trigger === "scroll" ? { "data-split": "" } : {})}
    >
      <span className="visually-hidden">{lines.join(" ")}</span>
      {content}
    </Tag>
  );
}
