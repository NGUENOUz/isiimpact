import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeHero from "./components/home/HomeHero";
import WhyISI from "./components/home/WhyISI";
import Engagement from "./components/home/Engagement";
import Expertise from "./components/home/Expertise";
import Ebooks from "./components/home/Ebooks";
import Testimonials from "./components/home/Testimonials";
import Newsletter from "./components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeHero />
        <WhyISI />
        <Engagement />
        <Expertise />
        <Ebooks />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
