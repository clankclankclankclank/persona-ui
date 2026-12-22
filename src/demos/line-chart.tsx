import { LineChart } from "@/components/persona/line-chart";

export default function LineChartDemo() {
  return (
    <LineChart
      title="Guards awake"
      highlight="2am"
      before={[15, 15, 14, 12, 11, 13, 15]}
      beforeLabel="last night"
      limit={{ value: 10, label: "Too many to dodge" }}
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
