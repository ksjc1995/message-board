import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { createApiClient } from "./utils/apiClient";
import "./reset.css";
import "antd/dist/antd.css";

createApiClient();

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

