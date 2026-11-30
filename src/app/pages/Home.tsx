import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { app, facts, faq, features, flow, homeFaq, modes, privacyPoints, steps, templates } from "../content/site";
import { img } from "../utils/img";
import Btn from "../components/Btn";
import Phone from "../components/Phone";
import Reveal from "../components/Reveal";
import Split from "../components/Split";
import Icon from "../components/Icon";
import Accordion from "../components/Accordion";
import Cta from "../components/Cta";

// the ratios the app's format button offers
const FORMATS = {
  square: { label: "1:1", w: 250, h: 250 },
  wide: { label: "16:9", w: 300, h: 169 },
  classic: { label: "4:3", w: 288, h: 216 },
} as const;
type Format = keyof typeof FORMATS;

const gallery = [
  [
    "/images/tpl-florist.webp", "/images/tpl-frog.webp", "/images/tpl-gym.webp", "/images/tpl-croc.webp",
    "/images/tpl-salon.webp", "/images/tpl-polar.webp", "/images/tpl-giraffe.webp",
  ],
  [
    "/images/tpl-croc.webp", "/images/tpl-pigeon.webp", "/images/tpl-dentist.webp", "/images/tpl-penguin.webp",
    "/images/tpl-florist.webp", "/images/tpl-gym.webp", "/images/tpl-frog.webp",
  ],
];

// Wire paths for the flow diagram (viewBox 1000×420): inputs → core → outputs.
const Y = [99, 173, 247, 321];
const wires = [
  ...Y.map((y) => `M240 ${y} C 380 ${y}, 360 210, 500 210`),
  ...Y.map((y) => `M760 ${y} C 620 ${y}, 640 210, 500 210`),
];

export default function Home() {
  const [mode, setMode] = useState<"image" | "text">("image");
  const [format, setFormat] = useState<Format>("square");
  const f = FORMATS[format];

  return (
    <>
      {/* S01 Hero */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="container hero__copy">
          <Reveal className="pill">
            <Sparkles size={14} aria-hidden="true" /> AI video maker for iPhone
          </Reveal>
          <Split as="h1" className="h1" lines={["Your ideas, in motion."]} />
          <Reveal as="p" className="lead" delay={150}>
            Sora V2 turns a written prompt or a photo into a short AI video, with templates, styles and three formats to start from.
          </Reveal>
          <Reveal className="btns" delay={250}>
            <Btn href={app.url}>Download on the App Store</Btn>
            <Btn href="#how" variant="ghost">
              See how it works <ArrowRight aria-hidden="true" />
            </Btn>
          </Reveal>
        </div>
        <div className="hero__stage">
          <div className="arc" aria-hidden="true" />
          <div className="horizon" aria-hidden="true" />
          <div className="hero__phones">
            <Phone src="/images/text-to-video.webp" alt="" className="phone--l" />
            <Phone src="/images/home.webp" alt="Sora V2 create screen with Image to Video selected" className="phone--main" eager />
            <Phone src="/images/templates.webp" alt="" className="phone--r" />
          </div>
        </div>
      </section>

      {/* S02 Template strip */}
      <div className="strip">
        <p className="strip__label">Start from a template in the app, or from a blank prompt</p>
        <div className="container strip__row">
          {templates.map((t) => (
            <span className="strip__item" key={t.name}>
              <img src={img(t.img)} alt="" width={30} height={30} loading="lazy" />
              {t.name}
            </span>
          ))}
        </div>
      </div>

      {/* S04 Modes */}
      <section className="section">
        <div className="container">
          <div className="head head--split">
            <div>
              <Reveal className="pill">Ways to create</Reveal>
              <Split className="h2" lines={["Start from a photo,", "a sentence or a template."]} />
            </div>
            <Reveal>
              <p className="lead">Each video starts on one screen. Pick how you want to begin, then tap Create Video.</p>
              <Link to="/app" className="textlink">See the app screen by screen <ArrowRight aria-hidden="true" /></Link>
            </Reveal>
          </div>
          <div className="rows">
            {modes.map((m) => (
              <Reveal className="row" key={m.title}>
                <div className="row__img">
                  <img src={img(m.img)} alt="" width={400} height={248} loading="lazy" />
                </div>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
                <span className="row__meta">{m.meta}</span>
                <Link to="/app" className="circle" aria-label={`${m.title} in the app`}>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S03 Features */}
      <section className="section section--tight">
        <div className="container">
          <div className="head center">
            <Reveal className="pill">What’s inside</Reveal>
            <Split className="h2" lines={["Small tools that make", "every video easier."]} />
            <Reveal as="p" className="lead">
              Around the two ways to create sit the details: styles, formats, another take, and a library that keeps every result on your phone.
            </Reveal>
          </div>
          <Reveal className="fgrid">
            {features.map((x) => (
              <div className="fcell" key={x.title}>
                <span className="ficon"><Icon name={x.icon} /></span>
                <h3 className="h3">{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* S05 Flow */}
      <section className="section flowsec" id="how">
        <div className="gridbg" aria-hidden="true" />
        <div className="container">
          <div className="head center">
            <Reveal className="pill">How it works</Reveal>
            <Split className="h2" lines={["From prompt to video"]} />
            <Reveal as="p" className="lead">
              Words, a photo or a template go in. A finished clip comes out and stays in your History until you save, share or delete it.
            </Reveal>
          </div>
          <Reveal className="flow">
            <div className="flow__in">
              <svg className="wires" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
                {wires.map((d, i) => (
                  <g key={i}>
                    <path d={d} vectorEffect="non-scaling-stroke" />
                    <path d={d} className="run" style={{ animationDelay: `${(i % 4) * 0.6}s` }} vectorEffect="non-scaling-stroke" />
                  </g>
                ))}
              </svg>
              <ul className="flow__col" aria-label="What you start from">
                {flow.inputs.map((n) => (
                  <li className="node" key={n.label}><span className="ic"><Icon name={n.icon} /></span>{n.label}</li>
                ))}
              </ul>
              <div className="flow__core">
                <img src={img("/images/mascot.webp")} alt="" width={76} height={76} loading="lazy" />
                Sora V2
              </div>
              <ul className="flow__col" aria-label="Where the video goes">
                {flow.outputs.map((n) => (
                  <li className="node" key={n.label}><span className="ic"><Icon name={n.icon} /></span>{n.label}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="facts">
            {facts.map((x, i) => (
              <Reveal className="fact" key={x.label} delay={i * 80}>
                <b>{x.n}</b>
                <span>{x.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S06 Shape it (interactive) */}
      <section className="section">
        <div className="container">
          <Reveal className="shape">
            <div className="shape__in">
              <div className="shape__ctl">
                <span className="pill" style={{ justifySelf: "start" }}>Try it here</span>
                <Split className="h2" lines={["Choose how it starts", "and how it’s framed."]} />
                <div className="ctl">
                  <div className="ctl__label"><span id="lbl-mode">Mode</span><em>{mode === "image" ? "Image to Video" : "Text to Video"}</em></div>
                  <div className="seg" role="group" aria-labelledby="lbl-mode">
                    <button aria-pressed={mode === "image"} onClick={() => setMode("image")}>Image to Video</button>
                    <button aria-pressed={mode === "text"} onClick={() => setMode("text")}>Text to Video</button>
                  </div>
                </div>
                <div className="ctl">
                  <div className="ctl__label"><span id="lbl-format">Format</span><em>{f.label}</em></div>
                  <div className="seg" role="group" aria-labelledby="lbl-format">
                    {(Object.keys(FORMATS) as Format[]).map((k) => (
                      <button key={k} aria-pressed={format === k} onClick={() => setFormat(k)}>{FORMATS[k].label}</button>
                    ))}
                  </div>
                </div>
                <p className="shape__note">In the app, the mode switch sits at the top of the create screen and the format button right under the prompt.</p>
              </div>
              <div className="shape__view">
                <div className="tabs__phone shape__phone">
                  <div className="phone phone--fade">
                    <img src={img("/images/home.webp")} alt="Image to Video mode" className={mode === "image" ? "is-on" : ""} loading="lazy" />
                    <img src={img("/images/text-to-video.webp")} alt="Text to Video mode" className={mode === "text" ? "is-on" : ""} loading="lazy" />
                  </div>
                </div>
                <div className="preview">
                  <div className="preview__box">
                    <div className="preview__frame" style={{ ["--w" as string]: f.w, ["--h" as string]: f.h }}>
                      <img src={img(mode === "image" ? "/images/tpl-florist.webp" : "/images/tpl-croc.webp")} alt="" loading="lazy" />
                    </div>
                  </div>
                  <span className="preview__cap">{f.label}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* S07 Steps */}
      <section className="section">
        <div className="container">
          <div className="head center">
            <Reveal className="pill">Getting started</Reveal>
            <Split className="h2" lines={["From idea to video", "in four steps."]} />
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <Reveal className="step" key={s.title} delay={i * 90}>
                <span className="tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S08 Privacy */}
      <section className="section">
        <div className="container split2">
          <div>
            <Reveal className="pill">Privacy</Reveal>
            <Split className="h2" lines={["Your library stays", "on your iPhone."]} />
            <ul className="checks">
              {privacyPoints.map((p) => (
                <li key={p}><Check aria-hidden="true" />{p}</li>
              ))}
            </ul>
            <Btn to="/privacy" variant="ghost">Read the Privacy Policy</Btn>
          </div>
          <Reveal className="orbit" aria-hidden="true">
            <span className="orbit__ring" />
            <span className="orbit__ring" />
            <span className="orbit__ring" />
            <span className="orbit__clip"><span className="orbit__sweep" /></span>
            <span className="orbit__core"><img src={img("/images/mascot.webp")} alt="" loading="lazy" /></span>
            {[
              ["library", 50, 0],
              ["heart", 93, 25],
              ["download", 93, 75],
              ["share", 50, 100],
              ["image", 7, 75],
              ["camera", 7, 25],
            ].map(([n, x, y]) => (
              <span key={n as string} className="orbit__node" style={{ left: `${x}%`, top: `${y}%` }}><Icon name={n as string} /></span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* S09 Gallery */}
      <section className="section" style={{ overflow: "hidden" }}>
        <div className="container head center">
          <Reveal className="pill">Templates</Reveal>
          <Split className="h2" lines={["Ideas waiting for a tap"]} />
          <Reveal as="p" className="lead">A few of the templates in the app. Tap + on any of them to start your own version.</Reveal>
        </div>
        <div className="gallery" aria-label="Template previews from the app" role="img">
          {gallery.map((row, r) => (
            <div className="gallery__row" key={r}>
              {row.map((g) => (
                <figure className="gcard" key={g}>
                  <img src={img(g)} alt="" loading="lazy" />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* S10 FAQ */}
      <section className="section">
        <div className="container faqsplit">
          <div>
            <Reveal className="pill">FAQ</Reveal>
            <Split className="h2" lines={["Questions,", "answered."]} />
            <Reveal as="p" className="lead">The short version. Photos, the library and privacy are covered on the Support page.</Reveal>
            <Link to="/support" className="textlink">All questions <ArrowRight aria-hidden="true" /></Link>
          </div>
          <Reveal>
            <Accordion items={homeFaq.map((i) => faq[i])} />
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
