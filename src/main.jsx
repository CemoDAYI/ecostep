import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Start point: React draws the <App /> component inside <div id="root">
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
