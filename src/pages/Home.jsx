import Banner from "../components/Banner";
import FAQ from "../components/Faq";
import Gallery from "../components/Gallery";
import HomeFeatures from "../components/HomeFeatures";

function Home() {
  return (
    <>
      <Banner />
      <HomeFeatures />
      <Gallery></Gallery>
      <FAQ></FAQ>
    </>
  );
}

export default Home;
