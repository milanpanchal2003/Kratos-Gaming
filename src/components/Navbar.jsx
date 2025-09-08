import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../App";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <nav className={`fixed w-full top-0 z-50 shadow-md ${darkMode ? "bg-gray-950 text-gray-200" : "bg-yellow-100 text-gray-900"}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-purple-500">Kratosgaming</h1>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-purple-400">Home</Link>
          <Link to="/games" className="hover:text-purple-400">Games</Link>
          <Link to="/about" className="hover:text-purple-400">About</Link>
          <button
            onClick={toggleDarkMode}
            className="ml-4 p-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
}