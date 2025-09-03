import React from "react";
import { useContext } from "react"; 
import {DataContext} from '../context/UserContext'  
function Section() {

  const data = useContext(DataContext); 

  return (
    <>
      <h1>Section {data}</h1>
    </>
  );
}

export default Section; 
