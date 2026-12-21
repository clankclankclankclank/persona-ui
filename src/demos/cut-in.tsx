import { useState } from "react";
import { Button } from "@/components/persona/button";
import { CutIn } from "@/components/persona/cut-in";

export default function CutInDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Glare</Button>
      <CutIn open={open} label="Critical hit" onDone={() => setOpen(false)} />
    </>
  );
}
