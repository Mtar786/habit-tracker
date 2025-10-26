import React from 'react';
import HabitCard from './HabitCard';

// Component to list all habits.  Delegates rendering of individual
// habit details to HabitCard.
function HabitList({ habits, onMarkDone, onDelete }) {
  if (!habits.length) {
    return <p>No habits yet. Add a new habit above.</p>;
  }
  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onMarkDone={() => onMarkDone(habit.id)}
          onDelete={() => onDelete(habit.id)}
        />
      ))}
    </div>
  );
}

export default HabitList;