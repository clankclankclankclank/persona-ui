import { useState } from "react";
import { Button } from "@/components/persona/button";
import { CallingCard } from "@/components/persona/calling-card";

export default function CallingCardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Send the card</Button>
      <CallingCard open={open} onClose={() => setOpen(false)} title="You're next" closeLabel="Understood">
        <p>Your prize leaves the building at midnight. Lock every door you like.</p>
      </CallingCard>
    </>
  );
}
