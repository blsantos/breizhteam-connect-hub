
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useEffect } from "react";
import { initStorage } from "./lib/supabase-storage";
import { setupBaserowAuth } from "./lib/baserow-client";

// Context
import { AuthProvider } from "./contexts/AuthContext";
import AppRoutes from "./routes/AppRoutes";

const queryClient = new QueryClient();

const App = () => {
  // Initialize Supabase storage buckets when the app loads
  useEffect(() => {
    console.log("App mounted, initializing storage...");
    
    // Use async IIFE for initialization
    (async () => {
      try {
        // Initialiser Supabase Storage
        await initStorage();
        console.log("Storage initialization completed successfully");
        
        // Initialiser Baserow Auth (si possible à ce stade)
        try {
          await setupBaserowAuth();
          console.log("Baserow authentication setup completed");
        } catch (error) {
          console.warn("Baserow authentication will be configured after user login:", error);
        }
      } catch (error) {
        console.error("Storage initialization failed:", error);
      }
    })();
  }, []);
  
  console.log("Rendering App component with AppRoutes");
  
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <SidebarProvider>
            <BrowserRouter>
              <div className="flex flex-col min-h-screen w-full">
                <AppRoutes />
              </div>
            </BrowserRouter>
          </SidebarProvider>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
