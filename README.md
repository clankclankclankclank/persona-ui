# Persona UI

86 loud, angular React components in three themes. You copy the source into your project with the shadcn CLI, and it's yours to change.

![The Persona UI overview page in red](public/preview.jpg)

**[Try them live](https://persona-components.pages.dev/)**

## Install

You need React 19 and a project set up with `npx shadcn@latest init`. Then add everything:

```sh
npx shadcn@latest add https://persona-components.pages.dev/r/persona-all.json
```

Or add one component, using a name from the table:

```sh
npx shadcn@latest add https://persona-components.pages.dev/r/persona-slash-menu.json
```

Files land in `components/persona`.

## Components

### Showpieces

| Name | What it does |
| --- | --- |
| `sticker-board` | Drag labels and tap to rotate them. |
| `wanted-poster` | Unmask a suspect on a torn reward notice. |
| `dialogue-engine` | Type out a branching conversation. |
| `radial-inventory` | Select gear from a ring to inspect its effect. |
| `skill-tree` | Unlock branching abilities in prerequisite order. |
| `scene-transition` | Cut between scenes through a jagged shutter. |
| `arcana-card` | Six tarot cards with foil, and a hand to fan them out in. |
| `combo-counter` | A combo count that lands harder every hit and then drains. |
| `command-wheel` | A battle menu that spins to face your pick. |
| `day-roll` | A calendar that slashes to the next day, weather and all. |
| `dossier` | One character on one sheet: level, weaknesses, stats and skills. |
| `pause-menu` | The whole-screen menu: words thrown at the wall, and a blade that cuts to the one you are on. |
| `results` | The screen after the fight: what you took, who grew and what is in the bag. |
| `roster` | The whole party in slices, with five animal masks to put on them. |
| `route-map` | A transit map with running trains and a marker that takes the shortest way. |
| `save-slots` | Pick a file to load. The one you are on slides out of the stack. |
| `shop-counter` | A list to buy from, with quantities, a budget and a pushy display. |
| `turntable` | Now playing: a spinning record and the music as spikes. |
| `verdict` | A public poll where the split swings to the result. |

### Text effects

| Name | What it does |
| --- | --- |
| `impact-typography` | Stagger a headline into place with a hard landing. |
| `dot-text` | Type printed in halftone, with ink that pools under the pointer. |
| `ransom-text` | Turns any string into cut-out letters. The same text and seed always cut the same way. |
| `redacted` | Words under black tape. Click to tear it off. |
| `shout` | Lines slammed onto the page at full width, echoes still ringing. |
| `slash-text` | Words cut in half by a blade. They hold for a beat, then slide apart. |

### Backgrounds

| Name | What it does |
| --- | --- |
| `broken-glass` | A pane that shatters from wherever you click. |
| `ink-field` | Wet ink that breaks into halftone and runs from the pointer. |
| `night-city` | A paper-cut skyline sliding past, with a moon and the last train. |
| `speed-lines` | Comic-book focus lines, redrawn by hand, that turn to the pointer. |
| `star-tunnel` | An endless fall through paper stars. |

### Images & galleries

| Name | What it does |
| --- | --- |
| `blade-compare` | Before and after, cut along a blade you can drag. |
| `evidence-board` | Pinned photos and string. Drag one and the string follows. |
| `halftone-photo` | A photo in ink dots on coloured paper, with a star that shows the original. |
| `slash-slides` | A slideshow that changes in slanted strips. |

### Interface

| Name | What it does |
| --- | --- |
| `command-palette` | Type a few letters and run any command. |
| `hold-button` | Burns across while you hold it, then goes off. |
| `objectives` | What to do next, with what's done slashed out. |
| `reply-choices` | Dialogue answers that grow and spike as you move through them. |

### 3D & tactile

| Name | What it does |
| --- | --- |
| `card-toss` | A pile of cards to flick left or right. |
| `keypad` | Deep keys on a tilted board that sink when you hit them. |
| `prism-menu` | A heavy bar with a menu item on every side. |
| `safe-dial` | A safe with a dial you can crack, and a door that swings open. |

### Cursors

| Name | What it does |
| --- | --- |
| `blade-trail` | A pointer that cuts the page as it moves and stabs when you click. |
| `flashlight` | A beam that shows what's hidden in the dark. |
| `lock-on` | A sight that snaps on to whatever you're about to click. |

### Inputs

| Name | What it does |
| --- | --- |
| `button` | A torn slab that bares its spikes on hover and focus. |
| `checkbox` | A box that gets ticked with a slash and a stripe of ink. |
| `input` | Text field and text area, with a hint or an error underneath. |
| `radio-group` | Pick one. Your choice steps forward on its own slab. |
| `segmented-control` | Pick one of a few. The pick gets slapped down on a second sheet. |
| `select` | The browser's own dropdown in a torn frame. |
| `slider` | A row of blades that gets louder to the right. |
| `switch` | On or off, thrown like a breaker. |
| `toggle-group` | Pick any number of a few, each with a star. |

### Display

| Name | What it does |
| --- | --- |
| `accordion` | Torn strips that open to a hanging sheet. |
| `alert` | A message that matters, in two volumes. |
| `badge` | A small crooked label. |
| `card` | A torn panel with a title strip. Three tones. |
| `chat-log` | A group chat strung together by a black ribbon, with faces and a typing bubble. |
| `loader` | A spinning star with a face in it, for when things take a while. |
| `speech-box` | Typed dialogue, one line at a time. |
| `stat-tile` | One number, said loudly. |
| `table` | Rows cut from paper strips. A slash runs across the one you are on. |

### Overlay

| Name | What it does |
| --- | --- |
| `achievement-toast` | Announce a milestone with a timed burst. |
| `calling-card` | A dialog thrown onto the table. |
| `confirm` | A calling card that asks before doing something you can't undo. |
| `cut-in` | A strip of glaring eyes that slashes across the screen. |
| `finisher` | The crew slams in, the screen tears and the title lands. |
| `popover` | Extra detail that swings out of a button. |
| `toast` | A quick message with a face on it. It slides in and leaves by itself. |
| `tooltip` | A torn hint on hover and focus. |
| `wipe` | Swaps the page behind a growing star. Wrap any state update in it. |

### Navigation

| Name | What it does |
| --- | --- |
| `timeline-scrubber` | Scrub through a sequence of comic panels. |
| `breadcrumb` | Where you are, as torn arrows. |
| `pagination` | Page numbers with the current one bursting out. |
| `slash-menu` | A list with a blade that cuts to the item you're on. |
| `tabs` | Slanted tabs over a paper panel. |

### Data

| Name | What it does |
| --- | --- |
| `audio-visualizer` | Render live analyser bins or a simulated beat. |
| `alert-gauge` | A half-dial of spikes that fills as things get worse. |
| `bar-chart` | Torn towers, with the winner in the spotlight. |
| `countdown` | Time running out, one flip card per digit. |
| `line-chart` | A line cut out of halftone, with a blade you drag to read any point. |
| `party-bar` | One party member: mask, health and spirit, with a hit you can see. |
| `progress` | A bar with a torn edge, or a row of blades you can count. |
| `rank` | A bond that grows one star at a time and gets stamped when it does. |
| `stat-star` | A radar chart with teeth. It reshapes when the numbers change. |

## Optional sound

The base registry includes `PersonaProvider`. Sound is off by default. Enable it after a visitor opts in. A click starts the Web Audio context and subsequent hovers play short ticks. Use `data-sound="unlock"` or `data-sound="impact"` on a button for a different cue.

```tsx
import { PersonaProvider } from "@/components/persona/sound";

<PersonaProvider sound={enabled} volume={0.2} tones={{ select: 440 }}>
  <button data-sound="unlock">Unlock</button>
</PersonaProvider>
```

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

Persona UI's code is [MIT](LICENSE). Fonts come from Fontsource under the SIL Open Font License.

The website uses two pieces adapted from [React Bits](https://reactbits.dev): the scrolling tape and the click shards, in `src/bits`. They are under React Bits' own licence (MIT + Commons Clause, see [`src/bits/LICENSE.md`](src/bits/LICENSE.md)), not MIT, and are not part of what the CLI installs. Nothing in `registry/` uses them, and a test keeps it that way.

This is an unofficial fan-inspired project. It isn't affiliated with or endorsed by Atlus or Sega, and contains no game assets. The magpie is original.
