// Main Entry Point and Theme Initialization

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";


// React Render হওয়ার আগেই Saved Theme Apply করবে
const savedTheme = localStorage.getItem("portfolio-theme");

document.documentElement.setAttribute(
  "data-theme",
  savedTheme === "light" ? "light" : "dark"
);

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);