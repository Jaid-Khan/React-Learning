import React from "react";
import {createContext} from "react";
export const DataContext = createContext();

function UserContext({ children }) {
  const userName = "Tony Stark";

  return (
    <>
      <DataContext.Provider value={userName}>
        {children}
        </DataContext.Provider>
    </>
  );
}

export default UserContext;
