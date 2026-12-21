import { toast } from "@/components/persona/toast";
import { Button } from "@/components/persona/button";
import { tokens } from "./highlight";

export function CopyBlock({ text, label = "Code", code = true }: { text: string; label?: string; code?: boolean }) {
  return (
    <div className="copy">
      <pre tabIndex={0} aria-label={label}>
        <code>{code ? tokens(text).map(([piece, kind], i) => (kind ? <span key={i} className={`tok-${kind}`}>{piece}</span> : piece)) : text}</code>
      </pre>
      <Button
        tone="ink"
        onClick={async () => {
          await navigator.clipboard.writeText(text);
          toast("Copied");
        }}
      >
        Copy
      </Button>
    </div>
  );
}
