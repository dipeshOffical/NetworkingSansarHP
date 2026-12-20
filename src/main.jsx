import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

const app = <App path={window.location.pathname} />;
const rootElement = document.getElementById("root");

if (import.meta.env.DEV) {
  createRoot(rootElement).render(<React.StrictMode>{app}</React.StrictMode>);
} else {
  hydrateRoot(rootElement, app);
}
