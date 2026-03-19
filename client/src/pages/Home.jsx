import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BenefitsSlider from '../components/BenefitsSlider';
import ProductGrid from '../components/ProductGrid';
import About from '../components/About';
import SuggestionForm from '../components/SuggestionForm';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BenefitsSlider />
        <ProductGrid />
        <About />
        <SuggestionForm />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default Home;
