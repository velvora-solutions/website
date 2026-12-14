import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const CompanyOverview = lazy(() => import('./pages/CompanyOverview.jsx'));
const OurTeam = lazy(() => import('./pages/OurTeam.jsx'));
const Careers = lazy(() => import('./pages/Careers.jsx'));
const JobDetailPage = lazy(() => import('./pages/JobDetailPage.jsx'));
const ServicesOverview = lazy(() => import('./pages/ServicesOverview.jsx'));
const SolutionsOverview = lazy(() => import('./pages/SolutionsOverview.jsx'));
const PartnerWithUs = lazy(() => import('./pages/PartnerWithUs.jsx'));
const Insights = lazy(() => import('./pages/Insights.jsx'));
const Training = lazy(() => import('./pages/Training.jsx'));
const TrainingProgramPage = lazy(() => import('./pages/TrainingProgramPage.jsx'));
const ServicePage = lazy(() => import('./pages/ServicePage.jsx'));
const ResourcePage = lazy(() => import('./pages/ResourcePage.jsx'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage.jsx'));
const CaseStudyDetailPage = lazy(() => import('./pages/CaseStudyDetailPage.jsx'));
const BlogOverview = lazy(() => import('./pages/BlogOverview.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const AccessibilityStatement = lazy(() => import('./pages/AccessibilityStatement.jsx'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const LegacyBlogHandler = lazy(() => import('./components/LegacyBlogHandler.jsx'));
const VoraChat = lazy(() => import('./components/VoraChat.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });

    let cancelled = false;
    // Sync full SEO head metadata & Schema.org JSON-LD @graph asynchronously so data modules stay out of the critical entry bundle
    import('./data/seoMetadata.js').then(({ getSeoForPath, applySeoToDocument }) => {
      if (!cancelled) {
        applySeoToDocument(getSeoForPath(pathname), pathname);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);
  return null;
}

function RouteFallback() {
  return <div style={{ minHeight: '72vh', background: 'var(--navy-950, #040711)' }} aria-hidden="true" />;
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  const [mountChat, setMountChat] = useState(false);

  useEffect(() => {
    let ticking = false;
    let currentShow = false;
    const f = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldShow = window.scrollY > 500;
          if (shouldShow !== currentShow) {
            currentShow = shouldShow;
            setShowTop(shouldShow);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(() => setMountChat(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = setTimeout(() => setMountChat(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex="-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<Navigate to="/about/company-overview" replace />} />
            <Route path="/about/company-overview" element={<CompanyOverview />} />
            <Route path="/about/our-team" element={<OurTeam />} />
            <Route path="/about/careers" element={<Navigate to="/careers" replace />} />
            <Route path="/about/partner-with-us" element={<PartnerWithUs />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:jobId" element={<JobDetailPage />} />
            <Route path="/partner" element={<PartnerWithUs />} />
            <Route path="/partner-with-us" element={<PartnerWithUs />} />
            <Route path="/services" element={<ServicesOverview />} />
            <Route path="/training" element={<Training />} />
            <Route path="/training/:slug" element={<TrainingProgramPage />} />
            <Route path="/training-and-internships" element={<Training />} />
            <Route path="/services/accessibility-training-and-consulting" element={<Training />} />
            <Route path="/solutions" element={<SolutionsOverview />} />
            <Route path="/solutions/:slug" element={<SolutionsOverview />} />
            <Route path="/solutions-overview" element={<Navigate to="/solutions" replace />} />
            <Route path="/industries" element={<Navigate to="/solutions" replace />} />
            <Route path="/industries/publishers" element={<Navigate to="/solutions/publishers" replace />} />
            <Route path="/industries/education" element={<Navigate to="/solutions/universities" replace />} />
            <Route path="/industries/enterprise" element={<Navigate to="/solutions/enterprises" replace />} />
            <Route path="/industries/government" element={<Navigate to="/solutions/government" replace />} />
            <Route path="/industries/:slug" element={<SolutionsOverview />} />
            <Route path="/services/pdf-accessibility" element={<Navigate to="/services/digital-accessibility" replace />} />
            <Route path="/services/xml-services" element={<Navigate to="/services/xml" replace />} />
            <Route path="/training/pdf-accessibility-training" element={<Navigate to="/training/digital-accessibility-training" replace />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/resources/insights" element={<Navigate to="/insights" replace />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/resources/news-events" element={<ResourcePage type="news-events" />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
            <Route path="/resources/case-studies" element={<Navigate to="/case-studies" replace />} />
            <Route path="/resources/case-studies/:slug" element={<CaseStudyDetailPage />} />
            <Route path="/resources/client-testimonials" element={<ResourcePage type="client-testimonials" />} />
            <Route path="/blog" element={<BlogOverview />} />
            <Route
              path="/blog/evolution-of-digital-accessibility"
              element={<BlogPost directSlug="evolution-of-digital-accessibility" />}
            />
            <Route
              path="/blog/evolution-of-ai-automation"
              element={<BlogPost directSlug="evolution-of-ai-automation" />}
            />
            <Route path="/blog/:category/:slug" element={<BlogPost />} />
            <Route path="/blog/:slug" element={<LegacyBlogHandler />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Navigate to="/services" replace />} />
            <Route path="/accessibility-statement" element={<AccessibilityStatement />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <button
        type="button"
        className={`totop${showTop ? ' show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={22} aria-hidden="true" />
      </button>

      {mountChat ? (
        <Suspense fallback={null}>
          <VoraChat />
        </Suspense>
      ) : null}
    </>
  );
}
