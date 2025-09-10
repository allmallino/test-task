import { Bar } from "react-chartjs-2";
import styles from "./index.module.css";
import { barChartData, defaultChartSettings } from "../../../consts";
import React from "react";

const BarChart = React.memo(() => {
  return (
    <div className={styles.wrapper}>
      <Bar
        data={barChartData}
        options={{
          ...defaultChartSettings,
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: "#f0f0f0" } },
          },
          animation: {
            duration: 0,
          },
        }}
      />
    </div>
  );
});

export default BarChart;