import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-hardware.jpg";

const stats = [
  { value: "10M+", label: "Units Annually" },
  { value: "99.9%", label: "Accuracy Rate" },
  { value: "ISO", label: "Compliant Process" },
];

const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          <div className="animate-fade-in-up">
            <p className="label-caps mb-4">OEM & Distribution Packaging</p>
            <h1>Precision Packaging for OEMs & Distributors</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-[50ch]">
              Zero-error hardware kitting and heat-sealed polybagging at scale. We handle the small parts so you can build the big ones.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-industrial">
                Get a Quote
              </Link>
              <Link to="/capabilities" className="btn-outline-industrial">
                Our Capabilities
              </Link>
            </div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            <img
              src={heroImage}
              alt="Precision organized hardware kit with nuts, bolts, washers, and screws"
              className="w-full rounded-sm object-cover aspect-[4/3]"
              style={{ boxShadow: "var(--shadow-low)" }}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-accent">
        <div className="container-narrow section-padding py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-left">
                <p className="stat-number text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Legacy */}
      <section className="section-padding">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="label-caps mb-3">Our Legacy</p>
            <h2>Kitting without the complexity.</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              From 50-piece furniture kits to high-tensile automotive fasteners, our heat-sealed polybags ensure every part arrives accounted for. What started as a local shop has grown into a trusted OEM powerhouse—serving manufacturers who demand accuracy, consistency, and on-time delivery at scale.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Our mission is simple: eliminate packaging errors from your supply chain. Every bag we seal is verified, labeled, and ready for your production line.
            </p>
            <Link to="/contact" className="btn-industrial inline-block mt-8 text-sm">
              Start a Conversation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
