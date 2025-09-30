import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import EmployerPortal from "./pages/EmployerPortal";
import AdminPanel from "./pages/AdminPanel";
import About from "./pages/About";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [userRole, setUserRole] = useState<'learner' | 'employer' | 'admin' | null>(null);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background">
            <Navbar 
              userRole={userRole} 
              language={language}
              onLanguageChange={setLanguage}
            />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index language={language} onUserRoleChange={setUserRole} />} />
                <Route path="/dashboard" element={<Dashboard userRole={userRole} language={language} />} />
                <Route path="/employers" element={<EmployerPortal language={language} onUserRoleChange={setUserRole} />} />
                <Route path="/admin" element={<AdminPanel language={language} onUserRoleChange={setUserRole} />} />
                <Route path="/about" element={<About language={language} />} />
                <Route path="/auth" element={<Auth language={language} onUserRoleChange={setUserRole} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            
            <Footer language={language} />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
