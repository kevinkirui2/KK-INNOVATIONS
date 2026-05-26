import { createFileRoute } from "@tanstack/react-router";
import { Check, Mail, Phone, MessageCircle, Wrench, Sparkles, Rocket, Users, Heart, ExternalLink, Image as ImageIcon } from "lucide-react";
import logo from "./assets/logo.png";
import ekonnect from "./assets/ekonnect.png";
import sangah from "./assets/sangah.png";
import ikhoni from "./assets/ikhoni.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KK Innovations — Simple Websites for Businesses" },
      { name: "description", content: "KK Innovations builds simple, responsive websites for barbershops, salons, restaurants, gyms, clinics and CS final-year projects in Kenya." },
      { property: "og:title", content: "KK Innovations — Simple Websites for Businesses" },
      { property: "og:description", content: "Affordable, responsive websites and CS projects. Inquire on WhatsApp." },
    ],
  }),
  component: App,
});

const PHONE = "254743928989";
const EMAIL = "smoothdime@gmail.com";

const waLink = (pkg) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(
    `Hi KK Innovations, I'd like to inquire about the ${pkg}.`
  )}`;

const packages = [
  {
    name: "Basic Starter Package",
    price: "8,500",
    tagline: "Perfect for modern small business websites",
    tech: "React + Tailwind CSS",
    features: [
      "1–5 pages",
      "Fully responsive React website",
      "Fast modern UI",
      "Client handles hosting",
      "Clean animated layout",
    ],
    examples: ["Barber Shop", "Salon", "Restaurant", "Portfolio"],
  },
  {
    name: "Final Year CS Project",
    price: "7,000",
    tagline: "Modern university-ready system",
    tech: "React + Node.js + Mysql",
    features: [
      "Full system with database",
      "Mysql authentication & storage",
      "Clean documented code",
      "Demo-ready",
      "Source files included",
    ],
    examples: ["Library System", "POS System", "Hostel Management"],
  },
  {
    name: " Business Website",
    price: "15,000",
    tagline: "Business website with online booking",
    tech: "React + Firebase",
    features: [
      "Online booking system",
      "Up to 8 pages",
      "Fully responsive",
      "Inquiry & contact forms",
      "Admin dashboard support",
    ],
    examples: ["Clinics", "Gyms", "Barbershops & more"],
    highlight: true,
  },
];

const projects = [
  {
    name: "Ikhoni Snack Delivery",
    category: "CS Project",
    url: "https://ikhonii.vercel.app/",
    image: ikhoni,
  },
  {
    name: "Sangah Enterprise",
    category: "React Business Website",
    url: "https://sangah.co.ke/",
    image: sangah,
  },
  {
    name: "Ekconnect Travel",
    category: " CS Project",
    url: "#",
    image: ekonnect,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="KK Innovations logo" className="h-10 w-10 rounded-lg object-contain" />
            <span className="font-display text-lg font-bold">KK Innovations</span>
          </a>
          <div className="hidden gap-8 md:flex">
            <a href="#about" className="text-sm text-muted-foreground transition hover:text-foreground">About</a>
            <a href="#packages" className="text-sm text-muted-foreground transition hover:text-foreground">Packages</a>
            <a href="#work" className="text-sm text-muted-foreground transition hover:text-foreground">Our Work</a>
            <a href="#contact" className="text-sm text-muted-foreground transition hover:text-foreground">Contact</a>
          </div>
        
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-20"
          style={{ backgroundImage: "var(--gradient-hero)" }}
        />
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Simple websites that just work
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
            Websites that grow your{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-hero)" }}
            >
              business.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            KK Innovations builds clean, responsive websites and student projects — fast, affordable, and tailored to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#packages"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition hover:opacity-90"
            >
              View Packages
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-secondary"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-y border-border bg-secondary/30">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">About Us</span>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Big ideas. Real results.</h2>
            <p className="mt-5 text-muted-foreground">
              KK Innovations is a Kenyan web studio focused on helping small businesses and students get online without the overwhelm. We build clean, fast, responsive websites and reliable CS projects — at prices that make sense.
            </p>
            <p className="mt-3 text-muted-foreground">
              From your first barbershop site to a full booking system for your clinic, we keep it simple, honest, and on time.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Rocket, title: "Fast Delivery", desc: "Most projects ship in under 2 weeks." },
              { icon: Heart, title: "Made With Care", desc: "Every pixel handled with attention." },
              { icon: Users, title: "Client First", desc: "We listen, then we build." },
              { icon: Sparkles, title: "Modern Stack", desc: "Responsive, fast, future-proof." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="inline-flex rounded-xl bg-primary/10 p-2.5 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold md:text-5xl">Our Packages</h2>
          <p className="mt-3 text-muted-foreground">Pick what fits. Inquire on WhatsApp to get started.<br></br><span className="text-red-500 font-bold"> 20% Deposit required before commencement.</span></p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-8 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] ${
                p.highlight ? "border-primary/40" : "border-border"
              }`}
              style={{ backgroundImage: "var(--gradient-card)" }}
            >
              {p.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-sm font-medium text-muted-foreground">KSh</span>
                <span className="text-4xl font-bold">{p.price}</span>
              </div>

              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Examples</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.examples.map((ex) => (
                    <span key={ex} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={waLink(p.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-whatsapp-foreground transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" /> Inquire on WhatsApp
              </a>
            </article>
          ))}
        </div>

        {/* Maintenance notice */}
        <div
          id="maintenance"
          className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-accent p-3 text-accent-foreground">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Maintenance & Updates</h3>
              <p className="text-sm text-muted-foreground">
                Any maintenance or updates after delivery is charged at a flat rate of{" "}
                <span className="font-semibold text-foreground">KSh 600</span>.
              </p>
            </div>
          </div>
          <a
            href={waLink("maintenance services")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:bg-secondary"
          >
            Request Maintenance
          </a>
        </div>
      </section>

      {/* Websites Created */}
      <section id="work" className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Work</span>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">Websites we've created</h2>
              <p className="mt-3 text-muted-foreground">A peek at some of the projects we've shipped.</p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((proj) => (
              <a
                key={proj.name}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
              >
     <div className="relative aspect-video overflow-hidden">
  <img
    src={proj.image}
    alt={proj.name}
    className="h-full w-full object-cover transition group-hover:scale-102"
  />

                  
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h3 className="font-bold">{proj.name}</h3>
                    <p className="text-xs text-muted-foreground">{proj.category}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground transition group-hover:text-foreground" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold md:text-5xl">Let's build something.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Have a project in mind? Reach out and we'll get back to you the same day.
            </p>
          </div>
          <div className="space-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:shadow-[var(--shadow-card)]"
            >
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><Mail className="h-5 w-5" /></div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</p>
                <p className="font-semibold">{EMAIL}</p>
              </div>
            </a>
            <a
              href={`tel:+${PHONE}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:shadow-[var(--shadow-card)]"
            >
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><Phone className="h-5 w-5" /></div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</p>
                <p className="font-semibold">+254 743 928 989</p>
              </div>
            </a>
            <a
              href={waLink("your services")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-whatsapp p-5 text-whatsapp-foreground transition hover:opacity-90"
            >
              <div className="rounded-xl bg-white/20 p-3"><MessageCircle className="h-5 w-5" /></div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider opacity-80">WhatsApp</p>
                <p className="font-semibold">Chat with us now</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} KK Innovations. All rights reserved.
      </footer>
    </div>
  );
}
export default App;
