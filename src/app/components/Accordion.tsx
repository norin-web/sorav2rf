import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type AccItem = { q: string; a: string; topic?: string };

/** One answer open at a time; content stays in the DOM so it can be read and searched. */
export default function Accordion({ items, showTopic, first = -1 }: { items: AccItem[]; showTopic?: boolean; first?: number }) {
  const [open, setOpen] = useState(first);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const id = `acc-${i}-${it.q.length}`;
        const on = open === i;
        return (
          <div className={`acc__item${on ? " is-open" : ""}`} key={it.q}>
            <h3>
              <button className="acc__q" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                <span>
                  {showTopic && it.topic && <span className="acc__topic">{it.topic}</span>}
                  {it.q}
                </span>
                <ChevronDown aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__a" id={id} role="region">
              <div><p>{it.a as ReactNode}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
