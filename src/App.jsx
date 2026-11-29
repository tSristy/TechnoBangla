import { Suspense, lazy, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { IT_SOLUTIONS } from './data/solutions';
import { ScrollToTop } from './lib/router';
import { PageTransition } from './components/motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import { HomePage } from './pages/HomePage';
const SolutionsPage = lazy(() =>
  import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage })),
);
const SolutionDetailPage = lazy(() =>
  import('./pages/SolutionDetailPage').then((m) => ({ default: m.SolutionDetailPage })),
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })),
);
const CaseStudyDetailPage = lazy(() =>
  import('./pages/CaseStudyDetailPage').then((m) => ({ default: m.CaseStudyDetailPage })),
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);

function SolutionDetailRoute(props) {
  const { slug } = useParams();
  return <SolutionDetailPage slug={slug} {...props} />;
}

function CaseStudyDetailRoute() {
  const { slug } = useParams();
  return <CaseStudyDetailPage slug={slug} />;
}

function AppShell() {
  const location = useLocation();
  const [scale, setScale] = useState('Growth');
  const [currency, setCurrency] = useState('BDT');
  const [selectedIds, setSelectedIds] = useState([]);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  const selectedSolutions = useMemo(
    () => IT_SOLUTIONS.filter((s) => selectedIds.includes(s.id)),
    [selectedIds],
  );

  function toggleSolutionSelection(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const openQuote = () => setQuoteDrawerOpen(true);

  // Props shared by the pages that show pricing + "Add to Quote" controls
  const catalogProps = {
    scale,
    onChangeScale: setScale,
    currency,
    onChangeCurrency: setCurrency,
    selectedIds,
    onToggleSelect: toggleSolutionSelection,
    onOpenQuote: openQuote,
  };

  const homePage = (
    <HomePage
      scale={scale}
      currency={currency}
      selectedIds={selectedIds}
      onToggleSelect={toggleSolutionSelection}
      onOpenQuote={openQuote}
    />
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F7] text-[#111111]">
      <ScrollToTop />
      <Navbar quoteCount={selectedIds.length} onOpenQuote={openQuote} />

      <main className="flex-1">
        <PageTransition key={location.pathname}>
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes location={location}>
              <Route path="/" element={homePage} />
              <Route path="/solutions" element={<SolutionsPage {...catalogProps} />} />
              <Route
                path="/solutions/:slug/*"
                element={<SolutionDetailRoute {...catalogProps} />}
              />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:slug/*" element={<CaseStudyDetailRoute />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/contact"
                element={
                  <ContactPage
                    selectedSolutions={selectedSolutions}
                    scale={scale}
                    currency={currency}
                  />
                }
              />
              {/* Unknown URLs fall back to the home page, as in the original site */}
              <Route path="*" element={homePage} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Footer />

      <QuoteDrawer
        open={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        selectedSolutions={selectedSolutions}
        onRemoveSolution={(id) => setSelectedIds((prev) => prev.filter((item) => item !== id))}
        onClearSolutions={() => setSelectedIds([])}
        scale={scale}
        onChangeScale={setScale}
        currency={currency}
        onChangeCurrency={setCurrency}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Respects the visitor's OS "reduce motion" setting */}
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </BrowserRouter>
  );
}
