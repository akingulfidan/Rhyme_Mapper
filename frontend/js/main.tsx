import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../css/main.css";
import App from "./App.js";

createRoot(document.body).render(
  <StrictMode>
    <App />
  </StrictMode>
);
