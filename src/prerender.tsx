import { renderToStaticMarkup } from "react-dom/server";
import Top from "./components/Top";

/** First screen as plain HTML, used by scripts/prerender.mjs. */
export const render = () => renderToStaticMarkup(<Top />);
