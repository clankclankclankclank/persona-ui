import { catalog } from "./catalog";

/** Every page on the site, with what search engines show for it. */
export const pages = [
  { path: "/", title: "Persona UI: loud React components for shadcn", about: "Loud, angular React components in red, black and white. Copy them in with the shadcn CLI." },
  { path: "/components", title: "React components · Persona UI", about: `${catalog.length} loud, angular React components: menus, text effects, backgrounds, cursors, inputs and charts. Each has a live preview, code and props.` },
  { path: "/blocks", title: "Blocks · Persona UI", about: "Whole game-style screens in React, put together from Persona UI components. Copy the code and make them yours." },
  { path: "/docs", title: "Docs · Persona UI", about: "Install Persona UI with the shadcn CLI or by hand, pick a theme, or make your own." },
  ...catalog.map((entry) => ({ path: `/components/${entry.id}`, title: `${entry.title} React component · Persona UI`, about: `${entry.about} A React component you copy in with the shadcn CLI. Live preview, code and props.` })),
];

/** Goes to a page without reloading. */
export function go(path: string) {
  if (path === location.pathname) return;
  history.pushState(null, "", path);
  dispatchEvent(new PopStateEvent("popstate"));
}

/** Lets plain links work like `go`. New tabs, downloads and other sites are left to the browser. */
export function followLinks(event: MouseEvent) {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='/']");
  if (!link || link.target || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  go(link.pathname);
}
