import Navbar from "./Secctions/Navbar"
import Header from "./Secctions/Header/Header";
import About from "./Secctions/About";
import Experience from "./Secctions/Experience";
import Contact from "./Secctions/Contact";
import Footer from "./Secctions/Footer";
import Loader from "./Components/Loader";
import { useEffect, useState } from "react";
import Recentwork from "./Secctions/RecentWork";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false)
    }, 1800);

    return () => clearTimeout(timeout);
  }, [])
  return (
    <>
      {loading ?
        <Loader /> :
        <>
          <Navbar />
          <Header />
          <About />
          <Experience />
          <Recentwork />
          <Contact />
          <Footer />
        </>
      }
    </>
  );
};

export default App;
