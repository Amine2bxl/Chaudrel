import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from '@/components/layout/Navbar';
import MobileBar from '@/components/layout/MobileBar';
import Footer from '@/components/layout/Footer';
import ContactDialog from '@/components/layout/ContactDialog';
import { ContactDialogProvider } from '@/lib/contactDialog';
import Seo from '@/lib/SeoHead';
import Home from '@/pages/Home';
import Projects from '@/pages/Projects';
import Project from '@/pages/Project';
import Services from '@/pages/Services';
import Service from '@/pages/Service';
import Method from '@/pages/Method';
import About from '@/pages/About';
import Faq from '@/pages/Faq';
import Quote from '@/pages/Quote';
import Planche from '@/pages/Planche';
import Links from '@/pages/Links';
import { LegalNotice, Privacy } from '@/pages/Legal';
import Contact from '@/pages/Contact';
import Advice from '@/pages/Advice';
import Article from '@/pages/Article';
import { REDIRECTS } from '@/data/redirects';
import NotFound from '@/pages/NotFound';

/**
 * Changement de page en fondu natif (View Transitions) : la page affichée
 * reste celle d'avant jusqu'à ce que le navigateur l'ait photographiée, puis
 * la nouvelle prend sa place et remonte en haut. La transition elle-même est
 * jouée par le navigateur, sur la carte graphique (styles dans index.css).
 * Sans prise en charge ou avec moins de mouvement : changement immédiat.
 */
function useTransitionedLocation() {
  const location = useLocation();
  const [shown, setShown] = useState(location);

  useEffect(() => {
    if (location.key === shown.key) return;
    // Ancre dans la même page (#chantiers) : pas de transition ni de retour
    // en haut, le navigateur fait défiler jusqu'à l'ancre.
    if (location.pathname === shown.pathname && location.search === shown.search) {
      setShown(location);
      return;
    }
    const swap = () => {
      flushSync(() => setShown(location));
      window.scrollTo(0, 0);
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(swap);
    else swap();
  }, [location, shown.key]);

  return shown;
}

export default function App() {
  const location = useTransitionedLocation();

  return (
      <MotionConfig reducedMotion="user">
    <ContactDialogProvider>
        <div className="min-h-screen bg-cream">
          <Seo />
          <Navbar />
          <main id="main">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/realisations" element={<Projects />} />
              <Route path="/realisations/:slug" element={<Project />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<Service />} />
              <Route path="/methode" element={<Method />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/devis" element={<Quote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/conseils" element={<Advice />} />
              <Route path="/conseils/:slug" element={<Article />} />
              <Route path="/mentions-legales" element={<LegalNotice />} />
              <Route path="/confidentialite" element={<Privacy />} />
              {/* Page de liens, destination des bios réseaux (noindex). */}
              <Route path="/liens" element={<Links />} />
              {/* Planche de référence du LOT 2 (noindex, à retirer après validation). */}
              <Route path="/planche" element={<Planche />} />
              {REDIRECTS.map(([from, to]) => (
                <Route key={from} path={from} element={<Navigate to={to} replace />} />
              ))}
              <Route path="/fr/*" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <MobileBar />
          <ContactDialog />
        </div>
      </ContactDialogProvider>
    </MotionConfig>
  );
}
