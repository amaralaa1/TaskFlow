
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Apply saved theme before rendering the app
try {
  const savedSettings = JSON.parse(
    localStorage.getItem("taskflow-settings")
  );

  document.documentElement.classList.toggle(
    "dark",
    savedSettings?.theme === "dark"
  );
} catch {
  document.documentElement.classList.remove("dark");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
