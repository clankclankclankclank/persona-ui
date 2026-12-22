import "./persona.css";
import "./dossier.css";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";
import { Jumble } from "./jumble";

export type Affinity = "weak" | "strong" | "null" | "drain" | "repel";

const marks: Record<Affinity, string> = { weak: "Wk", strong: "Str", null: "Nul", drain: "Drn", repel: "Rpl" };
const spoken: Record<Affinity, string> = { weak: "weak", strong: "resists", null: "blocks", drain: "drains", repel: "repels" };

export interface DossierProps {
  /** Printed huge. */
  name: string;
  /** The card or class they belong to, like "The Moon". */
  arcana?: string;
  /** Shown on the star. */
  level: number;
  /** A Mask, an image or anything else, standing on the left. */
  picture: ReactNode;
  /** Bars, longest at max. */
  stats: { label: string; value: number }[];
  /** The value that fills a bar. */
  max?: number;
  /** What hurts and what doesn't. Leave `is` out when nothing special happens. */
  affinities?: { label: string; icon: ReactNode; is?: Affinity }[];
  /** What they can do, with an icon and a price. */
  skills?: { name: string; icon?: ReactNode; cost?: string; about?: string }[];
  className?: string;
}

/** Everything about one character on one sheet: level, weaknesses, stats and skills. */
export function Dossier({ name, arcana, level, picture, stats, max = 99, affinities = [], skills = [], className }: DossierProps) {
  return (
    <article className={cx("persona-dossier", className)} aria-label={name}>
      <div className="persona-dossier__side">
        <span className="persona-dossier__picture" aria-hidden="true">
          {picture}
        </span>
        <span className="persona-dossier__level">
          <small>LV</small>
          <strong>{level}</strong>
        </span>
      </div>
      <div className="persona-dossier__main">
        <header>
          {arcana && <p>{arcana}</p>}
          <h3>
            <Jumble>{name}</Jumble>
          </h3>
        </header>
        {affinities.length > 0 && (
          <ul className="persona-dossier__affinities" aria-label="Affinities">
            {affinities.map((item) => (
              <li key={item.label} data-is={item.is} title={item.label}>
                {item.icon}
                <span className="persona-sr">
                  {item.label}: {item.is ? spoken[item.is] : "normal"}
                </span>
                <b aria-hidden="true">{item.is ? marks[item.is] : "–"}</b>
              </li>
            ))}
          </ul>
        )}
        <div className="persona-dossier__columns">
          <dl>
            {stats.map((stat, i) => (
              <div key={stat.label} style={{ "--at": Math.min(stat.value / max, 1), "--i": i } as CSSProperties}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
                <i aria-hidden="true" />
              </div>
            ))}
          </dl>
          {skills.length > 0 && (
            <ul className="persona-dossier__skills" aria-label="Skills">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <strong>{skill.name}</strong>
                  {skill.cost && <em>{skill.cost}</em>}
                  {skill.about && <p>{skill.about}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
