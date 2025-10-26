import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Renders a line chart showing whether the habit was completed on each of the
// last 30 days.  The x‑axis shows the date (month-day) and the y‑axis is
// binary (0 = not completed, 1 = completed).  This chart helps visualize
// streaks and gaps over the past month.
function StreakChart({ habit }) {
  // Build an array of the last 30 days with a value of 0 or 1
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const done = habit.records.some((r) => r.date === dateStr);
    data.push({
      date: dateStr.slice(5), // MM-DD for display
      completed: done ? 1 : 0,
    });
  }
  return (
    <div style={{ overflowX: 'auto' }}>
      <LineChart width={600} height={200} data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e2e8f0" strokeDasharray="5 5" />
        <XAxis dataKey="date" />
        <YAxis domain={[0, 1]} allowDecimals={false} />
        <Tooltip />
        <Line type="monotone" dataKey="completed" stroke="#3182ce" dot={false} />
      </LineChart>
    </div>
  );
}

export default StreakChart;