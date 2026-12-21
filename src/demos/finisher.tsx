import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Finisher } from "@/components/persona/finisher";

export default function FinisherDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Finish the job</Button>
      <Finisher open={open} title="Clean getaway" onDone={() => setOpen(false)} />
    </>
  );
}
