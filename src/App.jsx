import React from "react";
import { useContext } from "react";
import UserContextProvider from "./context/UserContext";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <UserContextProvider>
        <Home />
      </UserContextProvider>
      <h1>App</h1>
    </div>
  );
}

export default App;
