import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SignatureDishes from "@/components/SignatureDishes";
import SocialDining from "@/components/SocialDining";
import Features from "@/components/Features";
import Reservation from "@/components/Reservation";
import Locations from "@/components/Locations";
import Promo from "@/components/Promo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SignatureDishes />
        <SocialDining />
        <Features />
        <Locations />
        <Promo />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
