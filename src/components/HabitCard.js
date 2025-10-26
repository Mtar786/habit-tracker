import React from 'react';
import StreakChart from './StreakChart';

// Compute the current streak of consecutive days where the habit was
// completed.  The records array contains objects with a date property in
// YYYY-MM-DD format.  Starting from today and going backwards, we count how
// many consecutive days appear in the records set.  If today has not been
// completed, the streak will be zero.
function computeStreak(records) {
  const dates = new Set(records.map((r) => r.date));
  let streak = 0;
  for (let offset = 0; ; offset++) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const str = d.toISOString().slice(0, 10);
    if (dates.has(str)) {
      streak++;
    } else {
      // If we've checked at least one prior day and it's missing, break
      if (offset > 0) {
        break;
      } else {
        // Today not completed; streak is zero
        break;
      }
    }
  }
  return streak;
}

// Card component displaying a single habit.  Shows the habit name, current
// streak, buttons to mark completion or delete, and a line chart of
// completions for the last 30 days.
function HabitCard({ habit, onMarkDone, onDelete }) {
  const streak = computeStreak(habit.records);
  return (
    <div className="habit-card">
      <h2>{habit.name}</h2>
      <div className="streak">
        Current streak: {streak} day{streak === 1 ? '' : 's'}
      </div>
      <button className="mark-done" onClick={onMarkDone}>Mark Done Today</button>
      <button className="delete" onClick={onDelete}>Delete</button>
      <StreakChart habit={habit} />
    </div>
  );
}

export default HabitCard;