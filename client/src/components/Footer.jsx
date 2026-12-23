import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import Logo from "../assets/redPlutoLogo.png"

const footerLinks = {
  company: [
    { title: "About Us", href: "/about" },
    { title: "Our Expertise", href: "/expertise" },
    { title: "Advisory & Consulting", href: "/advisory" },
    { title: "Career", href: "/career" },
  ],
  services: [
    { title: "Generative AI and ML", href: "/expertise#ai-ml" },
    { title: "Web and Mobile Development", href: "/expertise#web-dev-mobile" },
    { title: "Cloud and DevOps", href: "/expertise#cloud" },
    { title: "Data Engineering", href: "/expertise#data-engineering" },
  ],
  resources: [
    { title: "Blogs", href: "/blogs" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "Whitepapers", href: "/whitepapers" },
    { title: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md">
                <img src={Logo} alt="logo" />
                </div>
              <span className="text-xl font-bold">RedPluto Analytics</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Your strategic partners in harnessing the full potential of your data through advanced analytics and AI.
            </p>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/company/redpluto-analytics/" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover-elevate active-elevate-2" data-testid="link-linkedin">
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
              {/* <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover-elevate active-elevate-2" data-testid="link-twitter">
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover-elevate active-elevate-2" data-testid="link-facebook">
                <Facebook className="w-5 h-5 text-primary" />
              </a> */}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors hover-elevate inline-block px-1 py-0.5" data-testid={`link-footer-${link.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors hover-elevate inline-block px-1 py-0.5" data-testid={`link-footer-${link.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <a href="mailto:info@redplutoanalytics.com" className="hover:text-foreground transition-colors" data-testid="link-email">
                  info@redplutoanalytics.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-foreground transition-colors" data-testid="link-phone">
                  +91 8668654995 / +91 9663229496
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <span>Bengaluru | Pune</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} RedPluto Analytics. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-terms">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
