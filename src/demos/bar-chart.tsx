import { BarChart } from "@/components/persona/bar-chart";

export default function BarChartDemo() {
  return (
    <BarChart
      title="Haul by night, in thousands"
      highlight="Fri"
      format={(value) => `$${value}k`}
      data={[
        { label: "Mon", value: 120 },
        { label: "Tue", value: 80 },
        { label: "Wed", value: 210 },
        { label: "Thu", value: 160 },
        { label: "Fri", value: 430 },
        { label: "Sat", value: 310 },
      ]}
    />
  );
}
