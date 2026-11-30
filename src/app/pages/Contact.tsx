import { useState, type FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { site } from "../content/site";
import Reveal from "../components/Reveal";
import Split from "../components/Split";

const TOPICS = ["Question", "Something's not working", "Idea", "Privacy request"];

/**
 * No backend on a static site: the form checks the fields and opens the visitor's mail app
 * with everything filled in. The message box is shaped like the app's prompt box.
 */
export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const check = () => {
    const e: Record<string, string> = {};
    if (!v.email.trim()) e.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "That email doesn’t look right. Check for typos.";
    if (!v.message.trim()) e.message = "Please write a message.";
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = check();
    setErr(e);
    if (Object.keys(e).length) {
      document.getElementById(e.email ? "f-email" : "f-message")?.focus();
      return;
    }
    const body = `${v.message}\n\n${v.name || "Sora V2 user"} (${v.email})`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Sora V2: ${topic}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <section className="phero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container phero__in">
          <Split as="h1" className="h1" lines={["Contact"]} />
          <Reveal as="p" className="lead">Questions, problems or ideas for Sora V2? Write to us.</Reveal>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container contact">
          <Reveal>
            <h2 className="h2 tone" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>Write to us directly</h2>
            <a className="contact__mail" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="muted">{site.operator}<br />{site.address}</p>
          </Reveal>
          <Reveal as="form" className="cform" onSubmit={onSubmit} noValidate>
            <div className="cform__row">
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input id="f-name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} placeholder="Optional" />
              </div>
              <div className="field">
                <label htmlFor="f-email">Email *</label>
                <input id="f-email" type="email" autoComplete="email" value={v.email} aria-invalid={!!err.email} aria-describedby={err.email ? "e-email" : undefined}
                  onChange={(e) => setV({ ...v, email: e.target.value })} onBlur={() => setErr({ ...err, email: check().email ?? "" })} placeholder="you@example.com" />
                {err.email && <span className="err" id="e-email" role="alert">{err.email}</span>}
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-message">Message *</label>
              <div className="prompt">
                <textarea id="f-message" value={v.message} aria-invalid={!!err.message} aria-describedby={err.message ? "e-message" : undefined}
                  onChange={(e) => setV({ ...v, message: e.target.value })} placeholder="Describe your question, and what you see on the screen if something went wrong." />
                <div className="prompt__bar" role="group" aria-label="Topic">
                  {TOPICS.map((t) => (
                    <button type="button" key={t} className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
                  ))}
                </div>
              </div>
              {err.message && <span className="err" id="e-message" role="alert">{err.message}</span>}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              <button type="submit" className="btn btn--primary"><Sparkles aria-hidden="true" />Send message</button>
              <span className="note">Opens your mail app with the message ready</span>
            </div>
            {sent && <p className="ok" role="status">Your mail app should open with the message. If it didn’t, write to {site.email}.</p>}
          </Reveal>
        </div>
      </section>
    </>
  );
}
