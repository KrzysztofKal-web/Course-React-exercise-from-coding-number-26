// Todo: Create & manage context in this file

import { createContext, useState } from "react";

export const ContextTheme = createContext({theme:"light",toggleTheme:()=>{}});

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState("light");
  // Todo: Add the component code (incl. dynamic context value)
  function toggleTheme() {
    theme=="dark"?setTheme("light"):setTheme("dark");
  }
  const value={theme, toggleTheme}
  return <ContextTheme.Provider value={value}>{children}</ContextTheme.Provider>;
}
