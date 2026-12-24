import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FavProvider } from "./context/FavContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FavProvider>
      <App />
    </FavProvider>
  </BrowserRouter>
);
