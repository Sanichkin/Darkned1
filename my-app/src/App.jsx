import React from "react";
import "./i18n";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import PopularSlider from "./components/Slider";
import SearchByFood from "./components/SearchByFood";
import BestDeals from "./components/BestDeals";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Header />
      <Hero />
      <HowItWorks />
      <PopularSlider />
      <SearchByFood />
      <BestDeals />
      <Footer />
    </div>
  );
}

export default App;
