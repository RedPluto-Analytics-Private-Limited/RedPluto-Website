import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";
import Advisory_Consulting from "./pages/Advisory_Consulting";
import Different_Expertise from "./pages/Different_Expertise";
import Career from "./pages/Career"
import Contact_Us from "./pages/Contact_Us";
import Products from "./pages/Products";

function Router() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location])
  console.log("Location",location)

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/advisory" component={Advisory_Consulting}/>
      <Route path="/expertise" component={Different_Expertise}/>
      <Route path="/products" component={Products}/>
      <Route path="/career" component={Career}/>
      <Route path="/contact" component={Contact_Us}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
