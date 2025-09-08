import GameCard from "../components/GameCard";
import { useContext } from "react";
import { ThemeContext } from "../App";

export default function Games() {
  const { darkMode } = useContext(ThemeContext);

  const games = [
    { title: "God of War", image: "/games/god.png" },
    { title: "Ghost Of Tsushima", image: "/games/ghost.png" },
    { title: "Black Myth Wukong", image: "/games/black.png" },
    { title: "Red Dead Redemption 2", image: "/games/red.png" },
    { title: "Sekiro Shadows Die Twice", image: "/games/sekiro.png" },
    { title: "GTA v", image: "/games/grand.png" },
    { title: "Eastern Exorcist", image: "/games/east.png" },
    { title: "Asura's Wrath", image: "/games/asura.png" },
  ];

  return (
    <section className={`grid sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 pt-28 pb-12 ${darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"}`}>
      {games.map((game, idx) => (
        <GameCard key={idx} title={game.title} image={game.image} />
      ))}
    </section>
  );
}
