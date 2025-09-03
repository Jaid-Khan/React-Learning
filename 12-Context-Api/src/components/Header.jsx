import React from "react";
import { useContext } from "react";
import { DataContext } from "../context/UserContext";
function Header() {

  const data = useContext(DataContext); 

  return (
    <>
      <h1>Header {data}</h1>
    </>
  );
}

export default Header;
