import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  House,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  SprayCan,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import heroImage from "@/assets/maw-cleaning-hero.jpg";
import officeImage from "@/assets/maw-cleaning-office.jpg";
import kitchenImage from "@/assets/maw-cleaning-kitchen.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAW SERVICES PTY LTD | Professional Cleaning in Broadmeadows" },
      { name: "description", content: "A cleaner space, a better life. Request a cleaning quote from MAW SERVICES PTY LTD, serving Broadmeadows and the surrounding Melbourne community." },
      { property: "og:title", content: "MAW SERVICES PTY LTD | Professional Cleaning" },
      { property: "og:description", content: "Professional residential and commercial cleaning services in Broadmeadows, Victoria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const navItems = [
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why MAW", href: "#why-maw" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    name: "Residential cleaning",
    icon: House,
    description: "A considered clean for living spaces, bedrooms and the everyday places that make a house feel like home.",
    image: kitchenImage,
    imageAlt: "Bright, freshly cleaned kitchen with stone counters and soft daylight",
    imageSize: "landscape",
  },
  {
    name: "Commercial cleaning",
    icon: Building2,
    description: "Fresh, welcoming environments for businesses and shared commercial spaces.",
    image: officeImage,
    imageAlt: "Clean contemporary commercial office with glass meeting rooms",
    imageSize: "landscape",
  },
  {
    name: "Office cleaning",
    icon: Sparkles,
    description: "Thoughtful cleaning for desks, meeting rooms and the spaces where work happens.",
    image: officeImage,
    imageAlt: "Sunlit office meeting room prepared for the working day",
    imageSize: "portrait",
  },
  {
    name: "Deep cleaning",
    icon: SprayCan,
    description: "A detailed clean for when your space needs extra care, from top to bottom.",
    image: kitchenImage,
    imageAlt: "Detailed kitchen surfaces and fixtures after a clean",
    imageSize: "portrait",
  },
  {
    name: "Kitchen & bathroom",
    icon: Sparkles,
    description: "Focused attention for the rooms that benefit most from a fresh, hygienic feel.",
    image: kitchenImage,
    imageAlt: "Spotless modern kitchen, tap and clean surfaces",
    imageSize: "landscape",
  },
  {
    name: "General cleaning",
    icon: BadgeCheck,
    description: "Flexible cleaning support shaped around the needs of your property.",
    image: heroImage,
    imageAlt: "Professional cleaner caring for a bright modern Australian home",
    imageSize: "landscape",
  },
];

const values = [
  ["Professional service", "A respectful, attentive approach to every property and every request."],
  ["Attention to detail", "Careful cleaning with an eye for the small things that make a space feel fresh."],
  ["Reliable communication", "Clear, friendly communication from your first enquiry through to your clean."],
  ["Customer satisfaction", "Your needs guide the conversation, so the service can suit your space."],
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="inline-flex items-center gap-3" aria-label="MAW SERVICES home">
      <span className={`grid size-11 place-items-center rounded-full ${light ? "bg-primary-foreground/10 text-brand-aqua" : "bg-secondary text-primary"}`}>
        <Sparkles size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className={`block text-[0.95rem] font-bold tracking-[0.08em] ${light ? "text-primary-foreground" : "text-foreground"}`}>MAW</span>
        <span className={`block text-[0.65rem] font-semibold tracking-[0.13em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>SERVICES PTY LTD</span>
      </span>
    </a>
  );
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="home" className="overflow-hidden bg-background">
      <div className="border-b border-border bg-brand-deep text-primary-foreground">
        <div className="maw-container flex min-h-9 items-center justify-between gap-3 py-2 text-xs">
          <span className="tracking-wide text-primary-foreground/80">A cleaner space. A better day.</span>
          <a className="inline-flex items-center gap-2 font-semibold" href="tel:0414076006"><Phone size={13} aria-hidden="true" /> 0414 076 006</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="maw-container flex h-[4.75rem] items-center justify-between">
          <BrandMark />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">{item.label}</a>)}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a href="tel:0414076006" className="text-sm font-semibold text-foreground">0414 076 006</a>
            <Button asChild className="h-10 rounded-sm px-5"><a href="#quote">Get a quote <ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <Button asChild size="sm" className="rounded-sm"><a href="#quote">Get a quote</a></Button>
            <Button variant="ghost" size="icon" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-5 py-4 lg:hidden" aria-label="Mobile navigation">
            <div className="maw-container flex flex-col gap-1">
              {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="py-3 text-sm font-semibold text-foreground">{item.label}</a>)}
              <a href="tel:0414076006" className="flex items-center gap-2 py-3 text-sm font-semibold text-primary"><Phone size={16} aria-hidden="true" /> 0414 076 006</a>
            </div>
          </nav>
        )}
      </header>

      <section className="relative isolate flex min-h-[620px] items-center md:min-h-[700px]" aria-labelledby="hero-title">
        <img src={heroImage} alt="Professional cleaner at work in a bright modern Australian home" width={1536} height={1024} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-hero-wash" />
        <div className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-brand-deep/80 via-brand-deep/45 to-transparent" />
        <div className="maw-container grid items-center gap-10 py-16 lg:grid-cols-[1fr_22rem] lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 border border-primary-foreground/35 bg-primary-foreground/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground backdrop-blur-sm">
              <span className="size-2 rounded-full bg-brand-aqua" /> Broadmeadows, Victoria
            </div>
            <h1 id="hero-title" className="maw-hero-title max-w-3xl text-5xl sm:text-6xl md:text-7xl">A cleaner space.<br /><span className="text-brand-aqua">A better life.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-hero-text/90 sm:text-lg">Professional cleaning services you can trust. We help create cleaner, fresher and more welcoming spaces.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-sm bg-primary-foreground px-6 text-primary hover:bg-primary-foreground/90"><a href="#quote">Get a free quote <ArrowUpRight aria-hidden="true" /></a></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-sm border-primary-foreground/50 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><a href="#services">Explore services <ArrowDown aria-hidden="true" /></a></Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-primary-foreground/90">
              {[["Considered care", Check], ["Homes & businesses", Check], ["Local contact", Check]].map(([text, Icon]) => {
                const ItemIcon = Icon as typeof Check;
                return <span key={text as string} className="inline-flex items-center gap-2"><ItemIcon size={15} className="text-brand-aqua" aria-hidden="true" />{text as string}</span>;
              })}
            </div>
          </div>
          <aside className="hidden border border-primary-foreground/25 bg-primary-foreground/10 p-6 text-primary-foreground backdrop-blur-md lg:block">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/80">MAW Services</span>
              <Sparkles className="text-brand-aqua" size={18} aria-hidden="true" />
            </div>
            <p className="font-display text-2xl leading-snug">“Make room for what matters.”</p>
            <div className="my-5 h-px bg-primary-foreground/20" />
            <p className="text-sm leading-relaxed text-primary-foreground/75">A thoughtful approach to cleaning, shaped around your home or workplace.</p>
            <a href="#about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-aqua">Meet MAW <ArrowRight size={16} aria-hidden="true" /></a>
          </aside>
        </div>
        <a href="#about" aria-label="Scroll to about MAW Services" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-primary-foreground/80 md:flex">Scroll to discover <ArrowDown size={14} aria-hidden="true" /></a>
      </section>

      <section id="about" className="bg-background py-20 md:py-28">
        <div className="maw-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
          <div className="relative">
            <div className="absolute -left-4 -top-5 -z-0 size-24 border-l border-t border-brand-aqua" />
            <img src={kitchenImage} alt="Fresh, sunlit modern kitchen with clean surfaces" loading="lazy" width={1200} height={912} className="relative aspect-[4/3] w-full object-cover" />
            <div className="absolute -bottom-5 right-4 max-w-[15rem] border border-border bg-background px-5 py-4 shadow-sm">
              <p className="font-display text-xl text-foreground">Care in every detail.</p>
              <p className="mt-1 text-xs text-muted-foreground">MAW SERVICES PTY LTD</p>
            </div>
          </div>
          <div className="pt-3 lg:py-8">
            <p className="maw-eyebrow">A little about us</p>
            <h2 className="maw-section-title mt-4 max-w-xl text-4xl sm:text-5xl">A fresh perspective on clean.</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">MAW SERVICES PTY LTD provides cleaning services for residential and commercial spaces. We believe a clean environment can feel more welcoming, comfortable and ready for the day ahead.</p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">From your first enquiry, our focus is understanding your space and giving your request thoughtful attention.</p>
            <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
              <span className="grid size-11 place-items-center rounded-full bg-secondary text-primary"><Sparkles size={20} aria-hidden="true" /></span>
              <div><p className="font-semibold text-foreground">MAW SERVICES PTY LTD</p><p className="mt-1 text-sm text-muted-foreground">ABN 16 701 306 747 · Active</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-surface-soft py-20 md:py-28">
        <div className="maw-container">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div><p className="maw-eyebrow">What we can help with</p><h2 className="maw-section-title mt-4 text-4xl sm:text-5xl">Cleaning for your kind of space.</h2></div>
            <p className="max-w-md leading-relaxed text-muted-foreground">Tell us what your property needs and we’ll discuss a cleaning service that suits your enquiry.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.name} className="group border border-border bg-card transition-shadow duration-300 hover:shadow-md">
                  <div className="relative overflow-hidden">
                    <img src={service.image} alt={service.imageAlt} loading="lazy" width={service.image === heroImage ? 1536 : 1200} height={service.image === heroImage ? 1024 : 912} className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] ${service.imageSize === "portrait" ? "aspect-[16/8]" : "aspect-[16/9]"}`} />
                    <span className="absolute left-4 top-4 grid size-10 place-items-center border border-primary-foreground/30 bg-background/90 text-primary"><Icon size={19} aria-hidden="true" /></span>
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex items-center justify-between gap-4"><span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">0{index + 1}</span><span className="h-px flex-1 bg-border" /></div>
                    <h3 className="font-display text-2xl text-foreground">{service.name}</h3>
                    <p className="mt-3 min-h-[3.25rem] text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    <a href="#quote" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">Ask about this service <ArrowRight size={16} aria-hidden="true" /></a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why-maw" className="bg-background py-20 md:py-28">
        <div className="maw-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div><p className="maw-eyebrow">The MAW approach</p><h2 className="maw-section-title mt-4 text-4xl sm:text-5xl">Good cleaning feels like care.</h2><p className="mt-6 max-w-lg leading-7 text-muted-foreground">Every property is different. We listen to what matters to you and bring a professional, detail-minded approach to the conversation.</p><Button asChild variant="outline" className="mt-7 h-11 rounded-sm"><a href="#quote">Talk with our team <ArrowUpRight aria-hidden="true" /></a></Button></div>
          <div className="grid gap-0 sm:grid-cols-2">
            {values.map(([title, text], index) => (
              <div key={title} className={`border-border py-6 ${index < 2 ? "sm:border-b" : ""} ${index % 2 === 0 ? "sm:pr-8 sm:border-r" : "sm:pl-8"} ${index >= 2 ? "sm:pt-8" : ""}`}>
                <span className="mb-5 grid size-10 place-items-center rounded-full bg-secondary text-primary"><Check size={18} aria-hidden="true" /></span>
                <h3 className="font-display text-xl text-foreground">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bg-brand-deep py-20 text-primary-foreground md:py-24">
        <div className="maw-container">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua">Clean spaces, considered</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">A look at the difference.</h2></div><p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70">Bright, cared-for spaces that feel ready to welcome you in.</p></div>
          <div className="grid gap-4 md:grid-cols-12">
            <figure className="relative overflow-hidden md:col-span-7"><img src={heroImage} alt="Airy living room and kitchen in a modern home" loading="lazy" width={1536} height={1024} className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02] md:aspect-[1.35/1]" /><figcaption className="absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium">Home, freshened for the day</figcaption></figure>
            <div className="grid gap-4 md:col-span-5">
              <figure className="relative overflow-hidden"><img src={officeImage} alt="Light-filled, clean commercial office interior" loading="lazy" width={1200} height={912} className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]" /><figcaption className="absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium">A clear space to work</figcaption></figure>
              <figure className="relative overflow-hidden"><img src={kitchenImage} alt="Clean kitchen counters, chrome tap, and fresh white towel" loading="lazy" width={1200} height={912} className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]" /><figcaption className="absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium">Thoughtful finishing touches</figcaption></figure>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className="bg-surface-soft py-20 md:py-28">
        <div className="maw-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:py-5"><p className="maw-eyebrow">Start a conversation</p><h2 className="maw-section-title mt-4 text-4xl sm:text-5xl">Tell us about your space.</h2><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Share a few details and your enquiry will be securely sent to MAW SERVICES PTY LTD.</p>
            <div className="mt-8 border-t border-border pt-6"><p className="text-sm font-semibold text-foreground">Prefer to get in touch directly?</p><a href="tel:0414076006" className="mt-4 flex items-center gap-3 text-sm font-semibold text-primary"><span className="grid size-10 place-items-center rounded-full bg-background"><Phone size={18} aria-hidden="true" /></span>0414 076 006</a><a href="mailto:Maw618954@gmail.com" className="mt-3 flex items-center gap-3 text-sm font-semibold text-primary"><span className="grid size-10 place-items-center rounded-full bg-background"><Mail size={18} aria-hidden="true" /></span>maw698154@gmail.com</a></div>
          </div>
          <div className="border border-border bg-card p-5 shadow-sm sm:p-8"><QuoteForm /></div>
        </div>
      </section>

      <section id="contact" className="bg-background py-16 md:py-20">
        <div className="maw-container grid gap-9 md:grid-cols-[1fr_1fr] md:items-center">
          <div><p className="maw-eyebrow">Find us</p><h2 className="maw-section-title mt-3 text-3xl sm:text-4xl">Based in Broadmeadows.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">MAW SERVICES PTY LTD<br />327 Camp Road, Broadmeadows, VIC 3047, Australia</p><p className="mt-3 text-sm text-muted-foreground">ABN 16 701 306 747 · Active</p></div>
          <Button asChild variant="outline" className="h-auto min-h-16 justify-between rounded-sm px-5 py-4 text-left"><a href="https://www.google.com/maps/search/?api=1&query=327+Camp+Road%2C+Broadmeadows%2C+VIC+3047%2C+Australia" target="_blank" rel="noreferrer"><span className="flex items-center gap-3"><MapPin className="text-primary" aria-hidden="true" /><span><span className="block font-semibold">Open address in Google Maps</span><span className="mt-1 block text-xs font-normal text-muted-foreground">327 Camp Road, Broadmeadows VIC 3047</span></span></span><ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </section>

      <footer className="bg-footer-bg text-primary-foreground">
        <div className="maw-container grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr] md:py-16">
          <div><BrandMark light /><p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/65">Professional cleaning services for residential and commercial spaces in Broadmeadows, Victoria.</p></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua">Explore</p><nav className="mt-4 flex flex-col items-start gap-3 text-sm text-primary-foreground/75">{navItems.map((item) => <a key={item.href} href={item.href} className="transition-colors hover:text-primary-foreground">{item.label}</a>)}<a href="#services" className="transition-colors hover:text-primary-foreground">Cleaning services</a></nav></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua">Contact MAW</p><div className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/75"><a className="flex items-start gap-2 hover:text-primary-foreground" href="tel:0414076006"><Phone size={15} className="mt-0.5 shrink-0" aria-hidden="true" />0414 076 006</a><a className="flex items-start gap-2 hover:text-primary-foreground" href="mailto:Maw618954@gmail.com"><Mail size={15} className="mt-0.5 shrink-0" aria-hidden="true" />maw698154@gmail.com</a><span className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />327 Camp Road, Broadmeadows,<br />VIC 3047, Australia</span><span>ABN 16 701 306 747 · Active</span></div></div>
        </div>
        <div className="border-t border-primary-foreground/15"><div className="maw-container flex flex-col gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} MAW SERVICES PTY LTD. All rights reserved.</span><a className="maw-link-underline underline" href="https://www.google.com/maps/search/?api=1&query=327+Camp+Road%2C+Broadmeadows%2C+VIC+3047%2C+Australia" target="_blank" rel="noreferrer">Broadmeadows, Victoria</a></div></div>
      </footer>
    </main>
  );
}