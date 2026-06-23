import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { applyColorsToRoot } from "./color.js";
import { appConfig } from "./config";

applyColorsToRoot();
document.title = appConfig.appName;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
