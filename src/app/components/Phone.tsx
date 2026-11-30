import { img } from "../utils/img";

/** Clean phone bezel around a real app screen, no plate, no tilt. */
export default function Phone({ src, alt, className = "", eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <img src={img(src)} alt={alt} width={760} height={1651} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
