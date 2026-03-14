import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Inquiry submitted! We'll respond within 24 hours.");
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <p className="label-caps mb-3">Get in Touch</p>
        <h1 className="text-4xl md:text-5xl">Contact Us</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-[55ch]">
          Ready to streamline your hardware kitting? Send us your specs and we'll deliver a quote within 24 hours.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form — 60% */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="label-caps block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-border rounded-sm px-4 py-3 text-sm bg-card text-foreground focus:outline-none focus:border-primary transition-colors duration-150"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label className="label-caps block mb-2">Company</label>
                <input
                  type="text"
                  required
                  className="w-full border border-border rounded-sm px-4 py-3 text-sm bg-card text-foreground focus:outline-none focus:border-primary transition-colors duration-150"
                  placeholder="Acme Manufacturing"
                />
              </div>
            </div>
            <div>
              <label className="label-caps block mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full border border-border rounded-sm px-4 py-3 text-sm bg-card text-foreground focus:outline-none focus:border-primary transition-colors duration-150"
                placeholder="jane@acme.com"
              />
            </div>
            <div>
              <label className="label-caps block mb-2">Phone</label>
              <input
                type="tel"
                className="w-full border border-border rounded-sm px-4 py-3 text-sm bg-card text-foreground focus:outline-none focus:border-primary transition-colors duration-150"
                placeholder="(555) 000-0000"
              />
            </div>
            <div>
              <label className="label-caps block mb-2">Project Details</label>
              <textarea
                required
                rows={5}
                className="w-full border border-border rounded-sm px-4 py-3 text-sm bg-card text-foreground focus:outline-none focus:border-primary transition-colors duration-150 resize-none"
                placeholder="Tell us about your kitting requirements: part types, quantities, bag sizes, labeling needs…"
              />
            </div>
            <button type="submit" disabled={submitting} className="btn-industrial text-sm disabled:opacity-60">
              {submitting ? "Sending…" : "Submit Inquiry"}
            </button>
          </form>

          {/* Info — 40% */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="label-caps mb-3">Direct Contact</p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">info@precisionpak.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">(555) 234-5678</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">1200 Industrial Blvd, Suite 400<br/>Cincinnati, OH 45202</span>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-sm p-6 bg-accent">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={18} className="text-primary" />
                <p className="font-display font-semibold text-sm">Response Time Guarantee</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Quotes delivered within 24 hours. For urgent requests, call us directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
