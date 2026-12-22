import { Button } from "@/components/persona/button";
import { Mask } from "@/components/persona/masks";
// Put one <Toaster /> at the root of your app.
import { toast } from "@/components/persona/toast";

export default function ToastDemo() {
  return (
    <div className="row">
      <Button onClick={() => toast("Safe cracked")}>Crack the safe</Button>
      <Button tone="paper" onClick={() => toast("You've been spotted", { tone: "paper", icon: <Mask name="owl" /> })}>
        Trip the alarm
      </Button>
    </div>
  );
}
