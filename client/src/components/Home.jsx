import About from "../pages/About";
import GardeningServices from "../pages/GardeningServices";
import Hero from "../pages/Hero";
import PlantFinder from "../pages/PlantFinder";
import Shop from "../pages/Shop";

const Home = () => {
  return (
    <>
      <Hero />
      <Shop />
      <GardeningServices/>
      <PlantFinder />
      <About />
    </>
  );
};

export default Home;