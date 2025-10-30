import React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const data = [
  { amt: 1400, name: "Page A", pv: 800, uv: 590 },
  { amt: 1400, name: "Page B", pv: 800, uv: 590 },
  { amt: 1506, name: "Page C", pv: 967, uv: 868 },
  { amt: 989, name: "Page D", pv: 1098, uv: 1397 },
  { amt: 1228, name: "Page E", pv: 1200, uv: 1480 },
  { amt: 1100, name: "Page F", pv: 1108, uv: 1520 },
  { amt: 1700, name: "Page G", pv: 680, uv: 1400 },
];

export const App = () => (
  <LineChart width={500} height={300} data={data}>
    <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
    <XAxis dataKey="name" />
    <YAxis />
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
  </LineChart>
);
