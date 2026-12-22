/**
 * Films the components for the README, in a Chrome with no window.
 * Needs Chrome, ffmpeg and `npm run dev`:  node scripts/film.mjs [scene ...]
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const SITE = "http://localhost:5190";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "docs/media";

const each = (wait, ...steps) => steps.flatMap((step) => [wait, step]);
const theme = (name) => ({ run: `document.documentElement.dataset.personaTheme = "${name}"` });

/** A number waits that many milliseconds, a string presses a key, `click` takes x and y as shares of the picture. */
const scenes = {
  hero: { path: "/", size: [1200, 640], width: 840, fps: 12, css: ".hero{min-height:640px!important}", steps: [2400, { text: "All-out ambush" }, 5000] },
  "pause-menu": { focus: true, steps: [...each(850, "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown"), 300] },
  roster: { focus: true, steps: [...each(950, "ArrowRight", "ArrowRight", "ArrowRight", "ArrowLeft", "ArrowLeft", "ArrowLeft"), 300] },
  "arcana-card": { focus: true, steps: [...each(950, "ArrowRight", "ArrowRight", "ArrowLeft", "ArrowLeft"), 600] },
  "command-wheel": { css: ".filming>*{translate:0 -17px}", focus: true, steps: [...each(800, "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown"), 300] },
  "broken-glass": { size: [790, 432], steps: [500, { click: [0.4, 0.62] }, 1500, { click: [0.72, 0.4] }, 2000] },
  "speed-lines": { size: [790, 432], fps: 12, steps: [4000] },
  "day-roll": { size: [790, 395], focus: true, steps: [...each(900, "ArrowRight", "ArrowRight", "ArrowRight", "ArrowLeft", "ArrowLeft", "ArrowLeft"), 300] },
  turntable: { size: [790, 395], steps: [4000] },
  themes: { path: "/components/night-city", size: [790, 432], fps: 12, steps: [1300, theme("blue"), 1300, theme("yellow"), 1300] },
};

const profile = mkdtempSync(join(tmpdir(), "persona-film-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "--mute-audio", "--no-first-run", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });

try {
  const address = await new Promise((resolve, reject) => {
    let log = "";
    chrome.on("error", reject);
    chrome.stderr.on("data", (part) => {
      log += part;
      const found = log.match(/ws:\/\/([^/]+)\//);
      if (found) resolve(found[1]);
    });
  });
  mkdirSync(OUT, { recursive: true });
  for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(scenes)) await film(address, name, scenes[name]);
} finally {
  // Chrome's helpers can hold the pipe open, which would keep this script alive.
  chrome.stderr.destroy();
  const closed = new Promise((resolve) => chrome.once("exit", resolve));
  chrome.kill("SIGKILL");
  await closed;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}

async function film(address, name, { path = `/components/${name}`, size = [790, 444], width = 520, fps = 15, css = "", focus, steps }) {
  const tab = await (await fetch(`http://${address}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map();
  const frames = [];
  let id = 0;
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      waiting.set(++id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Page.screencastFrame") {
      frames.push({ at: message.params.metadata.timestamp, data: message.params.data });
      send("Page.screencastFrameAck", { sessionId: message.params.sessionId });
    }
    const call = waiting.get(message.id);
    if (message.error) call?.reject(new Error(message.error.message));
    else call?.resolve(message.result);
  };
  const run = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(`${name}: ${exceptionDetails.exception?.description}`);
    return result.value;
  };
  const click = async (x, y) => {
    for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", clickCount: 1 });
  };

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: false });
  // Only the demo, filling the picture.
  const stage = path === "/" ? "header{display:none!important}" : ".filming{position:fixed!important;inset:0!important;z-index:99;margin:0!important;padding:0!important;max-width:none!important;align-content:center!important;overflow:hidden}.filming,.filming::before,.filming::after{clip-path:none!important}";
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `document.addEventListener("DOMContentLoaded",()=>{const s=document.createElement("style");s.textContent=${JSON.stringify(stage + css)};document.head.append(s)})` });
  await send("Page.navigate", { url: SITE + path });
  await sleep(1500);
  // A page can hold several examples. The first is the demo.
  await run(`document.fonts.ready.then(() => document.querySelector(".stage")?.classList.add("filming"))`);
  await sleep(300);
  if (focus) await run(`document.querySelector('.filming :is([tabindex="0"], :checked, [aria-selected=true], button)').focus({ preventScroll: true })`);
  if (path === "/") await send("Page.reload");
  await send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
  for (const step of steps) {
    if (typeof step === "number") await sleep(step);
    else if (typeof step === "string") for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key: step, code: step, windowsVirtualKeyCode: { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[step] });
    else if (step.click) await click(step.click[0] * size[0], step.click[1] * size[1]);
    else if (step.text) await run(`[...document.querySelectorAll("button")].find((b) => b.textContent.trim() === ${JSON.stringify(step.text)}).click()`);
    else await run(step.run);
  }
  await send("Page.stopScreencast");
  const end = Date.now() / 1000;
  socket.close();
  await fetch(`http://${address}/json/close/${tab.id}`);

  const folder = mkdtempSync(join(tmpdir(), "persona-frames-"));
  const list = frames.map((frame, i) => {
    writeFileSync(join(folder, `${i}.png`), Buffer.from(frame.data, "base64"));
    return `file '${i}.png'\nduration ${Math.max(0.001, (frames[i + 1]?.at ?? end) - frame.at).toFixed(4)}`;
  });
  writeFileSync(join(folder, "list.txt"), `${list.join("\n")}\nfile '${frames.length - 1}.png'\n`);
  const file = `${OUT}/${name}.gif`;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-i", join(folder, "list.txt"), "-vf", `fps=${fps},scale=${width}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=32:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`, file]);
  rmSync(folder, { recursive: true });
  console.log(`${file}  ${frames.length} frames`);
}
