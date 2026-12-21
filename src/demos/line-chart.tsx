import { LineChart } from "@/components/persona/line-chart";

export default function LineChartDemo() {
  return (
    <LineChart
      title="Guards awake, by hour"
      highlight="2am"
      data={[
        { label: "10pm", value: 14 },
        { label: "11pm", value: 13 },
        { label: "12am", value: 9 },
        { label: "1am", value: 6 },
        { label: "2am", value: 2 },
        { label: "3am", value: 7 },
        { label: "4am", value: 12 },
      ]}
    />
  );
}
