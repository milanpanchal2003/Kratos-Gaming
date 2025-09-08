import { motion } from "framer-motion";
import { useContext } from "react";
import { ThemeContext } from "../App";

export default function GameCard({ title, image }) {
  const { darkMode } = useContext(ThemeContext);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`rounded-2xl shadow-lg p-4 cursor-pointer transition-colors duration-300 ${
        darkMode ? "bg-gray-800 text-gray-200" : "bg-yellow-100 text-gray-900"
      }`}
    >
      <img src={image} alt={title} className="rounded-xl mb-3 w-full h-48 object-cover" />
      <h3 className="text-lg font-semibold text-center">{title}</h3>
    </motion.div>
  );
}