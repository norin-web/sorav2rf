import { useEffect, useRef } from "react";
import { img } from "../utils/img";

/** Looping space footage behind the home hero; stays on the poster for reduced motion. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
    }
  }, []);
  return (
    <div className="hero__video" aria-hidden="true">
      <video ref={ref} autoPlay muted loop playsInline preload="auto" poster={img("/images/hero-space.webp")}>
        <source src={img("/images/hero-space.mp4")} type="video/mp4" />
      </video>
    </div>
  );
}
