import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Differentials from './components/Differentials';
import Locations from './components/Locations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Locations />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
