import "./i18n/i18n";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Comment from "./components/Comment.jsx";
import Avis from "./components/Avis.jsx";
import Footer from "./components/Footer.jsx";
import TextilePage from "./pages/categories/TextilePage.jsx";
import ObjetsPublicitairesPage from './pages/categories/ObjetPage.jsx';
import StickersEtiquettesPage from './pages/categories/EtiquettePage.jsx';
import PapeterieMarketingPage from './pages/categories/PapetriePage.jsx';
import SignaletiquePublicitePage from './pages/categories/SignalitiquePage.jsx';
import PackagingEmballagePage from './pages/categories/PackagingPage.jsx';
import ContactPage from './pages/ContactPage.jsx'; // ← AJOUTE cette ligne

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Comment />
      <Avis />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/textile-personnalise" element={<TextilePage />} />
        <Route path="/services/objets-personnalises" element={<ObjetsPublicitairesPage />} />
        <Route path="/services/stickers-etiquettes" element={<StickersEtiquettesPage />} />
        <Route path="/services/papeterie-supports-marketing" element={<PapeterieMarketingPage />} />
        <Route path="/services/signaletique-publicite" element={<SignaletiquePublicitePage />} />
        <Route path="/services/packaging-emballage-sacs-personnalises" element={<PackagingEmballagePage />} />
        <Route path="/contact" element={<ContactPage />} /> {/* ← AJOUTE cette ligne */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;