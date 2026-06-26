import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { UserContext } from "./userContext";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <UserContext.Provider value={[{firstname:"akash",age:25}]}>
      <App />
    </UserContext.Provider>
  </React.StrictMode>,
);
