import { createContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Games from "./pages/Games";
import About from "./pages/About";

export const ThemeContext = createContext();

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <Router>
        <div className={`${darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"} min-h-screen`}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/games" element={<Games />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}