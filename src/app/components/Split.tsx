import { createElement, Fragment } from "react";
import { useReveal } from "../utils/useReveal";

/**
 * Headline that rises in character by character.
 * `lines` are rendered one per line; the second and later lines sit in the softer grey (reference two-tone).
 * The space between words sits BETWEEN the inline-block word spans; a trailing space inside an
 * inline-block is dropped and words would run together.
 */
export default function Split({
  lines,
  as = "h2",
  className = "",
  extra = 0,
}: {
  lines: string[];
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  extra?: number;
}) {
  const { ref, shown } = useReveal<HTMLElement>("0px");
  const label = lines.join(" ").replace(/\s+/g, " ").trim();
  let ci = 0;
  return createElement(
    as,
    {
      ref,
      className: `split tone ${className} ${shown ? "is-in" : ""}`,
      "aria-label": label,
      style: { ["--extra" as string]: `${extra}s` },
    },
    <span aria-hidden="true">
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && " "}
          <span className={li > 0 ? "soft-line" : "first-line"}>
            {line.split(/\s+/).filter(Boolean).map((w, wi) => (
              <Fragment key={wi}>
                {wi > 0 && " "}
                <span className="w">
                  {[...w].map((ch) => (
                    <span key={ci} className="c" style={{ ["--ci" as string]: ci++ }}>
                      {ch}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </span>
        </Fragment>
      ))}
    </span>,
  );
}
