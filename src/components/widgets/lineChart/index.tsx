import { Line } from "react-chartjs-2";
import styles from "./index.module.css";
import { lineChartData, defaultChartSettings } from "../../../consts";
import React from "react";

const LineChart = React.memo(() => {
  return (
    <div className={styles.wrapper}>
      <Line
        data={lineChartData}
        options={{
          ...defaultChartSettings,
          elements: { point: { radius: 0 } },
          scales: {
            x: {
              grid: { display: false},
              title: { display: true, text: "Date" },
            },
            y: {
              grid: { color: "#f0f0f0" },
              title: { display: true, text: "Mentions" },
              ticks: { stepSize: 50 },
            },
          },
        }}
      />
    </div>
  );
});

export default LineChart;
