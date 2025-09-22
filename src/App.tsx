import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import UniversityWaitlist from "./pages/use-cases/UniversityWaitlist";
import MacHallLunch from "./pages/use-cases/MacHallLunch";
import UniversityIntegration from "./pages/use-cases/UniversityIntegration";
import StudyGroups from "./pages/use-cases/StudyGroups";
import Mentorship from "./pages/use-cases/Mentorship";
import CallEmber from "./pages/CallEmber";
import ScanPage from "./pages/ScanPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/use-cases/university-waitlist" element={<UniversityWaitlist />} />
          <Route path="/use-cases/lunch-buddies" element={<MacHallLunch />} />
          <Route path="/use-cases/university-integration" element={<UniversityIntegration />} />
          <Route path="/use-cases/study-groups" element={<StudyGroups />} />
          <Route path="/use-cases/mentorship" element={<Mentorship />} />
          <Route path="/call-ember" element={<CallEmber />} />
          <Route path="/scan" element={<ScanPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
