import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Button } from "@/components/persona/button";
import { CutInEyes } from "@/components/persona/cut-in";
import { Magpie } from "@/components/persona/magpie";
import { Mask } from "@/components/persona/masks";
import { RansomText } from "@/components/persona/ransom-text";
import { Shout } from "@/components/persona/shout";
import { Tooltip } from "@/components/persona/tooltip";
import { Boundary } from "./boundary";
import type { Entry } from "./catalog";

const Sheet = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="persona-calling posed-sheet">
    <div className="persona-calling__sheet">
      <Magpie className="persona-calling__mark" />
      <RansomText seed={5} className="persona-calling__title">
        {title}
      </RansomText>
      <div className="persona-calling__footer">{children}</div>
    </div>
  </div>
);

/** Things that only show up when called, held still in their best frame. */
const posed: Record<string, ComponentType> = {
  "calling-card": () => (
    <Sheet title="You're next">
      <Button tone="ink">Understood</Button>
    </Sheet>
  ),
  confirm: () => (
    <Sheet title="Burn it all?">
      <Button tone="ink">Burn the plans</Button>
      <Button tone="paper">Keep them</Button>
    </Sheet>
  ),
  "cut-in": () => (
    <div className="posed-eyes">
      <CutInEyes />
    </div>
  ),
  finisher: () => (
    <div className="posed-finisher">
      <div>
        {(["fox", "magpie", "hound"] as const).map((name) => (
          <span key={name}>
            <Mask name={name} />
          </span>
        ))}
      </div>
      <RansomText seed={11}>Clean getaway</RansomText>
    </div>
  ),
  toast: () => (
    <ol className="persona-toaster" style={{ position: "static", marginLeft: "1.4rem" }}>
      <li className="persona-slab" data-tone="ink">
        <span className="persona-toaster__star">
          <Magpie />
        </span>
        Safe cracked
        <button type="button" />
      </li>
      <li className="persona-slab" data-tone="paper">
        <span className="persona-toaster__star">
          <Mask name="owl" />
        </span>
        You've been spotted
        <button type="button" />
      </li>
    </ol>
  ),
  tooltip: () => (
    <div className="posed-tip" style={{ paddingTop: "4rem" }}>
      <Tooltip text="It's a trap. It's always a trap.">
        <Button tone="paper">Open the red door</Button>
      </Tooltip>
    </div>
  ),
  shout: () => (
    <div style={{ width: "11.5rem" }}>
      <Shout every={6} lines={["Take", "everything", "but the", "dog"]} />
    </div>
  ),
  "ransom-text": () => (
    <RansomText seed={4} style={{ fontSize: "3.6rem", lineHeight: 1, textAlign: "center" }}>
      Nobody saw us
    </RansomText>
  ),
  popover: () => (
    <div className="stack">
      <Button>Who's the bird?</Button>
      <div className="persona-popover__body" style={{ position: "relative", inset: 0 }}>
        <div className="persona-slab" data-tone="paper">
          She found the crew, not the other way round. Likes shiny things and bad ideas.
        </div>
      </div>
    </div>
  ),
};

export const PosedCutIn = posed["cut-in"];
export const PosedFinisher = posed.finisher;

const small = ["dot-text", "slash-text", "badge", "breadcrumb", "button", "pagination", "segmented-control", "select", "switch", "toggle-group"];

/** A live, miniature demo. It mounts when it's nearly on screen, and can't be focused or clicked. */
export function Preview({ entry }: { entry: Entry }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(
      ([seen]) => {
        if (!seen.isIntersecting) return;
        setNear(true);
        watch.disconnect();
      },
      { rootMargin: "300px" },
    );
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  const Demo = posed[entry.id] ?? entry.Demo;
  return (
    <div ref={ref} className="preview" inert data-wide={entry.wide || undefined} data-small={small.includes(entry.id) || undefined}>
      {near && (
        <div>
          <Boundary>
            <Demo />
          </Boundary>
        </div>
      )}
    </div>
  );
}
