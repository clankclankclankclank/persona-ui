import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Confirm } from "@/components/persona/confirm";
// Put one <Toaster /> at the root of your app.
import { toast } from "@/components/persona/toast";

export default function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Burn the plans</Button>
      <Confirm
        open={open}
        title="Burn it all?"
        confirmLabel="Burn the plans"
        cancelLabel="Keep them"
        onConfirm={() => toast("Plans burned")}
        onCancel={() => setOpen(false)}
      >
        There's only one copy. Once it's ash, it's ash.
      </Confirm>
    </>
  );
}
