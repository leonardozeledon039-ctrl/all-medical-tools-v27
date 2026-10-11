import React, { useState } from 'react';
import { Routes, Route, useLocation, useParams } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer, MedicalDisclaimerBanner } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SEOHead } from './components/SEOHead';
import { HomeDashboard } from './components/HomeDashboard';
import { CategoryView } from './components/CategoryView';
import { CalculatorRenderer } from './components/CalculatorRenderer';
import { ScrollToTop } from './components/ScrollToTop';
import { getToolBySlug } from './data/toolsRegistry';
import { SPECIALTY_CATEGORIES } from './data/categories';

// Direct slug resolver for single-segment paths (e.g. /imc, /curb-65, /cardiologia)
const DirectSlugRoute: React.FC<{ onOpenSearch: () => void }> = ({ onOpenSearch }) => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <HomeDashboard onOpenSearch={onOpenSearch} />;

  // 1. Check if slug matches a registered medical tool
  const tool = getToolBySlug(slug);
  if (tool) {
    return <CalculatorRenderer overrideSlug={tool.slug} />;
  }

  // 2. Check if slug matches a specialty category
  const category = SPECIALTY_CATEGORIES.find(c => c.slug === slug || c.id === slug);
  if (category) {
    return <CategoryView overrideSlug={category.slug} />;
  }

  // 3. Fallback to HomeDashboard
  return <HomeDashboard onOpenSearch={onOpenSearch} />;
};

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  // Dynamic SEO calculation based on route
  const getRouteSEO = () => {
    const path = location.pathname;
    const cleanPath = path.replace(/^\//, '').replace(/\/$/, '');
    const terminalSegment = cleanPath.split('/').pop() || '';
    
    // Check if the current route matches any registered tool directly
    const tool = getToolBySlug(path) || (terminalSegment ? getToolBySlug(terminalSegment) : undefined);
    if (tool) {
      return {
        title: `${tool.name} — All Medical Tools`,
        description: tool.seoDescription || tool.description,
        tool: tool
      };
    }

    if (path.startsWith('/categoria/')) {
      const slug = path.replace('/categoria/', '');
      const category = SPECIALTY_CATEGORIES.find(c => c.slug === slug);
      if (category) {
        return {
          title: `${category.spanishName} — Calculadoras Médicas | All Medical Tools`,
          description: category.description,
          tool: undefined
        };
      }
    }

    if (terminalSegment) {
      const category = SPECIALTY_CATEGORIES.find(c => c.slug === terminalSegment || c.id === terminalSegment);
      if (category) {
        return {
          title: `${category.spanishName} — Calculadoras Médicas | All Medical Tools`,
          description: category.description,
          tool: undefined
        };
      }
    }

    return {
      title: 'All Medical Tools — Calculadoras Médicas & Scores Clínicos',
      description: 'Biblioteca de calculadoras médicas, escalas clínicas y recursos de investigación en español.',
      tool: undefined
    };
  };

  const currentSEO = getRouteSEO();

  return (
    <div className="clinical-light min-h-screen bg-[#f7faff] text-[#142b50] flex flex-col font-sans selection:bg-blue-200 selection:text-blue-950">
      
      {/* Scroll restoration to top on any route or parameter change */}
      <ScrollToTop />

      {/* Dynamic SEO & JSON-LD Schema Injection */}
      <SEOHead
        title={currentSEO.title}
        description={currentSEO.description}
        tool={currentSEO.tool}
        canonicalUrl={currentSEO.tool?.canonicalUrl || `https://allmedicaltools.com${location.pathname}`}
      />

      {/* Top Fixed Navbar */}
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Main Content Viewport */}
      <main className={location.pathname === "/" || location.pathname === "/categorias" ? "flex-1 w-full" : "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7"}>
        <Routes>
          <Route path="/" element={<HomeDashboard onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/categorias" element={<HomeDashboard onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/categoria/:slug" element={<CategoryView />} />
          <Route path="/scores" element={<CategoryView overrideSlug="urgencias" />} />

          {/* Primary & canonical tool routes */}
          <Route path="/calculadoras/:slug" element={<CalculatorRenderer />} />
          <Route path="/tool/:slug" element={<CalculatorRenderer />} />

          {/* Specialized category-prefixed routes defined in TOOLS_REGISTRY */}
          <Route path="/scores/:slug" element={<CalculatorRenderer />} />
          <Route path="/pediatria/:slug" element={<CalculatorRenderer />} />
          <Route path="/farmacologia/:slug" element={<CalculatorRenderer />} />
          <Route path="/obstetricia/:slug" element={<CalculatorRenderer />} />
          <Route path="/gasometria/:slug" element={<CalculatorRenderer />} />
          <Route path="/conversores/:slug" element={<CalculatorRenderer />} />
          <Route path="/investigacion/:slug" element={<CalculatorRenderer />} />
          <Route path="/estudiantes/:slug" element={<CalculatorRenderer />} />
          
          {/* Quick links routes */}
          <Route path="/gasometria/analizador" element={<CalculatorRenderer overrideSlug="analizador-gasometria" />} />
          <Route path="/conversores/laboratorio" element={<CalculatorRenderer overrideSlug="conversor-unidades-laboratorio" />} />
          <Route path="/investigacion/tabla-2x2" element={<CalculatorRenderer overrideSlug="tabla-2x2-diagnostica" />} />
          <Route path="/estudiantes" element={<CalculatorRenderer overrideSlug="flashcards-medicas" />} />

          {/* Singular /calculadora route */}
          <Route path="/calculadora/:slug" element={<CalculatorRenderer />} />

          {/* Generic fallback for any two-segment path */}
          <Route path="/:category/:slug" element={<CalculatorRenderer />} />

          {/* Direct single-segment path resolution for tools or categories */}
          <Route path="/:slug" element={<DirectSlugRoute onOpenSearch={() => setIsSearchOpen(true)} />} />

          <Route path="*" element={<HomeDashboard onOpenSearch={() => setIsSearchOpen(true)} />} />
        </Routes>

        {/* Global Medical Disclaimer Banner */}
        <MedicalDisclaimerBanner />
      </main>

      {/* Global Clinical Footer */}
      <Footer />

      {/* Global Search Palette (Cmd+K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

    </div>
  );
}
