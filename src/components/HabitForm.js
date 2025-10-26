import React, { useState } from 'react';

// Form component to add a new habit.  Users can specify a name and multiple
// reminder times.  When the form is submitted, it calls onAdd(name, reminders).
function HabitForm({ onAdd }) {
  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [reminders, setReminders] = useState([]);

  // Add the currently selected time to the reminders list
  const addReminderTime = (e) => {
    e.preventDefault();
    if (!time) return;
    if (!reminders.includes(time)) {
      setReminders((prev) => [...prev, time]);
    }
    setTime('');
  };

  // Submit handler to create a new habit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, reminders);
    setName('');
    setReminders([]);
    setTime('');
  };

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <label>
        Habit Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter habit name"
        />
      </label>
      <label>
        Reminder Time (optional)
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </label>
      <button type="button" onClick={addReminderTime}>
        Add Reminder
      </button>
      {/* Display selected reminder times */}
      <div className="reminders">
        {reminders.map((t, i) => (
          <span key={i} style={{ marginRight: '0.5rem' }}>{t}</span>
        ))}
      </div>
      <button type="submit">Create Habit</button>
    </form>
  );
}

export default HabitForm;