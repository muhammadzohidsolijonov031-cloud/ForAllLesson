import { createContext } from "react";
export const UserContext = createContext();

function UserContextProvider({ children }) {
  let user = [
    {
      id: 12,
      name: "Tohir",
    },
    {
      id: 13,
      name: "Zuhra",
    },
  ];
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}
export default UserContextProvider;
