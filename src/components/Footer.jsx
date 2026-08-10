import React from "react";

import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function Footer() {
    let name =useContext(GlobalContext)
    console.log(name);
    
  return <div>Footerjon</div>;
}

export default Footer;
