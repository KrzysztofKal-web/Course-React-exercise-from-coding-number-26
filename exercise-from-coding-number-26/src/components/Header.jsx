import { useContext } from "react";
import {ContextTheme} from "../store/ThemeContextProvider.jsx"
export default function Header() {
  const {toggleTheme}=useContext(ContextTheme);
  return (
    <header>
      <h1>Demo Website</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
}