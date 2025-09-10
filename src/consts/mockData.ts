import { getRandomArray, getIncrementalArray } from "../utils";

export const barChartData = {
  labels: ["Neutral", "Negative", "Positive"],
  datasets: [
    {
      label: "Sentiment",
      data: getRandomArray(3, 60),
      borderWidth: 1,
      borderColor: ["#648efa", "#e85b4c", "#8dd03e"],
      tension: 0.1,
      backgroundColor: ["#648efa", "#e85b4c", "#8dd03e"],
    },
  ],
};

export const lineChartData = {
  labels: getIncrementalArray(30).map((date) => `${date}.Jul`),
  datasets: [
    {
      label: "Mentions",
      data: getRandomArray(30, 100),
      tension: 0.1,
    },
  ],
};

export const textBlockData =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
