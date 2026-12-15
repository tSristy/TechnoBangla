import { Suspense, lazy, useCallback, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { PRICING, SOLUTIONS } from './content/solutions';
import { LanguageProvider, useLang } from './lib/i18n';
import { ScrollToTop } from './lib/router';
import { PageTransition } from './components/motion';
import { Navbar } from './components/Navbar';
import { TopStrip } from './components/TopStrip';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { QuoteToast } from './components/QuoteToast';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Other pages load on demand to keep the first page fast
const lazyPage = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));
const SolutionsPage = lazyPage(() => import('./pages/SolutionsPage'), 'SolutionsPage');
const SolutionDetailPage = lazyPage(
  () => import('./pages/SolutionDetailPage'),
  'SolutionDetailPage',
);
const PortfolioPage = lazyPage(() => import('./pages/PortfolioPage'), 'PortfolioPage');
const PortfolioDetailPage = lazyPage(
  () => import('./pages/PortfolioDetailPage'),
  'PortfolioDetailPage',
);
const CaseStudiesPage = lazyPage(() => import('./pages/CaseStudiesPage'), 'CaseStudiesPage');
const CaseStudyDetailPage = lazyPage(
  () => import('./pages/CaseStudyDetailPage'),
  'CaseStudyDetailPage',
);
const AboutPage = lazyPage(() => import('./pages/AboutPage'), 'AboutPage');
const ContactPage = lazyPage(() => import('./pages/ContactPage'), 'ContactPage');

function WithSlug({ component: Component, ...props }) {
  const { slug } = useParams();
  return <Component slug={slug} {...props} />;
}

function AppShell() {
  const location = useLocation();
  const [size, setSize] = useState(PRICING.defaultSize);
  const [currency, setCurrency] = useState(PRICING.defaultCurrency);
  const [selectedIds, setSelectedIds] = useState([]);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  const selectedSolutions = useMemo(
    () => SOLUTIONS.filter((s) => selectedIds.includes(s.slug)),
    [selectedIds],
  );

  const { L } = useLang();
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);

  // Adds/removes a solution from the quote list and confirms it with a pop-up
  const toggleSolution = (slug) => {
    const adding = !selectedIds.includes(slug);
    const next = adding ? [...selectedIds, slug] : selectedIds.filter((x) => x !== slug);
    setSelectedIds(next);
    setToast({ id: Date.now(), kind: adding ? 'added' : 'removed', slug, count: next.length });
  };
  const openQuote = () => {
    setToast(null);
    setQuoteDrawerOpen(true);
  };
  const toastSolution = toast ? SOLUTIONS.find((s) => s.slug === toast.slug) : null;

  // Props for pages with prices and "Add to Quote" buttons
  const catalogProps = {
    size,
    onChangeSize: setSize,
    currency,
    onChangeCurrency: setCurrency,
    selectedIds,
    onToggleSelect: toggleSolution,
    onOpenQuote: openQuote,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F7] text-[#111111]">
      <ScrollToTop />
      <TopStrip />
      <Navbar quoteCount={selectedIds.length} onOpenQuote={openQuote} />

      <main className="flex-1">
        <PageTransition key={location.pathname}>
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage {...catalogProps} />} />
              <Route path="/solutions" element={<SolutionsPage {...catalogProps} />} />
              <Route
                path="/solutions/:slug"
                element={<WithSlug component={SolutionDetailPage} {...catalogProps} />}
              />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route
                path="/portfolio/:slug"
                element={<WithSlug component={PortfolioDetailPage} />}
              />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route
                path="/case-studies/:slug"
                element={<WithSlug component={CaseStudyDetailPage} />}
              />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/contact"
                element={
                  <ContactPage
                    selectedSolutions={selectedSolutions}
                    size={size}
                    currency={currency}
                  />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Footer />
      <WhatsAppButton />
      <QuoteToast
        toast={toast && !quoteDrawerOpen ? { ...toast, name: L(toastSolution?.title) } : null}
        onClose={closeToast}
        onView={openQuote}
      />

      <QuoteDrawer
        open={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        selectedSolutions={selectedSolutions}
        onRemoveSolution={(slug) => setSelectedIds((prev) => prev.filter((x) => x !== slug))}
        onClearSolutions={() => setSelectedIds([])}
        size={size}
        onChangeSize={setSize}
        currency={currency}
        onChangeCurrency={setCurrency}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        {/* Respects the visitor's OS "reduce motion" setting */}
        <MotionConfig reducedMotion="user">
          <AppShell />
        </MotionConfig>
      </LanguageProvider>
    </BrowserRouter>
  );
}
