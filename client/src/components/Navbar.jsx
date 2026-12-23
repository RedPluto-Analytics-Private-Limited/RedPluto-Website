import { useState } from "react";
import { Link ,useLocation } from "wouter";
//import { Link } from "react-router-dom";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import Logo from "../assets/redPlutoLogo.png"

const navItems = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Advisory & Consulting", href: "/advisory" },
  { 
    title: "Our Expertise", 
    href: "/expertise",
    submenu: [
      { title: "Generative AI and ML", href: "/expertise#gen-ai" },
      { title: "Data Engineering", href: "/expertise#data-engineering" },
      { title: "Cloud and DevOps", href: "/expertise#cloud" },
      { title: "Web and Mobile Development", href: "/expertise#web-mobile-dev" },
      // { title: "Data Analytics", href: "/expertise/data-analytics" },
      // { title: "Data Visualization", href: "/expertise/data-visualization" },
      // { title: "ETL and Data Warehousing", href: "/expertise/etl" },
      // { title: "Data Governance", href: "/expertise/governance" },
      // { title: "ERP Application", href: "/expertise/erp" },
    ]
  },
  { title: "Products", href: "/products" },
  // { title: "Blogs", href: "/blogs" },
  { title: "Career", href: "/career" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md cursor-pointer transition-all">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md">
                <img src={Logo} alt="logo" />
              </div>
              <span className="text-xl font-bold text-primary">
                RedPluto Analytics
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              item.submenu ? (
                <div key={item.title} className="relative group">
                  <Button
                    variant="ghost"
                    className="gap-1"
                    data-testid={`button-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    onMouseEnter={() => setExpertiseOpen(true)}
                    onMouseLeave={() => setExpertiseOpen(false)}
                  >
                    {item.title}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                  {expertiseOpen && (
                    <div 
                      className="absolute top-full left-0 mt-1 w-64 bg-card border border-card-border rounded-md shadow-lg py-2"
                      onMouseEnter={() => setExpertiseOpen(true)}
                      onMouseLeave={() => setExpertiseOpen(false)}
                    >
                      {item.submenu.map((subitem) => (
                        <Link key={subitem.href} to={subitem.href} className="block px-4 py-2 text-sm hover-elevate active-elevate-2" data-testid={`link-${subitem.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          {subitem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Button
                  key={item.href}
                  asChild
                  variant={location === item.href ? "secondary" : "ghost"}
                  data-testid={`button-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Link to={item.href}>
                    {item.title}
                  </Link>
                </Button>
              )
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button asChild className="hidden lg:flex" data-testid="button-contact">
              <a href="/contact">
                Contact Us
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              item.submenu ? (
                <div key={item.title}>
                  <Button
                    variant="ghost"
                    className="w-full justify-between"
                    onClick={() => setExpertiseOpen(!expertiseOpen)}
                    data-testid={`button-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 transition-transform ${expertiseOpen ? 'rotate-180' : ''}`} />
                  </Button>
                  {expertiseOpen && (
                    <div className="pl-4 mt-2 space-y-1">
                      {item.submenu.map((subitem) => (
                        <Link key={subitem.href} to={subitem.href} onClick={() => setMobileMenuOpen(false)}>
                          <div className="w-full text-left px-4 py-2 text-sm hover-elevate active-elevate-2" data-testid={`button-mobile-${subitem.title.toLowerCase().replace(/\s+/g, '-')}`}>
                            {subitem.title}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href} to={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <div className={`w-full text-left px-4 py-2 rounded-md ${location === item.href ? 'bg-secondary' : ''} hover-elevate active-elevate-2`} data-testid={`button-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.title}
                  </div>
                </Link>
              )
            ))}
            <Button asChild className="w-full" data-testid="button-mobile-contact">
              <a href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
