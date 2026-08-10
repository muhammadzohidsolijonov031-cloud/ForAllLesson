import React from "react";
import { useContext } from "react";
import UserContextProvider, { UserContext } from "../context/UserContext";

function Navbar() {
  let user = useContext(UserContext);
  console.log(user);
  return <nav className="container">Navbar</nav>;
}

export default Navbar;
