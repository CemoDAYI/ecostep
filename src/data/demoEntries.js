import { calculateFootprint } from "../utils/calculate.js";

// Example students, so the Community page has data the first time
// the app opens. In a real app these would come from a database.
const DEMO_STUDENTS = [
  { name: "Amar", faculty: "Engineering and Natural Sciences", transportMode: "tram", kmPerDay: 10, daysPerWeek: 5, diet: "average", heating: "district", showerMinutes: 8, clothesPerMonth: 1, ordersPerWeek: 1, recycles: true, weeksAgo: 3 },
  { name: "Lejla", faculty: "Arts and Social Sciences", transportMode: "walk", kmPerDay: 3, daysPerWeek: 5, diet: "vegetarian", heating: "gas", showerMinutes: 6, clothesPerMonth: 2, ordersPerWeek: 0, recycles: true, weeksAgo: 3 },
  { name: "Emir", faculty: "Business and Administration", transportMode: "car", kmPerDay: 30, daysPerWeek: 5, diet: "meatHeavy", heating: "coalWood", showerMinutes: 12, clothesPerMonth: 3, ordersPerWeek: 2, recycles: false, weeksAgo: 3 },
  { name: "Selma", faculty: "Law", transportMode: "bus", kmPerDay: 16, daysPerWeek: 4, diet: "average", heating: "district", showerMinutes: 10, clothesPerMonth: 2, ordersPerWeek: 1, recycles: false, weeksAgo: 2 },
  { name: "Kenan", faculty: "Engineering and Natural Sciences", transportMode: "carpool", kmPerDay: 24, daysPerWeek: 5, diet: "meatHeavy", heating: "electric", showerMinutes: 10, clothesPerMonth: 1, ordersPerWeek: 3, recycles: false, weeksAgo: 2 },
  { name: "Ayşe", faculty: "Education", transportMode: "tram", kmPerDay: 8, daysPerWeek: 5, diet: "vegan", heating: "dorm", showerMinutes: 5, clothesPerMonth: 0, ordersPerWeek: 0, recycles: true, weeksAgo: 2 },
  { name: "Tarik", faculty: "Business and Administration", transportMode: "car", kmPerDay: 20, daysPerWeek: 4, diet: "average", heating: "gas", showerMinutes: 9, clothesPerMonth: 2, ordersPerWeek: 2, recycles: true, weeksAgo: 1 },
  { name: "Hana", faculty: "Arts and Social Sciences", transportMode: "tram", kmPerDay: 12, daysPerWeek: 5, diet: "vegetarian", heating: "district", showerMinutes: 7, clothesPerMonth: 1, ordersPerWeek: 1, recycles: true, weeksAgo: 1 },
  { name: "Mehmet", faculty: "Engineering and Natural Sciences", transportMode: "bus", kmPerDay: 14, daysPerWeek: 5, diet: "meatHeavy", heating: "dorm", showerMinutes: 10, clothesPerMonth: 1, ordersPerWeek: 2, recycles: false, weeksAgo: 1 },
  { name: "Dina", faculty: "Law", transportMode: "walk", kmPerDay: 4, daysPerWeek: 5, diet: "average", heating: "district", showerMinutes: 6, clothesPerMonth: 1, ordersPerWeek: 0, recycles: true, weeksAgo: 0 },
  { name: "Harun", faculty: "Education", transportMode: "car", kmPerDay: 18, daysPerWeek: 5, diet: "average", heating: "coalWood", showerMinutes: 8, clothesPerMonth: 2, ordersPerWeek: 1, recycles: false, weeksAgo: 0 },
  { name: "Zeynep", faculty: "Engineering and Natural Sciences", transportMode: "tram", kmPerDay: 10, daysPerWeek: 5, diet: "vegetarian", heating: "dorm", showerMinutes: 6, clothesPerMonth: 1, ordersPerWeek: 1, recycles: true, weeksAgo: 0 },
];

export function createDemoEntries() {
  return DEMO_STUDENTS.map((student, index) => {
    const date = new Date();
    date.setDate(date.getDate() - student.weeksAgo * 7);
    const { weeksAgo, ...answers } = student;
    return {
      id: "demo-" + index,
      demo: true,
      date: date.toISOString(),
      name: answers.name,
      faculty: answers.faculty,
      answers,
      result: calculateFootprint(answers),
    };
  });
}
