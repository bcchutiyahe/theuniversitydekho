import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import CoursesLanding from "./pages/CoursesLanding";
import MBAPage from "./pages/courses/MBAPage";
import BBAPage from "./pages/courses/BBAPage";
import BTechPage from "./pages/courses/BTechPage";
import BCABScPage from "./pages/courses/BCABScPage";
import BComPage from "./pages/courses/BComPage";
import BAPage from "./pages/courses/BAPage";
import LawPage from "./pages/courses/LawPage";
import MedicalPage from "./pages/courses/MedicalPage";
import DesignPage from "./pages/courses/DesignPage";
import EducationPage from "./pages/courses/EducationPage";
import PostgraduatePage from "./pages/courses/PostgraduatePage";
import StudyAbroad from "./pages/StudyAbroad";
import Universities from "./pages/Universities";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/courses" element={<CoursesLanding />} />
            <Route path="/courses/mba" element={<MBAPage />} />
            <Route path="/courses/bba" element={<BBAPage />} />
            <Route path="/courses/btech" element={<BTechPage />} />
            <Route path="/courses/bca-bsc" element={<BCABScPage />} />
            <Route path="/courses/bcom" element={<BComPage />} />
            <Route path="/courses/ba" element={<BAPage />} />
            <Route path="/courses/law" element={<LawPage />} />
            <Route path="/courses/medical" element={<MedicalPage />} />
            <Route path="/courses/design" element={<DesignPage />} />
            <Route path="/courses/education" element={<EducationPage />} />
            <Route path="/courses/postgraduate" element={<PostgraduatePage />} />
            <Route path="/study-abroad" element={<StudyAbroad />} />
            <Route path="/universities" element={<Universities />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
