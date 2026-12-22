import { RansomText } from "@/components/persona/ransom-text";
import { StarTunnel } from "@/components/persona/star-tunnel";

export default function StarTunnelDemo() {
  return (
    <StarTunnel>
      <div style={{ display: "grid", placeItems: "center", minHeight: "27rem" }}>
        <RansomText seed={12} style={{ fontSize: "min(11cqi, 6.5rem)", lineHeight: 1 }}>
          Wake up
        </RansomText>
      </div>
    </StarTunnel>
  );
}
