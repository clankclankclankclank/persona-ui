import { Redacted } from "@/components/persona/redacted";

export default function RedactedDemo() {
  return (
    <p style={{ maxWidth: "31rem", margin: 0, padding: "1.6rem 2rem 1.8rem", background: "#fff", color: "#000", font: "500 1.5rem/1.65 var(--persona-body)", rotate: "-1.5deg" }}>
      At 2:14 the thieves entered through <Redacted defaultOpen>the cat flap</Redacted> and left with <Redacted>one large ruby</Redacted>. The guard on duty, Mr. <Redacted>Pemberton</Redacted>, says he was <Redacted>feeding their dog</Redacted> at the time.
    </p>
  );
}
