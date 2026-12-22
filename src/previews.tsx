import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Button } from "@/components/persona/button";
import { CutInEyes } from "@/components/persona/cut-in";
import { Magpie } from "@/components/persona/magpie";
import { Mask } from "@/components/persona/masks";
import { RansomText } from "@/components/persona/ransom-text";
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
    <ol className="persona-toaster" style={{ position: "static" }}>
      <li className="persona-slab" data-tone="ink">
        Safe cracked
        <button type="button" />
      </li>
      <li className="persona-slab" data-tone="paper">
        You've been spotted
        <button type="button" />
      </li>
    </ol>
  ),
  tooltip: () => (
    <div className="posed-tip">
      <span>It's a trap. It's always a trap.</span>
      <Button tone="paper">Open the red door</Button>
    </div>
  ),
  popover: () => (
    <div className="stack">
      <Button>Who's the bird?</Button>
      <div className="persona-slab" data-tone="paper" style={{ padding: "0.9rem 1.3rem 1rem", rotate: "-1.5deg" }}>
        She found the crew, not the other way round. Likes shiny things and bad ideas.
      </div>
    </div>
  ),
};

export const PosedCutIn = posed["cut-in"];
export const PosedFinisher = posed.finisher;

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
    <div ref={ref} className="preview" inert data-wide={entry.group === "Showpieces" || undefined}>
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
