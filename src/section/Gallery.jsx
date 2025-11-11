import { useEffect, useState, useContext } from "react";
import axios from "axios";
import ThemeContext from "../ThemeContext";
import GalleryCard from "../components/GalleryCard";

const Gallery = () => {
  const [products, setProducts] = useState([]);
  const { theme } = useContext(ThemeContext);
  const fetchdata = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");
    setProducts(response.data);
  }
  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <section
      className={`py-16 px-6 transition-colors duration-500 ${theme ? "text-gray-900" : "text-gray-100"
        }`}
      style={{
        background: theme
          ? "linear-gradient(to bottom, #f0f7ff, #ffffff)"
          : "#111827", 
      }}
    >
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10">
        Our Collection ({products.length})
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {products.map((product) => (
          <GalleryCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
