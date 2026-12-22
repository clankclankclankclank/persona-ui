import { Loader } from "@/components/persona/loader";

export default function LoaderDemo() {
  return (
    <div className="row" style={{ alignItems: "center" }}>
      <Loader label="Picking the lock" />
      <Loader compact label="Loading" />
    </div>
  );
}
