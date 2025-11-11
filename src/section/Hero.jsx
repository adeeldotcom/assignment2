import { useContext } from "react";
import ThemeContext from "../ThemeContext";
import { ShoppingBag } from "lucide-react";

const Hero = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <section
      className={`flex flex-col items-center justify-center text-center py-20 px-4 transition-colors duration-500 ${
        theme ? "text-gray-900" : "text-gray-100"
      }`}
      style={{
        background: theme
          ? "linear-gradient(to bottom, #f0f7ff, #ffffff)" 
          : "linear-gradient(to bottom, #1f2937 0%, #1f2937 85%, rgba(255,255,255,0.08) 100%)", 
      }}
    >

      <div className="p-4">
        <ShoppingBag size={70} className="text-blue-500" />
      </div>

      
      <h1 className="text-3xl md:text-4xl font-bold mb-3">
        Discover Amazing Products
      </h1>

      <p
        className={`max-w-xl text-sm md:text-base ${
          theme ? "text-gray-500" : "text-gray-300"
        }`}
      >
        Built with React and powered by modern APIs, explore our curated
        collection of products dynamically loaded just for you.
      </p>
    </section>
  );
};

export default Hero;
