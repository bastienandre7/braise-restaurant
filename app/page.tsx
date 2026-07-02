import About from "@/components/about";
import Gallery from "@/components/gallery";
import Hero from "@/components/hero";
import Menu from "@/components/menu";
import Reservation from "@/components/reservation";
import StorefrontMap from "@/components/storefront-map";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Reservation />
      <StorefrontMap />
    </div>
  );
}
