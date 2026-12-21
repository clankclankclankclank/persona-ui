# Persona UI

40 loud, angular React components in three themes. You copy the source into your project with the shadcn CLI, and it's yours to change.

![The Persona UI overview page in red](docs/persona-ui.jpg)

**[Try them live](https://clankclankclankclank.github.io/persona-ui/)**

## Install

You need React 19 and a project set up with `npx shadcn@latest init`. Then add everything:

```sh
npx shadcn@latest add https://clankclankclankclank.github.io/persona-ui/r/persona-all.json
```

Or add one component, using a name from the table:

```sh
npx shadcn@latest add https://clankclankclankclank.github.io/persona-ui/r/persona-slash-menu.json
```

Files land in `components/persona`.

## Components

### Inputs

| Name | What it does |
| --- | --- |
| `button` | A torn slab that bares its spikes on hover and focus. |
| `checkbox` | A box that gets ticked with a slash. |
| `input` | Text field and text area, with a hint or an error underneath. |
| `radio-group` | Pick one. The star marks your choice. |
| `segmented-control` | Pick one of a few, side by side. |
| `select` | The browser's own dropdown in a torn frame. |
| `slider` | A wedge that gets louder to the right. |
| `switch` | On or off, thrown like a breaker. |
| `toggle-group` | Pick any number of a few. |

### Display

| Name | What it does |
| --- | --- |
| `accordion` | Stacked strips that open to show more. |
| `alert` | A message that matters, in two volumes. |
| `badge` | A small crooked label. |
| `card` | A torn panel with a title strip. Three tones. |
| `chat-log` | A group chat strung together with a crooked line. |
| `date-card` | Today's date, the weather and the part of the day. |
| `ransom-text` | Turns any string into cut-out letters. The same text and seed always cut the same way. |
| `speech-box` | Typed dialogue, one line at a time. |
| `stat-tile` | One number, said loudly. |
| `table` | Rows cut from paper strips. |

### Overlay

| Name | What it does |
| --- | --- |
| `calling-card` | A dialog thrown onto the table. |
| `confirm` | A calling card that asks before doing something you can't undo. |
| `cut-in` | A strip of glaring eyes that slashes across the screen. |
| `finisher` | A full-screen splash for the big moment. |
| `popover` | Extra detail that pops out of a button. |
| `toast` | A quick message that slides in and leaves by itself. |
| `tooltip` | A hint on hover and focus. |
| `wipe` | Swaps the page behind a growing star. Wrap any state update in it. |

### Navigation

| Name | What it does |
| --- | --- |
| `breadcrumb` | Where you are, split by slashes. |
| `pagination` | Page numbers with the current one torn out. |
| `slash-menu` | A list with a blade that cuts to the item you're on. |
| `tabs` | Slanted tabs over a paper panel. |

### Data

| Name | What it does |
| --- | --- |
| `alert-gauge` | A half-dial of spikes that fills as things get worse. |
| `bar-chart` | Torn bars, with one picked out. |
| `countdown` | Time running out, one tile per digit. |
| `line-chart` | One sharp line over time. |
| `meter` | A count shown in slanted notches. |
| `party-bar` | One party member: face, health and spirit. |
| `progress` | How far along something is, or just that it's moving. |
| `rank` | A bond that grows one star at a time. |
| `stat-star` | A radar chart with teeth. It reshapes when the numbers change. |

```tsx
import { SlashMenu } from "@/components/persona/slash-menu";

<SlashMenu
  aria-label="Main menu"
  items={[{ id: "vault", label: "Vault" }, { id: "escape", label: "Escape" }]}
  value={current}
  onSelect={setCurrent}
/>;
```

The site has a live preview, the code and a list of props for each one.

## Themes

Red is the default. Set `blue` or `yellow` on any element, and everything inside follows:

```html
<html data-persona-theme="blue">
```

To make your own, copy one of the theme blocks in `persona.css` and change its colours.

## Accessibility

- Every control works from the keyboard.
- Screen readers get the plain text, not the cut-up letters.
- With reduced motion turned on, components appear without animating.

## Work on it

```sh
npm install
npm run dev
npm test
npm run build
```

Components live in `registry/persona`, and each has a demo in `src/demos`. `registry.json` lists the files each one installs. The site reads its props tables from the source.

## Licence

Code is [MIT](LICENSE). Fonts come from Fontsource under the SIL Open Font License.

This is an unofficial fan-inspired project. It isn't affiliated with or endorsed by Atlus or Sega, and contains no game assets. The magpie is original.
