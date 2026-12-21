# Persona UI

Loud, angular React components in red, black and white. You copy the source into your project with the shadcn CLI, and it's yours to change.

![Persona UI's component menu, with the stat star open](docs/persona-ui.jpg)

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

| Name | Import | What it does |
| --- | --- | --- |
| `ransom-text` | `RansomText` | Turns a string into cut-out letters |
| `slash-menu` | `SlashMenu` | Menu with a blade that cuts to the current item |
| `button` | `PersonaButton` | Torn slab that spikes on hover and focus |
| `calling-card` | `CallingCard` | Dialog thrown onto the table |
| `speech-box` | `SpeechBox` | Typed dialogue, one line at a time |
| `finisher` | `Finisher` | Full-screen splash for a big moment |
| `stat-star` | `StatStar` | Radar chart with teeth |
| `wipe` | `wipe` | Runs a state update behind a star-shaped page wipe |

```tsx
import { SlashMenu } from "@/components/persona/slash-menu";

<SlashMenu
  aria-label="Main menu"
  items={[{ id: "vault", label: "Vault" }, { id: "escape", label: "Escape" }]}
  value={current}
  onSelect={setCurrent}
/>;
```

Props are typed and commented in each file.

## Change the look

Every colour, font and easing is a CSS variable in `persona.css`:

```css
:root {
  --persona-red: #0047ff;
}
```

## Accessibility

- The menu and dialog work from the keyboard.
- Screen readers get the plain text, not the cut-up letters.
- With reduced motion turned on, components appear without animating.

## Work on it

```sh
npm install
npm run dev
npm test
npm run build
```

Components live in `registry/persona`. `registry.json` lists the files each one installs.

## Licence

Code is [MIT](LICENSE). Fonts come from Fontsource under the SIL Open Font License.

This is an unofficial fan-inspired project. It isn't affiliated with or endorsed by Atlus or Sega, and contains no game assets. The magpie is original.
