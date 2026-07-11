import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import AIRoadmap from "./pages/AIRoadmap";
import AIEnabledDevelopment from "./pages/AIEnabledDevelopment";
import Industries from "./pages/Industries";
import EnergyIndustry from "./pages/industries/Energy";
import IndustrialIndustry from "./pages/industries/Industrial";
import UpstreamEnergy from "./pages/industries/energy/Upstream";
import MidstreamEnergy from "./pages/industries/energy/Midstream";
import OilfieldServices from "./pages/industries/energy/OilfieldServices";
import RefiningEnergy from "./pages/industries/energy/Refining";
import FuelsDistribution from "./pages/industries/energy/FuelsDistribution";
import RetailPower from "./pages/industries/energy/RetailPower";
import RenewablesEnergy from "./pages/industries/energy/Renewables";
import Approach from "./pages/Approach";
import CaseStudies from "./pages/CaseStudies";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Presentation from "./pages/Presentation";
import ThankYou from "./pages/ThankYou";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import Labs from "./pages/Labs";
import Unsubscribe from "./pages/Unsubscribe";
import LabsFloatingButton from "./components/LabsFloatingButton";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LabsFloatingButton />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/ai-strategy-roadmap" element={<AIRoadmap />} />
          <Route path="/ai-enabled-development" element={<AIEnabledDevelopment />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/energy" element={<EnergyIndustry />} />
          <Route path="/industries/industrial" element={<IndustrialIndustry />} />
          <Route path="/industries/energy/upstream" element={<UpstreamEnergy />} />
          <Route path="/industries/energy/midstream" element={<MidstreamEnergy />} />
          <Route path="/industries/energy/oilfield-services" element={<OilfieldServices />} />
          <Route path="/industries/energy/refining" element={<RefiningEnergy />} />
          <Route path="/industries/energy/fuels-distribution-retail" element={<FuelsDistribution />} />
          <Route path="/industries/energy/retail-power" element={<RetailPower />} />
          <Route path="/industries/energy/renewables" element={<RenewablesEnergy />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
