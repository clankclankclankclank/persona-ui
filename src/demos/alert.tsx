import { Alert } from "@/components/persona/alert";

export default function AlertDemo() {
  return (
    <div className="stack stack--wide" style={{ paddingLeft: "1rem" }}>
      <Alert title="The museum closes early on Sunday">You have one hour less than you planned.</Alert>
      <Alert tone="danger" title="Someone tripped the laser">
        Guards reach the east wing in 40 seconds.
      </Alert>
    </div>
  );
}
