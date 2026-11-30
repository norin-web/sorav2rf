import { Fragment, useState } from "react";
import { faq, site } from "../content/site";
import { img } from "../utils/img";
import Reveal from "../components/Reveal";
import Split from "../components/Split";

const topics = ["All", ...Array.from(new Set(faq.map((f) => f.topic)))];

/**
 * Topic chips filter like the category chips on the app's Templates screen;
 * each question is a chip, and its answer opens as a bubble right after it.
 */
export default function Support() {
  const [topic, setTopic] = useState("All");
  const items = topic === "All" ? faq : faq.filter((f) => f.topic === topic);
  const [open, setOpen] = useState(items[0].q);
  return (
    <>
      <section className="phero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container phero__in">
          <Split as="h1" className="h1" lines={["Support"]} />
          <Reveal as="p" className="lead">Tap a question. Answers cover creating videos, photos and camera access, your library and privacy.</Reveal>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container">
          <div className="chips" role="group" aria-label="Filter questions by topic">
            {topics.map((t) => (
              <button key={t} className="chip" aria-pressed={topic === t}
                onClick={() => { setTopic(t); const first = (t === "All" ? faq : faq.filter((f) => f.topic === t))[0]; setOpen(first.q); }}>
                {t}
              </button>
            ))}
          </div>
          <div className="qflow">
            {items.map((f, i) => {
              const on = open === f.q;
              const id = `ans-${i}`;
              return (
                <Fragment key={f.q}>
                  <button className="qchip" aria-expanded={on} aria-controls={on ? id : undefined} onClick={() => setOpen(on ? "" : f.q)}>
                    {f.q}
                  </button>
                  {on && (
                    <div className="bubble" id={id} role="region" aria-label={f.q}>
                      <img src={img("/images/mascot.webp")} alt="" width={40} height={40} />
                      <p>{f.a}</p>
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
          <p className="stillq">
            Still stuck? Write to <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
