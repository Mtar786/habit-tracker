import React, { useState, useEffect } from 'react';
import HabitList from './components/HabitList';
import HabitForm from './components/HabitForm';

// Main application component.  Holds the list of habits in state and
// persists them to localStorage.  Also schedules notification
// reminders for each habit's configured times.
function App() {
  // Load habits from localStorage on first render
  const [habits, setHabits] = useState(() => {
    try {
      const stored = localStorage.getItem('habits');
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error('Failed to parse stored habits', err);
      return [];
    }
  });

  // Persist habits whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  // Request notification permission and schedule reminder checks
  useEffect(() => {
    // Only run in browsers that support Notifications
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return;
    }
    // Request permission if needed
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
    // Check every minute whether it's time to send a reminder
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 5); // HH:MM
      habits.forEach((habit) => {
        habit.reminders.forEach((time) => {
          if (time === timeStr) {
            // Only notify if permission granted
            if (Notification.permission === 'granted') {
              new Notification(`Reminder: ${habit.name}`, {
                body: `It's time to complete your habit!`,
              });
            }
          }
        });
      });
    }, 60000); // every minute
    return () => clearInterval(interval);
  }, [habits]);

  // Add a new habit
  const addHabit = (name, reminders) => {
    if (!name.trim()) return;
    const newHabit = {
      id: Date.now(),
      name: name.trim(),
      records: [],
      reminders: reminders || [],
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  // Mark a habit as done for today
  const markDone = (id) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;
        const today = new Date().toISOString().slice(0, 10);
        // If record for today exists, do nothing
        if (habit.records.some((r) => r.date === today)) {
          return habit;
        }
        return {
          ...habit,
          records: [...habit.records, { date: today }],
        };
      })
    );
  };

  // Delete a habit
  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  return (
    <main>
      <h1>Habit Tracker</h1>
      <HabitForm onAdd={addHabit} />
      <HabitList habits={habits} onMarkDone={markDone} onDelete={deleteHabit} />
    </main>
  );
}

export default App;