
import ThemeContext from "./ThemeContext";
import { useState } from "react";
import Header from "./components/Header";
import Hero from "./section/Hero";
import Gallery from "./section/Gallery";
import Footer from "./components/Footer";
import Contact from "./section/Contact";

function App() {
  const [theme, settheme] = useState(false); 

  const settoggle = () => {
    settheme(!theme);
  };

  return (
    <div className={`${theme ? "bg-white" : "bg-gray-900"} min-h-screen`}>
      <ThemeContext.Provider value={{ theme, settoggle }}>
       <Header/>
       <Hero/>
       <Gallery/>
       <Contact/>
       <Footer/>
      </ThemeContext.Provider>
    </div>
  );
}

export default App;
