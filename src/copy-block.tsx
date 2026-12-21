import { toast } from "@/components/persona/toast";
import { Button } from "@/components/persona/button";

export function CopyBlock({ text, label = "Code" }: { text: string; label?: string }) {
  return (
    <div className="copy">
      <pre tabIndex={0} aria-label={label}>
        <code>{text}</code>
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
