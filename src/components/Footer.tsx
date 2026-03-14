import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container-narrow section-padding py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-display font-bold text-lg tracking-tight text-foreground mb-2">PrecisionPak</p>
          <p className="text-sm text-muted-foreground max-w-xs">
            Precision hardware kitting and heat-sealed polybagging for OEMs and distributors.
          </p>
        </div>
        <div>
          <p className="label-caps mb-3">Navigation</p>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150">Home</Link>
            <Link to="/capabilities" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150">Capabilities</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150">Contact</Link>
          </div>
        </div>
        <div>
          <p className="label-caps mb-3">Contact</p>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>info@precisionpak.com</span>
            <span>(555) 234-5678</span>
            <span>1200 Industrial Blvd, Suite 400</span>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-6 border-t border-border text-xs text-muted-foreground">
        © {new Date().getFullYear()} PrecisionPak. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
