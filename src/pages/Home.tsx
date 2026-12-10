import HeroSection from '../components/home/HeroSection';
import BrandsStrip from '../components/home/BrandsStrip';
import HomeServicesBand from '../components/home/HomeServicesBand';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandsStrip />
      <HomeServicesBand />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
