import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Calculator from "./pages/Calculator.jsx";
import Result from "./pages/Result.jsx";
import Community from "./pages/Community.jsx";
import Tips from "./pages/Tips.jsx";
import About from "./pages/About.jsx";
import { calculateFootprint } from "./utils/calculate.js";
import { loadEntries, saveEntries, clearAll } from "./utils/storage.js";
import { createDemoEntries } from "./data/demoEntries.js";

export default function App() {
  // Which page is open now
  const [page, setPage] = useState("home");

  // All saved footprint entries (from localStorage, or demo data the first time)
  const [entries, setEntries] = useState(() => loadEntries() ?? createDemoEntries());

  // The id of the entry the user just created (shown on the Result page)
  const [currentId, setCurrentId] = useState(null);

  // Every time "entries" changes, save it to localStorage
  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  // Go to the top of the page when the page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // Called by the Calculator form when the user presses "Calculate"
  function handleCalculate(answers) {
    const newEntry = {
      id: Date.now().toString(),
      demo: false,
      date: new Date().toISOString(),
      name: answers.name || "Anonymous",
      faculty: answers.faculty,
      answers,
      result: calculateFootprint(answers),
    };
    setEntries([...entries, newEntry]);
    setCurrentId(newEntry.id);
    setPage("result");
  }

  function handleReset() {
    clearAll();
    setEntries(createDemoEntries());
    setCurrentId(null);
  }

  const currentEntry = entries.find((entry) => entry.id === currentId);
  const myEntries = entries.filter((entry) => !entry.demo);

  return (
    <div className="app">
      <Navbar page={page} onNavigate={setPage} />

      <main id="main-content">
        {page === "home" && <Home onNavigate={setPage} entries={entries} />}
        {page === "calculator" && <Calculator onCalculate={handleCalculate} />}
        {page === "result" && (
          <Result entry={currentEntry} entries={entries} onNavigate={setPage} />
        )}
        {page === "community" && (
          <Community entries={entries} myEntries={myEntries} onReset={handleReset} />
        )}
        {page === "tips" && <Tips />}
        {page === "about" && <About />}
      </main>

      <Footer />
    </div>
  );
}
