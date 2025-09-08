import { useContext } from "react";
import { ThemeContext } from "../App";

export default function Footer() {
  const { darkMode } = useContext(ThemeContext);
  return (
    <footer className={`${darkMode ? "bg-gray-950 text-gray-400" : "bg-yellow-100 text-gray-700"} text-center py-4 mt-6`}>
      <p> 2025 Kratosgaming. All Rights Reserved.</p>
    </footer>
  );
}