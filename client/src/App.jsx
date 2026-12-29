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
import ProductDetail from "./pages/ProductDetail";
import Staffing from "./pages/Staffing";
import Industries from "./pages/Industries";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import { pageMeta, notFoundMeta } from "./lib/pageMeta";

function scrollToHash() {
  const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0 });
}

function Router() {
  const [location] = useLocation();

  useEffect(() => {
    const { title, description } = pageMeta[location] ?? notFoundMeta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    scrollToHash();
  }, [location]);

  // Same-page anchor clicks do not change `location`, so listen for them here.
  useEffect(() => {
    const events = ["pushState", "hashchange"];
    events.forEach((event) => window.addEventListener(event, scrollToHash));
    return () => events.forEach((event) => window.removeEventListener(event, scrollToHash));
  }, []);

  // The key restarts the entry animation on each page change.
  return (
    <div key={location} className="page-enter">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/advisory" component={Advisory_Consulting}/>
        <Route path="/expertise" component={Different_Expertise}/>
        <Route path="/staffing" component={Staffing}/>
        <Route path="/products" component={Products}/>
        <Route path="/products/:id" component={ProductDetail}/>
        <Route path="/industries" component={Industries}/>
        <Route path="/career" component={Career}/>
        <Route path="/contact" component={Contact_Us}/>
        <Route path="/privacy-policy" component={PrivacyPolicy}/>
        <Route component={NotFound} />
      </Switch>
    </div>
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
