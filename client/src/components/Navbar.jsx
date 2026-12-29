import { useState } from "react";
import { Link ,useLocation } from "wouter";
//import { Link } from "react-router-dom";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import { productPath, products } from "@/lib/products";
import { verticals } from "@/lib/verticals";
import { LogoMark } from "@/components/LogoMark";

const navItems = [
  { title: "Home", href: "/" },
  {
    title: "Products",
    submenu: [
      ...products.map(({ id, name, summary }) => ({ title: name, subtitle: summary, href: productPath(id) })),
      { title: "All Products", subtitle: "See All Four Together", href: "/products" },
    ],
  },
  {
    title: "Services",
    submenu: verticals
      .filter(({ href }) => href !== "/products")
      .map(({ title, category, href }) => ({ title, subtitle: category, href })),
  },
  { title: "Industries", href: "/industries" },
  { title: "About Us", href: "/about" },
  { title: "Career", href: "/career" },
];

const isActive = (item, location) =>
  item.submenu
    ? item.submenu.some((sub) => sub.href === location)
    : item.href === location;

const activeClass = "bg-primary/10 text-link font-semibold";

// Underline that grows on hover and keyboard focus.
const underlineClass =
  "before:absolute before:inset-x-3 before:bottom-1 before:h-0.5 before:origin-left before:scale-x-0 before:rounded-full before:bg-primary before:transition-transform before:duration-200 hover:before:scale-x-100 focus-visible:before:scale-x-100";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-background/90 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.5rem]">
          <Link to="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md cursor-pointer transition-all">
              <LogoMark className="w-11 h-11" />
              <span className="text-lg xl:text-xl font-bold text-[hsl(var(--brand-navy))] whitespace-nowrap">
                RedPluto Analytics
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center xl:gap-1">
            {navItems.map((item) => (
              item.submenu ? (
                <div key={item.title} className="relative"
                  onMouseEnter={() => setOpenMenu(item.title)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpenMenu(null)}
                >
                  <Button
                    variant="ghost"
                    aria-current={isActive(item, location) ? "page" : undefined}
                    className={`gap-1 px-3 xl:px-4 ${underlineClass} ${isActive(item, location) ? activeClass : ""}`}
                    data-testid={`button-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    aria-expanded={openMenu === item.title}
                    onClick={() => setOpenMenu(item.title)}
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === item.title ? 'rotate-180' : ''}`} />
                  </Button>
                  {openMenu === item.title && (
                    <div className="absolute top-full left-0 w-80 bg-background dark:bg-card border border-border rounded-lg shadow-xl p-2 animate-in fade-in slide-in-from-top-1 duration-200">
                      {item.submenu.map((subitem) => (
                        <Link key={subitem.href} to={subitem.href} onClick={() => setOpenMenu(null)} className="block rounded-md px-3 py-2.5 text-sm hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors" data-testid={`link-${subitem.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          <span className="block font-medium">{subitem.title}</span>
                          <span className="block text-xs text-muted-foreground">{subitem.subtitle}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Button
                  key={item.href}
                  asChild
                  variant="ghost"
                    aria-current={isActive(item, location) ? "page" : undefined}
                  className={`px-3 xl:px-4 ${underlineClass} ${isActive(item, location) ? activeClass : ""}`}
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
              aria-label="Toggle theme"
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button asChild className="hidden lg:flex" data-testid="button-contact">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-11 w-11"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden animate-in fade-in slide-in-from-top-2 duration-200 border-t border-border bg-background max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              item.submenu ? (
                <div key={item.title}>
                  <Button
                    variant="ghost"
                    className="w-full justify-between min-h-11 text-base font-normal"
                    aria-expanded={openMenu === item.title}
                    onClick={() => setOpenMenu(openMenu === item.title ? null : item.title)}
                    data-testid={`button-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === item.title ? 'rotate-180' : ''}`} />
                  </Button>
                  {openMenu === item.title && (
                    <div className="pl-4 mt-2 space-y-1 animate-in fade-in slide-in-from-top-1 duration-200">
                      {item.submenu.map((subitem) => (
                        <Link key={subitem.href} to={subitem.href} onClick={() => setMobileMenuOpen(false)}>
                          <div className="w-full text-left px-4 py-3 text-sm rounded-md hover-elevate active-elevate-2" data-testid={`button-mobile-${subitem.title.toLowerCase().replace(/\s+/g, '-')}`}>
                            <span className="block font-medium">{subitem.title}</span>
                            <span className="block text-xs text-muted-foreground">{subitem.subtitle}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href} to={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <div className={`w-full text-left px-4 py-2.5 rounded-md ${location === item.href ? activeClass : ''} hover-elevate active-elevate-2`} data-testid={`button-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.title}
                  </div>
                </Link>
              )
            ))}
            <Button asChild size="lg" className="w-full" data-testid="button-mobile-contact">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
