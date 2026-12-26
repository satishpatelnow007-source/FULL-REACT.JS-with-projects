import React from "react";
import Carousel from "../Components/Carousel";
import ChipsNavigation from "../Components/ChipsNavigation";
import ProductGird from "../Components/ProductGrid"
import Navbar from "../Components/Navbar";


const Home = () => {
  return (
    <div>
      <Navbar />
      <Carousel />
      <ChipsNavigation />
      <ProductGird/>
    </div>
  );
};

export default Home;