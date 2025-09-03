import React from "react";
import { useContext } from "react";
import { DataContext } from "../context/UserContext";
function Footer() {
  const data = useContext(DataContext)


  return (
    <>
      <h1>Footer {data}</h1>
    </>

  );
}

export default Footer;
