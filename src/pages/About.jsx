import { motion } from "framer-motion";
import { FaGamepad, FaUsers, FaTrophy, FaMoon, FaSun } from "react-icons/fa";
import { useContext } from "react";
import { ThemeContext } from "../App";

const About = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <motion.div
      initial={{ backgroundColor: darkMode ? "#000" : "#fff" }}
      animate={{ backgroundColor: darkMode ? "#000" : "#fff" }}
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-8 md:px-6 md:py-12 transition-colors duration-500 ${
        darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"
      }`}
    >
      {/* Theme Toggle Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={toggleDarkMode}
        className={`fixed top-4 right-4 z-50 p-2 rounded-full shadow-lg transition-colors duration-300 ${
          darkMode
            ? "bg-gray-800 text-yellow-400"
            : "bg-yellow-400 text-gray-900"
        }`}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <FaSun size={24} /> : <FaMoon size={24} />}
      </motion.button>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-yellow-400 mb-6 sm:mb-8 text-center"
      >
        About Our Gaming World 🎮
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={`text-base sm:text-lg md:text-xl max-w-3xl text-center leading-relaxed ${
          darkMode ? "text-gray-400" : "text-gray-700"
        }`}
      >
        Welcome to{" "}
        <span className="text-yellow-400 font-bold">Road Redemption</span>, where
        gamers unite, legends are born, and every challenge pushes you to the
        limit. Our mission is to create a gaming community that celebrates
        competition, creativity, and endless fun.
      </motion.p>

      {/* Features Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12 max-w-5xl w-full">
        {/* Card 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`rounded-2xl p-5 sm:p-6 shadow-lg text-center transition-colors duration-300 ${
            darkMode ? "bg-gray-900" : "bg-yellow-100"
          }`}
        >
          <FaGamepad className="text-4xl sm:text-5xl text-yellow-400 mx-auto mb-3 sm:mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
            Immersive Gameplay
          </h3>
          <p className={darkMode ? "text-gray-400" : "text-gray-700"}>
            Experience next-level action with stunning visuals and dynamic
            mechanics.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`rounded-2xl p-5 sm:p-6 shadow-lg text-center transition-colors duration-300 ${
            darkMode ? "bg-gray-900" : "bg-yellow-100"
          }`}
        >
          <FaUsers className="text-4xl sm:text-5xl text-yellow-400 mx-auto mb-3 sm:mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
            Global Community
          </h3>
          <p className={darkMode ? "text-gray-400" : "text-gray-700"}>
            Join millions of players worldwide and build unforgettable alliances.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`rounded-2xl p-5 sm:p-6 shadow-lg text-center transition-colors duration-300 ${
            darkMode ? "bg-gray-900" : "bg-yellow-100"
          }`}
        >
          <FaTrophy className="text-4xl sm:text-5xl text-yellow-400 mx-auto mb-3 sm:mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
            Competitive Edge
          </h3>
          <p className={darkMode ? "text-gray-400" : "text-gray-700"}>
            Compete in tournaments, rise through leaderboards, and claim glory.
          </p>
        </motion.div>
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-10 sm:mt-12"
      >
        <button className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-2xl bg-yellow-400 text-black font-bold text-base sm:text-lg hover:bg-yellow-300 transition-all shadow-md">
          Join the Battle Now
        </button>
      </motion.div>
    </motion.div>
  );
};

export default About;
