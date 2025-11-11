import { useContext } from "react";
import ThemeContext from "../ThemeContext";

const GalleryCard = ({ product }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`w-64 rounded-lg overflow-hidden shadow-md transform transition duration-300 hover:scale-105 ${
        theme ? "bg-white" : "bg-gray-800"
      }`}
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-60 w-full object-contain p-4 bg-white"
      />
      <div className={`p-4 ${theme ? "text-gray-900" : "text-gray-100"}`}>
        <h3 className="text-sm font-semibold mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-blue-400 font-bold">${product.price}</p>
      </div>
    </div>
  );
};

export default GalleryCard;
