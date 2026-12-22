# Persona UI

<a href="https://persona-components.pages.dev/"><img src="docs/media/hero.gif" alt="The Persona UI title lands letter by letter, then a pair of eyes slashes across the screen and the crew slams in" width="100%"></a>

86 loud, angular React components in three themes. You copy the source into your project with the shadcn CLI, and it's yours to change.

**[Try them live](https://persona-components.pages.dev/)** or go straight to the [components](https://persona-components.pages.dev/components), [full screens](https://persona-components.pages.dev/blocks) and [docs](https://persona-components.pages.dev/docs).

<a href="https://persona-components.pages.dev/components/pause-menu"><img src="docs/media/pause-menu.gif" alt="Pause menu: a blade cuts to each item" width="49%"></a>
<a href="https://persona-components.pages.dev/components/roster"><img src="docs/media/roster.gif" alt="Roster: the party in slices, with animal masks" width="49%"></a>
<a href="https://persona-components.pages.dev/components/arcana-card"><img src="docs/media/arcana-card.gif" alt="Arcana cards: a hand of tarot cards that fans open" width="49%"></a>
<a href="https://persona-components.pages.dev/components/command-wheel"><img src="docs/media/command-wheel.gif" alt="Command wheel: a battle menu that spins to your pick" width="49%"></a>
<a href="https://persona-components.pages.dev/components/broken-glass"><img src="docs/media/broken-glass.gif" alt="Broken glass: a pane that shatters where you click" width="49%"></a>
<a href="https://persona-components.pages.dev/components/speed-lines"><img src="docs/media/speed-lines.gif" alt="Speed lines: comic-book focus lines" width="49%"></a>
<a href="https://persona-components.pages.dev/components/day-roll"><img src="docs/media/day-roll.gif" alt="Day roll: a calendar that slashes to the next day" width="49%"></a>
<a href="https://persona-components.pages.dev/components/turntable"><img src="docs/media/turntable.gif" alt="Turntable: a spinning record with the music as spikes" width="49%"></a>

These are recordings of the real components. Click one to play with it and copy its code.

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

## All 86 components

Open a group, then pick a name to try it.

<details>
<summary><b>Showpieces</b> (19)</summary>

| Name | What it does |
| --- | --- |
| [`sticker-board`](https://persona-components.pages.dev/components/sticker-board) | Drag labels and tap to rotate them. |
| [`wanted-poster`](https://persona-components.pages.dev/components/wanted-poster) | Unmask a suspect on a torn reward notice. |
| [`dialogue-engine`](https://persona-components.pages.dev/components/dialogue-engine) | Type out a branching conversation. |
| [`radial-inventory`](https://persona-components.pages.dev/components/radial-inventory) | Select gear from a ring to inspect its effect. |
| [`skill-tree`](https://persona-components.pages.dev/components/skill-tree) | Unlock branching abilities in prerequisite order. |
| [`scene-transition`](https://persona-components.pages.dev/components/scene-transition) | Cut between scenes through a jagged shutter. |
| [`arcana-card`](https://persona-components.pages.dev/components/arcana-card) | Six tarot cards with foil, and a hand to fan them out in. |
| [`combo-counter`](https://persona-components.pages.dev/components/combo-counter) | A combo count that lands harder every hit and then drains. |
| [`command-wheel`](https://persona-components.pages.dev/components/command-wheel) | A battle menu that spins to face your pick. |
| [`day-roll`](https://persona-components.pages.dev/components/day-roll) | A calendar that slashes to the next day, weather and all. |
| [`dossier`](https://persona-components.pages.dev/components/dossier) | One character on one sheet: level, weaknesses, stats and skills. |
| [`pause-menu`](https://persona-components.pages.dev/components/pause-menu) | The whole-screen menu: words thrown at the wall, and a blade that cuts to the one you are on. |
| [`results`](https://persona-components.pages.dev/components/results) | The screen after the fight: what you took, who grew and what is in the bag. |
| [`roster`](https://persona-components.pages.dev/components/roster) | The whole party in slices, with five animal masks to put on them. |
| [`route-map`](https://persona-components.pages.dev/components/route-map) | A transit map with running trains and a marker that takes the shortest way. |
| [`save-slots`](https://persona-components.pages.dev/components/save-slots) | Pick a file to load. The one you are on slides out of the stack. |
| [`shop-counter`](https://persona-components.pages.dev/components/shop-counter) | A list to buy from, with quantities, a budget and a pushy display. |
| [`turntable`](https://persona-components.pages.dev/components/turntable) | Now playing: a spinning record and the music as spikes. |
| [`verdict`](https://persona-components.pages.dev/components/verdict) | A public poll where the split swings to the result. |

</details>
<details>
<summary><b>Text effects</b> (6)</summary>

| Name | What it does |
| --- | --- |
| [`impact-typography`](https://persona-components.pages.dev/components/impact-typography) | Stagger a headline into place with a hard landing. |
| [`dot-text`](https://persona-components.pages.dev/components/dot-text) | Type printed in halftone, with ink that pools under the pointer. |
| [`ransom-text`](https://persona-components.pages.dev/components/ransom-text) | Turns any string into cut-out letters. The same text and seed always cut the same way. |
| [`redacted`](https://persona-components.pages.dev/components/redacted) | Words under black tape. Click to tear it off. |
| [`shout`](https://persona-components.pages.dev/components/shout) | Lines slammed onto the page at full width, echoes still ringing. |
| [`slash-text`](https://persona-components.pages.dev/components/slash-text) | Words cut in half by a blade. They hold for a beat, then slide apart. |

</details>
<details>
<summary><b>Backgrounds</b> (5)</summary>

| Name | What it does |
| --- | --- |
| [`broken-glass`](https://persona-components.pages.dev/components/broken-glass) | A pane that shatters from wherever you click. |
| [`ink-field`](https://persona-components.pages.dev/components/ink-field) | Wet ink that breaks into halftone and runs from the pointer. |
| [`night-city`](https://persona-components.pages.dev/components/night-city) | A paper-cut skyline sliding past, with a moon and the last train. |
| [`speed-lines`](https://persona-components.pages.dev/components/speed-lines) | Comic-book focus lines, redrawn by hand, that turn to the pointer. |
| [`star-tunnel`](https://persona-components.pages.dev/components/star-tunnel) | An endless fall through paper stars. |

</details>
<details>
<summary><b>Images &amp; galleries</b> (4)</summary>

| Name | What it does |
| --- | --- |
| [`blade-compare`](https://persona-components.pages.dev/components/blade-compare) | Before and after, cut along a blade you can drag. |
| [`evidence-board`](https://persona-components.pages.dev/components/evidence-board) | Pinned photos and string. Drag one and the string follows. |
| [`halftone-photo`](https://persona-components.pages.dev/components/halftone-photo) | A photo in ink dots on coloured paper, with a star that shows the original. |
| [`slash-slides`](https://persona-components.pages.dev/components/slash-slides) | A slideshow that changes in slanted strips. |

</details>
<details>
<summary><b>Interface</b> (4)</summary>

| Name | What it does |
| --- | --- |
| [`command-palette`](https://persona-components.pages.dev/components/command-palette) | Type a few letters and run any command. |
| [`hold-button`](https://persona-components.pages.dev/components/hold-button) | Burns across while you hold it, then goes off. |
| [`objectives`](https://persona-components.pages.dev/components/objectives) | What to do next, with what's done slashed out. |
| [`reply-choices`](https://persona-components.pages.dev/components/reply-choices) | Dialogue answers that grow and spike as you move through them. |

</details>
<details>
<summary><b>3D &amp; tactile</b> (4)</summary>

| Name | What it does |
| --- | --- |
| [`card-toss`](https://persona-components.pages.dev/components/card-toss) | A pile of cards to flick left or right. |
| [`keypad`](https://persona-components.pages.dev/components/keypad) | Deep keys on a tilted board that sink when you hit them. |
| [`prism-menu`](https://persona-components.pages.dev/components/prism-menu) | A heavy bar with a menu item on every side. |
| [`safe-dial`](https://persona-components.pages.dev/components/safe-dial) | A safe with a dial you can crack, and a door that swings open. |

</details>
<details>
<summary><b>Cursors</b> (3)</summary>

| Name | What it does |
| --- | --- |
| [`blade-trail`](https://persona-components.pages.dev/components/blade-trail) | A pointer that cuts the page as it moves and stabs when you click. |
| [`flashlight`](https://persona-components.pages.dev/components/flashlight) | A beam that shows what's hidden in the dark. |
| [`lock-on`](https://persona-components.pages.dev/components/lock-on) | A sight that snaps on to whatever you're about to click. |

</details>
<details>
<summary><b>Inputs</b> (9)</summary>

| Name | What it does |
| --- | --- |
| [`button`](https://persona-components.pages.dev/components/button) | A torn slab that bares its spikes on hover and focus. |
| [`checkbox`](https://persona-components.pages.dev/components/checkbox) | A box that gets ticked with a slash and a stripe of ink. |
| [`input`](https://persona-components.pages.dev/components/input) | Text field and text area, with a hint or an error underneath. |
| [`radio-group`](https://persona-components.pages.dev/components/radio-group) | Pick one. Your choice steps forward on its own slab. |
| [`segmented-control`](https://persona-components.pages.dev/components/segmented-control) | Pick one of a few. The pick gets slapped down on a second sheet. |
| [`select`](https://persona-components.pages.dev/components/select) | The browser's own dropdown in a torn frame. |
| [`slider`](https://persona-components.pages.dev/components/slider) | A row of blades that gets louder to the right. |
| [`switch`](https://persona-components.pages.dev/components/switch) | On or off, thrown like a breaker. |
| [`toggle-group`](https://persona-components.pages.dev/components/toggle-group) | Pick any number of a few, each with a star. |

</details>
<details>
<summary><b>Display</b> (9)</summary>

| Name | What it does |
| --- | --- |
| [`accordion`](https://persona-components.pages.dev/components/accordion) | Torn strips that open to a hanging sheet. |
| [`alert`](https://persona-components.pages.dev/components/alert) | A message that matters, in two volumes. |
| [`badge`](https://persona-components.pages.dev/components/badge) | A small crooked label. |
| [`card`](https://persona-components.pages.dev/components/card) | A torn panel with a title strip. Three tones. |
| [`chat-log`](https://persona-components.pages.dev/components/chat-log) | A group chat strung together by a black ribbon, with faces and a typing bubble. |
| [`loader`](https://persona-components.pages.dev/components/loader) | A spinning star with a face in it, for when things take a while. |
| [`speech-box`](https://persona-components.pages.dev/components/speech-box) | Typed dialogue, one line at a time. |
| [`stat-tile`](https://persona-components.pages.dev/components/stat-tile) | One number, said loudly. |
| [`table`](https://persona-components.pages.dev/components/table) | Rows cut from paper strips. A slash runs across the one you are on. |

</details>
<details>
<summary><b>Overlay</b> (9)</summary>

| Name | What it does |
| --- | --- |
| [`achievement-toast`](https://persona-components.pages.dev/components/achievement-toast) | Announce a milestone with a timed burst. |
| [`calling-card`](https://persona-components.pages.dev/components/calling-card) | A dialog thrown onto the table. |
| [`confirm`](https://persona-components.pages.dev/components/confirm) | A calling card that asks before doing something you can't undo. |
| [`cut-in`](https://persona-components.pages.dev/components/cut-in) | A strip of glaring eyes that slashes across the screen. |
| [`finisher`](https://persona-components.pages.dev/components/finisher) | The crew slams in, the screen tears and the title lands. |
| [`popover`](https://persona-components.pages.dev/components/popover) | Extra detail that swings out of a button. |
| [`toast`](https://persona-components.pages.dev/components/toast) | A quick message with a face on it. It slides in and leaves by itself. |
| [`tooltip`](https://persona-components.pages.dev/components/tooltip) | A torn hint on hover and focus. |
| [`wipe`](https://persona-components.pages.dev/components/wipe) | Swaps the page behind a growing star. Wrap any state update in it. |

</details>
<details>
<summary><b>Navigation</b> (5)</summary>

| Name | What it does |
| --- | --- |
| [`timeline-scrubber`](https://persona-components.pages.dev/components/timeline-scrubber) | Scrub through a sequence of comic panels. |
| [`breadcrumb`](https://persona-components.pages.dev/components/breadcrumb) | Where you are, as torn arrows. |
| [`pagination`](https://persona-components.pages.dev/components/pagination) | Page numbers with the current one bursting out. |
| [`slash-menu`](https://persona-components.pages.dev/components/slash-menu) | A list with a blade that cuts to the item you're on. |
| [`tabs`](https://persona-components.pages.dev/components/tabs) | Slanted tabs over a paper panel. |

</details>
<details>
<summary><b>Data</b> (9)</summary>

| Name | What it does |
| --- | --- |
| [`audio-visualizer`](https://persona-components.pages.dev/components/audio-visualizer) | Render live analyser bins or a simulated beat. |
| [`alert-gauge`](https://persona-components.pages.dev/components/alert-gauge) | A half-dial of spikes that fills as things get worse. |
| [`bar-chart`](https://persona-components.pages.dev/components/bar-chart) | Torn towers, with the winner in the spotlight. |
| [`countdown`](https://persona-components.pages.dev/components/countdown) | Time running out, one flip card per digit. |
| [`line-chart`](https://persona-components.pages.dev/components/line-chart) | A line cut out of halftone, with a blade you drag to read any point. |
| [`party-bar`](https://persona-components.pages.dev/components/party-bar) | One party member: mask, health and spirit, with a hit you can see. |
| [`progress`](https://persona-components.pages.dev/components/progress) | A bar with a torn edge, or a row of blades you can count. |
| [`rank`](https://persona-components.pages.dev/components/rank) | A bond that grows one star at a time and gets stamped when it does. |
| [`stat-star`](https://persona-components.pages.dev/components/stat-star) | A radar chart with teeth. It reshapes when the numbers change. |

</details>

## Optional sound

The base registry includes `PersonaProvider`. Sound is off by default. Enable it after a visitor opts in. A click starts the Web Audio context and subsequent hovers play short ticks. Use `data-sound="unlock"` or `data-sound="impact"` on a button for a different cue.

```tsx
import { PersonaProvider } from "@/components/persona/sound";

<PersonaProvider sound={enabled} volume={0.2} tones={{ select: 440 }}>
  <button data-sound="unlock">Unlock</button>
</PersonaProvider>
```

## Themes

<img src="docs/media/themes.gif" alt="The same night skyline in red, blue and yellow" width="60%">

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

To film the clips on this page again, keep `npm run dev` running and use `node scripts/film.mjs`, or add a name such as `roster` to film just one. It needs Chrome and ffmpeg.

## Licence

Persona UI's code is [MIT](LICENSE). Fonts come from Fontsource under the SIL Open Font License.

The website uses two pieces adapted from [React Bits](https://reactbits.dev): the scrolling tape and the click shards, in `src/bits`. They are under React Bits' own licence (MIT + Commons Clause, see [`src/bits/LICENSE.md`](src/bits/LICENSE.md)), not MIT, and are not part of what the CLI installs. Nothing in `registry/` uses them, and a test keeps it that way.

This is an unofficial fan-inspired project. It isn't affiliated with or endorsed by Atlus or Sega, and contains no game assets. The magpie is original.
