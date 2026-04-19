import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PremiumProvider } from "@/contexts/PremiumContext";
import Index from "./pages/Index";
import Flashcards from "./pages/Flashcards";
import MicroTasks from "./pages/MicroTasks";
import Community from "./pages/Community";
import Ranking from "./pages/Ranking";
import Stats from "./pages/Stats";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <PremiumProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/tasks" element={<MicroTasks />} />
            <Route path="/community" element={<Community />} />
            <Route path="/ranking" element={<Ranking />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </PremiumProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
