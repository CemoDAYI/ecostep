import { round1 } from "./calculate.js";

// Return the Monday of the week for a date, as text like "2026-12-07".
// We use it to group entries by week.
export function getWeekStart(dateText) {
  const date = new Date(dateText);
  const day = date.getDay(); // 0 = Sunday, 1 = Monday ... 6 = Saturday
  const daysSinceMonday = (day + 6) % 7;
  date.setDate(date.getDate() - daysSinceMonday);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${dayOfMonth}`;
}

// Average of a list of numbers (0 if the list is empty)
export function average(numbers) {
  if (numbers.length === 0) return 0;
  const sum = numbers.reduce((total, n) => total + n, 0);
  return round1(sum / numbers.length);
}

// Weekly averages of all students: [{ week: "2026-11-30", average: 84.2, count: 6 }, ...]
export function weeklyAverages(entries) {
  const groups = {};
  for (const entry of entries) {
    const week = getWeekStart(entry.date);
    if (!groups[week]) groups[week] = [];
    groups[week].push(entry.result.total);
  }
  return Object.keys(groups)
    .sort()
    .map((week) => ({ week, average: average(groups[week]), count: groups[week].length }));
}

// Average total for each faculty: [{ faculty: "Law", average: 70.1, count: 3 }, ...]
export function facultyAverages(entries) {
  const groups = {};
  for (const entry of entries) {
    if (!groups[entry.faculty]) groups[entry.faculty] = [];
    groups[entry.faculty].push(entry.result.total);
  }
  return Object.keys(groups)
    .map((faculty) => ({ faculty, average: average(groups[faculty]), count: groups[faculty].length }))
    .sort((a, b) => a.average - b.average);
}

// Format "2026-12-07" as "7 Dec"
export function formatWeek(weekText) {
  return new Date(weekText + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
