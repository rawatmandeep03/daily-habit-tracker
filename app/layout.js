import "./globals.css";
import { HabitProvider } from "./context/HabitContext";

export const metadata = {
  title: "Daily Habit Tracker | Track Your Goals",
  description: "A beautiful daily habit tracker with calendar view, streaks, and export. Build better habits, one day at a time.",
  keywords: "habit tracker, daily habits, productivity, goals, streak tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <HabitProvider>
          {children}
        </HabitProvider>
      </body>
    </html>
  );
}
