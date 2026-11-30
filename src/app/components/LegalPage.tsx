import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, Search } from "lucide-react";
import { privacyBody, termsBody } from "../content/legal";
import { site } from "../content/site";
import Split from "./Split";

type Section = { title: string; blocks: string[] };
type Doc = { intro: string[]; sections: Section[]; lead: string; operator: string; contact: string };

// Parses the generated markup: "## " section, "### " sub-heading, "- " list lines.
function parse(body: string): Doc {
  const blocks = body.split("\n\n");
  const intro: string[] = [];
  const sections: Section[] = [];
  for (const b of blocks) {
    if (b.startsWith("## ")) sections.push({ title: b.slice(3), blocks: [] });
    else if (sections.length) sections[sections.length - 1].blocks.push(b);
    else intro.push(b);
  }
  // intro = lead line, "Operator", operator lines, "Contact", email, opening paragraph(s)
  const lead = intro[0];
  const oi = intro.indexOf("Operator");
  const ci = intro.indexOf("Contact");
  return { intro: intro.slice(ci + 2), sections, lead, operator: intro[oi + 1], contact: intro[ci + 1] };
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function hl(text: string, q: string): ReactNode {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${esc(q)})`, "ig"));
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>));
}

function Block({ b, q }: { b: string; q: string }) {
  if (b.startsWith("### ")) return <h4>{hl(b.slice(4), q)}</h4>;
  if (b.startsWith("- "))
    return <ul>{b.split("\n").map((l) => <li key={l}>{hl(l.slice(2), q)}</li>)}</ul>;
  const caps = b === b.toUpperCase() && /[A-Z]/.test(b);
  return <p className={caps ? "caps" : undefined}>{hl(b, q)}</p>;
}

/**
 * Privacy and Terms on one layout: a switch between the two documents (like the app's
 * Image / Text toggle), a search that filters sections and highlights matches, sections that
 * fold, and a reading-progress line. The documents' wording is never changed.
 */
export default function LegalPage({ which }: { which: "privacy" | "terms" }) {
  const nav = useNavigate();
  const doc = useMemo(() => parse(which === "privacy" ? privacyBody : termsBody), [which]);
  const [q, setQ] = useState("");
  const [closed, setClosed] = useState<Set<number>>(new Set());
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const query = q.trim();
  const match = (s: Section) => !query || (s.title + " " + s.blocks.join(" ")).toLowerCase().includes(query.toLowerCase());
  const shown = doc.sections.map((s, i) => ({ s, i })).filter(({ s }) => match(s));
  const allOpen = closed.size === 0;

  return (
    <>
      <div className="progress" ref={bar} style={{ transform: "scaleX(0)" }} aria-hidden="true" />
      <section className="phero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container phero__in">
          <Split as="h1" className="h1" lines={[which === "privacy" ? "Privacy Policy" : "Terms of Use"]} />
          <p className="lead">{doc.lead}</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container legal">
          <aside className="legal__side">
            <div className="seg" role="tablist" aria-label="Document">
              <button role="tab" aria-selected={which === "privacy"} onClick={() => nav("/privacy")}>Privacy</button>
              <button role="tab" aria-selected={which === "terms"} onClick={() => nav("/terms")}>Terms</button>
            </div>
            <label className="search">
              <Search aria-hidden="true" />
              <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setClosed(new Set()); }} placeholder="Search this document" aria-label="Search this document" />
            </label>
            <div className="legal__meta">
              <div><span>Operator</span><b>{doc.operator}</b></div>
              <div><span>Contact</span><a href={`mailto:${doc.contact}`}>{doc.contact}</a></div>
            </div>
          </aside>
          <div>
            <div className="lintro">{doc.intro.map((b) => <Block key={b} b={b} q={query} />)}</div>
            <div className="legal__tools">
              <span>{query ? `${shown.length} of ${doc.sections.length} sections match` : `${doc.sections.length} sections`}</span>
              <button onClick={() => setClosed(allOpen ? new Set(doc.sections.map((_, i) => i)) : new Set())}>
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>
            {shown.length === 0 && <p className="empty">Nothing found for “{query}”. Try another word, or write to {site.email}.</p>}
            {shown.map(({ s, i }) => {
              const open = !closed.has(i);
              const id = `sec-${which}-${i}`;
              return (
                <div className={`lsec${open ? " is-open" : ""}`} key={s.title}>
                  <h2>
                    <button className="lsec__h" aria-expanded={open} aria-controls={id}
                      onClick={() => { const n = new Set(closed); n.has(i) ? n.delete(i) : n.add(i); setClosed(n); }}>
                      <span>{hl(s.title, query)}</span>
                      <ChevronDown aria-hidden="true" />
                    </button>
                  </h2>
                  <div className="lsec__b" id={id}>
                    <div><div className="lbody">{s.blocks.map((b) => <Block key={b} b={b} q={query} />)}</div></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
