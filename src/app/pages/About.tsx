import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { principles, site } from "../content/site";
import Reveal from "../components/Reveal";
import Split from "../components/Split";
import Icon from "../components/Icon";
import Cta from "../components/Cta";
import Phone from "../components/Phone";

export default function About() {
  return (
    <>
      <section className="phero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container phero__in">
          <Reveal className="pill">About</Reveal>
          <Split as="h1" className="h1" lines={["A small app", "for big ideas."]} />
          <Reveal as="p" className="lead">Sora V2 is made by {site.operator}, a company based in Zagreb, Croatia.</Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container about">
          <div className="prose">
            <Reveal as="p">
              We wanted making a video to feel as quick as writing a message. You describe a scene or pick a photo, choose a format, and the app does the rest: no editing timeline, no account, no setup.
            </Reveal>
            <Reveal as="p">
              The app stays deliberately simple: one screen to create, a set of templates when you need a nudge, and a History that lives on your iPhone.
            </Reveal>
          </div>
          <Reveal><Phone src="/images/templates.webp" alt="Templates screen in Sora V2" /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <Reveal className="pill">How we build it</Reveal>
            <Split className="h2" lines={["Three things", "we keep true."]} />
          </div>
          <Reveal className="prows">
            {principles.map((p) => (
              <div className="prow" key={p.title}>
                <span className="ficon"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </Reveal>
          <Link to="/privacy" className="textlink">How information is handled <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="company">
            <div><span>Company</span><b>{site.operator}</b></div>
            <div><span>Address</span><b>{site.address}</b></div>
            <div><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
