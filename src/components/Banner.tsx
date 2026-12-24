import { focus } from "../data/focus";
import { site } from "../data/site";
import { Marquee } from "./ui";

/** Thin lime strip at the very top. */
export default function Banner() {
  return (
    <div aria-hidden className="flex h-8 items-center overflow-hidden bg-lime">
      <Marquee items={[`Portfolio ${site.year}`, site.fullName, focus.title]} speed={40} separator="✦" className="label" />
    </div>
  );
}
