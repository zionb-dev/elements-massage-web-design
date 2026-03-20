import { Link } from "wouter";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="block">
              <span className="font-serif text-2xl font-medium tracking-wide text-foreground">
                elements massage<sup className="text-xs text-primary">®</sup>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mt-4 max-w-xs">
              At Elements Massage Frisco-Stonebriar, we provide personalized, therapeutic massage to meet your unique needs and promote overall well-being.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#memberships" className="hover:text-primary transition-colors">Wellness Program</a></li>
              <li><a href="#why-us" className="hover:text-primary transition-colors">The Elements Way</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Client Reviews</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-foreground">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>6101 Preston Rd Suite 800<br />Frisco, TX 75034</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:9723779900" className="hover:text-primary transition-colors">(972) 377-9900</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:frisco@elementsmassage.com" className="hover:text-primary transition-colors">frisco@elementsmassage.com</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-foreground">Studio Hours</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Mon - Fri</span>
                <span className="text-foreground">9:00 AM - 9:00 PM</span>
              </li>
              <li className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Saturday</span>
                <span className="text-foreground">9:00 AM - 7:00 PM</span>
              </li>
              <li className="flex items-center justify-between pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Sunday</span>
                <span className="text-foreground">9:00 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Elements Massage Frisco-Stonebriar. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
