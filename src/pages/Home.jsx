import React from "react";

import Navbar from "../components/Navbar";
import { UserContext } from "../context/UserContext";
import UserContextProvider from "../context/UserContext";

function Home() {
  return (
    <div className="container">
      <Navbar />
      <h1>Salom bu home</h1>
    </div>
  );
}

export default Home;
