import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { productPath, products } from "@/lib/products";
import { coreMessage, verticals } from "@/lib/verticals";
import { LogoMark } from "@/components/LogoMark";

const footerColumns = [
  {
    heading: "Products",
    links: products.map(({ id, name }) => ({ title: name, href: productPath(id) })),
  },
  {
    heading: "Services",
    links: verticals.filter(({ href }) => href !== "/products").map(({ title, href }) => ({ title, href })),
  },
  {
    heading: "Company",
    links: [
      { title: "About Us", href: "/about" },
      { title: "Industries", href: "/industries" },
      { title: "Career", href: "/career" },
      { title: "Contact Us", href: "/contact" },
    ],
  },
];

const linkClass = "text-muted-foreground hover:text-primary transition-colors";

export function Footer() {
  return (
    <footer className="section-tint text-muted-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 mb-8">
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <LogoMark className="w-11 h-11" />
              <span className="text-xl font-bold text-[hsl(var(--brand-navy))] whitespace-nowrap">RedPluto Analytics</span>
            </div>
            <p className="mb-3 font-medium text-[hsl(var(--brand-navy))]">Your Data, Our Expertise</p>
            <p className="mb-4 leading-relaxed max-w-sm">
              {coreMessage}
            </p>
            <a href="https://www.linkedin.com/company/redpluto-analytics/" className="w-11 h-11 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors inline-flex items-center justify-center text-primary" aria-label="RedPluto Analytics on LinkedIn" data-testid="link-linkedin">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {footerColumns.map(({ heading, links }) => (
            <div key={heading} className="lg:col-span-2">
              <h3 className="font-semibold text-[hsl(var(--brand-navy))] mb-3">{heading}</h3>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${linkClass} inline-block py-1`} data-testid={`link-footer-${link.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h3 className="font-semibold text-[hsl(var(--brand-navy))] mb-3">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>
                  <a href="tel:+918668654995" className={`${linkClass} block whitespace-nowrap`} data-testid="link-phone">
                    +91 8668654995
                  </a>
                  <a href="tel:+919663229496" className={`${linkClass} block whitespace-nowrap mt-1`} data-testid="link-phone-2">
                    +91 9663229496
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Bengaluru | Pune</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex flex-col sm:flex-row items-center gap-x-6 gap-y-2">
            <p>© {new Date().getFullYear()} RedPluto Analytics. All rights reserved.</p>
            <Link href="/privacy-policy" className={`${linkClass} py-1`} data-testid="link-footer-privacy-policy">
              Privacy Policy
            </Link>
          </div>
          <a href="mailto:info@redplutoanalytics.com" className={`${linkClass} inline-flex items-center gap-2 py-1`} data-testid="link-email">
            <Mail className="w-4 h-4" />
            info@redplutoanalytics.com
          </a>
        </div>
      </div>
    </footer>
  );
}
