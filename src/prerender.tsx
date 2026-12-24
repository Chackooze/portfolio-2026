import { renderToStaticMarkup } from "react-dom/server";
import Banner from "./components/Banner";
import Hero from "./components/Hero";
import Nav from "./components/Nav";

/**
 * First screen as plain HTML (see scripts/prerender.mjs), so visitors can read it
 * before any JavaScript has loaded. App.tsx then draws the same thing over it:
 * keep this in step with the top of App.tsx.
 */
export const render = () =>
  renderToStaticMarkup(
    <div>
      <Banner />
      <Nav />
      <main>
        <Hero />
      </main>
    </div>,
  );
