import { app } from "../content/site";
import { img } from "../utils/img";
import Btn from "./Btn";
import Split from "./Split";

export default function Cta() {
  return (
    <section className="cta">
      <div className="gridbg" aria-hidden="true" />
      <div className="container cta__in">
        <img className="cta__icon" src={img("/images/app-icon.png")} alt="" width={92} height={92} loading="lazy" />
        <Split className="h2" lines={["Put your ideas in motion."]} />
        <p className="lead">Write a prompt or pick a photo, and Sora V2 turns it into a short video on your iPhone.</p>
        <div className="btns">
          <Btn href={app.url}>Download on the App Store</Btn>
          <Btn to="/contact" variant="ghost">Contact us</Btn>
        </div>
      </div>
    </section>
  );
}
