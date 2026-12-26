import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import HowItWorks from "./components/HowItWorks";
import WhyUs from "./components/WhyUs";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
import ToTop from "./components/ToTop";

export default function App() {
  // анимация появления секций при прокрутке (как на исходном сайте)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <HowItWorks />
        <WhyUs />
        <Reviews />
        <Faq />
        <OrderForm />
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
