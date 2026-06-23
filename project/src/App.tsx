import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PartnerSection from './components/PartnerSection';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Devotionals from './pages/Devotionals';
import FreeSample from './pages/FreeSample';
import Contact from './pages/Contact';
import ChurchesSchools from './pages/ChurchesSchools';
import Pray from './pages/Pray';
import Give from './pages/Give';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/devotionals" element={<Devotionals />} />
          <Route path="/free-sample" element={<FreeSample />} />
          <Route path="/churches-schools" element={<ChurchesSchools />} />
          <Route path="/pray" element={<Pray />} />
          <Route path="/give" element={<Give />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <PartnerSection />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
