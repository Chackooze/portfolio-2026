import { hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./index.css";

// The first screen is already in the page (scripts/prerender.mjs): take it over instead of drawing it again.
hydrateRoot(document.getElementById("root")!, <App />);
