import { useContext } from "react";
import ThemeContext from "../ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <footer
      className={`py-6 text-center transition-colors duration-300 rounded-t-lg 
        ${theme ? "bg-white text-gray-700 shadow-[0_0_20px_rgba(0,0,0,0.3)]" : "bg-gray-900 text-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"}`}
    >
      <p className="text-sm mb-2">&copy; 2025 DevConnect. All rights reserved.</p>
      <p className="text-sm">
        Built with <span className="font-medium">React</span>,{" "}
        <span className="font-medium">JavaScript</span> and modern web technologies by{" "}
        <span className="font-medium">Adeel Ahmed</span>
      </p>
    </footer>
  );
};

export default Footer;
