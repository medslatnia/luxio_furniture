import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import RoomInspiration from "../components/home/RoomInspiration";
import SocialShare from "../components/home/SocialShare";
import Footer from "../components/home/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <RoomInspiration />
      <SocialShare />
      <Footer />
    </>
  );
}
