import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

import "./index.css";
import "./App.css";

createRoot(document.getElementById("root")).render(<App />);

function focusSearch(event) {
  const shortcut = event.ctrlKey || event.metaKey;
  const dialog = document.getElementById("task-dialog");

  if (shortcut && event.key.toLowerCase() === "k" && !dialog.open) {
    event.preventDefault();
    document.getElementById("search").focus();
  }
}

document.addEventListener("keydown", focusSearch);
