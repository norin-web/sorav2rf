import { useState } from "react";
import { app, appScreens } from "../content/site";
import { img } from "../utils/img";
import Btn from "../components/Btn";
import Phone from "../components/Phone";
import Reveal from "../components/Reveal";
import Split from "../components/Split";
import Cta from "../components/Cta";

const reel = [
  { img: "/images/home.webp", cap: "Create" },
  { img: "/images/templates.webp", cap: "Templates" },
  { img: "/images/generating.webp", cap: "Generating" },
  { img: "/images/result.webp", cap: "Result" },
  { img: "/images/history.webp", cap: "History" },
];

export default function OurApp() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <section className="phero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="container phero__in">
          <Reveal className="pill">The app</Reveal>
          <Split as="h1" className="h1" lines={["Sora V2,", "screen by screen."]} />
          <Reveal as="p" className="lead">A create screen, a template library, a result player and a history of everything you’ve made. That’s the whole app.</Reveal>
          <Reveal className="btns"><Btn href={app.url}>Download on the App Store</Btn></Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container reel">
          {reel.map((r, i) => (
            <Reveal as="figure" key={r.cap} delay={i * 70}>
              <Phone src={r.img} alt={`${r.cap} screen`} eager={i < 3} />
              <figcaption>{r.cap}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <Reveal className="pill">Inside the flow</Reveal>
            <Split className="h2" lines={["What happens", "after you tap Create."]} />
          </div>
          <div className="tabs">
            <div className="tabs__list" role="tablist" aria-label="App screens">
              {appScreens.map((s, i) => (
                <button key={s.title} role="tab" id={`tab-${i}`} aria-selected={tab === i} aria-controls="tab-phone" className="tab" onClick={() => setTab(i)}>
                  <span className="tab__t">{s.title}</span>
                  <span className="tab__d"><span>{s.text}</span></span>
                </button>
              ))}
            </div>
            <div className="tabs__phone" id="tab-phone" role="tabpanel" aria-labelledby={`tab-${tab}`}>
              <div className="phone phone--fade">
                {appScreens.map((s, i) => (
                  <img key={s.img} src={img(s.img)} alt={i === tab ? `${s.title} screen` : ""} className={i === tab ? "is-on" : ""} loading="lazy" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
