import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Preloader } from './components/common/Preloader';
import { CustomCursor } from './components/common/CustomCursor';
import { SmoothScroll } from './components/common/SmoothScroll';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { LandingPage } from './pages/LandingPage';
import { ProfessionalPage } from './pages/ProfessionalPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CreativeStudioPage } from './pages/CreativeStudioPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/professional" element={<ProfessionalPage />} />
        <Route path="/professional/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/creative" element={<CreativeStudioPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-canvas text-charcoal transition-colors duration-300">
        <Preloader />
        <CustomCursor />
        <SmoothScroll />
        <Navbar />
        <div className="flex-1">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
