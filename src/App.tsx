import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Career from './components/Career';
import Stack from './components/Stack';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Career />
        <Stack />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
