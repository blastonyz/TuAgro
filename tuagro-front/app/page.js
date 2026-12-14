import Hero from "./components/home/Hero";
import LinesSection from "./components/home/LinesSection";
import FourthSection from "./components/home/FourthSection";
import BloemenSection from "./components/home/BloemenSection";
import ThirdSection from "./components/home/ThirdSection";
import SecondSection from "./components/home/SecondSection";

export default function Home() {

  return (
    <div className='page'>
      <main className='main'>
        <Hero />
        <LinesSection />
        <FourthSection />
        <BloemenSection />
        <ThirdSection />
        <SecondSection />
      </main>
    </div>
  );
}
