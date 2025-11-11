import { useContext } from "react";
import ThemeContext from "../ThemeContext";
import { Sun, Moon } from "lucide-react";

const Header = () => {
  const { theme, settoggle } = useContext(ThemeContext);

  return (
    <header
      className={`w-full shadow-md ${theme ? "bg-white text-gray-800" : "bg-gray-900 text-white"
        }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">

        <h1
          className={`text-2xl font-bold tracking-wide ${theme ? "text-gray-800" : "text-white"
            }`}
        >
          Product Gallery
        </h1>


        <button
          onClick={settoggle}
          className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 
    ${theme
              ? "bg-white/80 hover:bg-white text-black"
              : "bg-gray-100/50 hover:bg-gray-200/70 text-yellow-400"
            }`}
        >
          {theme ? (
            <Moon size={20} color="black" />
          ) : (
            <Sun size={20} color="yellow" />
          )}
        </button>

      </nav>
    </header>
  );
};

export default Header;
