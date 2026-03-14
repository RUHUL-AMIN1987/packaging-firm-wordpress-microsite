import { Link } from "react-router-dom";
import sortingImg from "@/assets/workflow-sorting.jpg";
import sealingImg from "@/assets/workflow-sealing.jpg";
import labelingImg from "@/assets/workflow-labeling.jpg";

const steps = [
  {
    num: "01",
    title: "Sorting & Counting",
    desc: "Automated counting and verification systems ensure exact quantities in every kit. Parts are inspected and sorted before packaging begins.",
    img: sortingImg,
    alt: "Industrial automated sorting machine for hardware parts",
  },
  {
    num: "02",
    title: "Heat Sealing",
    desc: "Industrial-grade heat-seal equipment creates durable, tamper-evident closures. Every bag is sealed to withstand transit and storage conditions.",
    img: sealingImg,
    alt: "Heat sealing machine sealing polybags with hardware",
  },
  {
    num: "03",
    title: "Labeling & SKU Tracking",
    desc: "Custom thermal transfer printing applies barcodes, part numbers, and SKU labels. Full traceability from our facility to your production line.",
    img: labelingImg,
    alt: "Thermal label printer for SKU tracking",
  },
];

const specs = [
  { label: "Bag Sizes", value: '2"×2" to 12"×15"' },
  { label: "Materials", value: "2mil – 6mil Polyethylene" },
  { label: "Closure Type", value: "High-strength heat seal" },
  { label: "Labeling", value: "Thermal transfer, barcode, custom" },
  { label: "Volume", value: "Prototype to 10M+ units/year" },
];

const kitTypes = [
  { title: "Furniture Assembly", desc: "Cam locks, dowels, screws, and confirmat fasteners organized by step." },
  { title: "Automotive Fasteners", desc: "High-tensile bolts, lock nuts, and washers kitted to spec." },
  { title: "Electronics Mounting", desc: "Standoffs, machine screws, and clip nuts for chassis assembly." },
  { title: "General Hardware", desc: "Mixed kits of anchors, hooks, and general-purpose fasteners." },
];

const Capabilities = () => {
  return (
    <>
      {/* Header */}
      <section className="section-padding pb-8 md:pb-12">
        <div className="container-narrow">
          <p className="label-caps mb-3">What We Do</p>
          <h1 className="text-4xl md:text-5xl">Capabilities</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[60ch]">
            End-to-end hardware kitting—from bulk components to labeled, heat-sealed polybags ready for your production line.
          </p>
        </div>
      </section>

      {/* Workflow */}
      <section className="section-padding pt-0">
        <div className="container-narrow space-y-16">
          {steps.map((step) => (
            <div key={step.num} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <span className="stat-number text-primary/30">{step.num}</span>
                <h3 className="mt-2">{step.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-[50ch]">{step.desc}</p>
              </div>
              <div className="order-1 lg:order-2">
                <img
                  src={step.img}
                  alt={step.alt}
                  className="w-full rounded-sm object-cover aspect-video"
                  style={{ boxShadow: "var(--shadow-low)" }}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Specs Table */}
      <section className="bg-accent">
        <div className="container-narrow section-padding">
          <p className="label-caps mb-3">Technical Specifications</p>
          <h2>Packaging Specs</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full max-w-2xl">
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec.label} className="border-b border-border">
                    <td className="py-4 pr-8 text-sm font-medium text-foreground whitespace-nowrap">{spec.label}</td>
                    <td className="py-4 text-sm text-muted-foreground">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Kit Types */}
      <section className="section-padding">
        <div className="container-narrow">
          <p className="label-caps mb-3">Industries Served</p>
          <h2>Kit Types</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {kitTypes.map((kit) => (
              <div
                key={kit.title}
                className="border border-border bg-card rounded-sm p-6 transition-shadow duration-150 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold">{kit.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{kit.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/contact" className="btn-industrial text-sm">
              Request a Custom Kit Quote →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Capabilities;
