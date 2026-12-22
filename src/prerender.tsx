import { renderToString } from "react-dom/server";
import { App } from "./app";
import { pages } from "./route";

/** Each page's address, title, description and finished HTML. */
export const render = () => pages.map((page) => ({ ...page, html: renderToString(<App path={page.path} />) }));
