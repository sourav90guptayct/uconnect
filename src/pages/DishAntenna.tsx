import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Download, Mail, PackageCheck, Video, Wrench } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ProductQrCode from "@/components/ProductQrCode";
import DishAntennaCompatibility from "@/components/DishAntennaCompatibility";
import { Button } from "@/components/ui/button";
import { dishAntennaEnquiry, dishAntennaQrUrl, type DishAntenna } from "@/data/dishAntennas";

interface DishAntennaPageProps {
  product: DishAntenna;
}

export default function DishAntennaPage({ product }: DishAntennaPageProps) {
  const reducedMotion = useReducedMotion();
  const salesEnquiry = dishAntennaEnquiry(product);
  const supportEnquiry = dishAntennaEnquiry(product, "Installation and packing support");
  const specificationGroups = [
    { title: "Electrical specifications", rows: product.electrical },
    { title: "Mechanical specifications", rows: product.mechanical },
    { title: "Environmental specifications", rows: product.environmental },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={product.title}
        description={product.metaDescription}
        path={product.path}
        type="product"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: product.model, path: product.path }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          model: product.model,
          brand: { "@type": "Brand", name: "ConnectLH" },
          description: product.description,
          image: product.image,
          url: dishAntennaQrUrl(product),
          additionalProperty: product.electrical.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
        }}
      />
      <Header />
      <main className="pt-24 lg:pt-28">
        <section className="container mx-auto px-4 pb-12 lg:pb-16">
          <Link to="/products?category=antennas" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"><ArrowLeft className="h-4 w-4" /> Dish antennas</Link>
          <motion.div initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="product-media-gray flex aspect-square max-h-[520px] w-full items-center justify-center rounded-md p-8 sm:p-12">
              <img src={product.image} alt={`ConnectLH ${product.model} dual-polarisation dish antenna`} className="h-full w-full object-contain" fetchPriority="high" />
            </div>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">ConnectLH™ · Dish antennas</p>
              <h1 className="display-headline text-4xl text-foreground sm:text-5xl">{product.model}<span className="mt-3 block text-2xl sm:text-3xl">{product.subtitle}</span></h1>
              <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>
              <dl className="my-7 grid grid-cols-3 gap-3 border-y border-border py-5">
                {[["Frequency", product.frequency], ["Gain", product.gain], ["Protection", product.protection]].map(([label, value]) => <div key={label}><dt className="mb-2 text-xs text-muted-foreground">{label}</dt><dd className="text-sm font-semibold text-foreground sm:text-base">{value}</dd></div>)}
              </dl>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="cta" size="lg"><a href={salesEnquiry}>Enquire with sales <Mail className="ml-2 h-4 w-4" /></a></Button>
                <Button asChild variant="outline" size="lg"><a href={product.datasheet} target="_blank" rel="noopener noreferrer">Download datasheet <Download className="ml-2 h-4 w-4" /></a></Button>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 pb-12 lg:pb-16" aria-label="OEM compatibility and applications">
          <DishAntennaCompatibility />
        </section>

        <section id="product-support" className="border-y border-border bg-muted/30 py-12 lg:py-16" aria-labelledby="product-support-title">
          <div className="container mx-auto px-4">
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Scan · Install · Deploy</p>
                <h2 id="product-support-title" className="display-headline text-3xl text-foreground sm:text-4xl">Product documents & support</h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Scan the QR code on the product box to return to this model-specific page for its official datasheet, installation guidance, packing information and technical specifications.</p>
              </div>
              <ProductQrCode product={product} />
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-border bg-card p-6">
                <BookOpen className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">User manual & datasheet</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Download the {product.model} installation manual for assembly diagrams, required tools and mounting steps, or open its technical datasheet.</p>
                <Button asChild variant="outline" className="mt-5 w-full"><a href={product.userManual} target="_blank" rel="noopener noreferrer">Download user manual <Download className="ml-2 h-4 w-4" /></a></Button>
                <Button asChild variant="outline" className="mt-3 w-full"><a href={product.datasheet} target="_blank" rel="noopener noreferrer">Download datasheet <Download className="ml-2 h-4 w-4" /></a></Button>
              </article>

              <article className="rounded-2xl border border-border bg-card p-6">
                <Video className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">Installation video</h3>
                {product.installationVideo ? (
                  <>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Watch the official model-specific installation guide.</p>
                    <Button asChild variant="outline" className="mt-5 w-full"><a href={product.installationVideo} target="_blank" rel="noopener noreferrer">Watch installation video <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
                  </>
                ) : (
                  <>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The official model-specific installation video is currently in production. Until then, our team can provide mounting and alignment guidance for your installation.</p>
                    <Button asChild variant="outline" className="mt-5 w-full"><a href={supportEnquiry}>Get installation support <Wrench className="ml-2 h-4 w-4" /></a></Button>
                  </>
                )}
              </article>

              <article className="rounded-2xl border border-border bg-card p-6">
                <PackageCheck className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">Packing list</h3>
                {product.packingList?.length ? (
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{product.packingList.map((item) => <li key={item} className="flex gap-2"><span className="text-accent">•</span>{item}</li>)}</ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Exact box contents and quantities are confirmed on the packing slip supplied with your shipment. Contact us with your order or batch reference for a copy.</p>
                )}
                <Button asChild variant="outline" className="mt-5 w-full"><a href={supportEnquiry}>Request packing list <Mail className="ml-2 h-4 w-4" /></a></Button>
              </article>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <h2 className="display-headline text-3xl text-foreground sm:text-4xl">Technical specifications</h2>
            <p className="mt-4 text-muted-foreground">Published values from the {product.model} technical datasheet. Specifications are subject to change without notice.</p>
            <div className="mt-9 grid items-start gap-8 lg:grid-cols-3">
              {specificationGroups.map(({ title, rows }) => <div key={title}>
                <h3 className="mb-4 text-lg font-semibold text-foreground">{title}</h3>
                <dl>{rows.map(([label, value]) => <div key={label} className="grid grid-cols-2 gap-4 border-b border-border py-3 text-sm"><dt className="text-muted-foreground">{label}</dt><dd className="break-words font-medium text-foreground">{value}</dd></div>)}</dl>
              </div>)}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-12 lg:pb-16">
          <div className="grid gap-8 border-t border-border pt-12 md:grid-cols-2 lg:gap-16">
            <div><h2 className="display-headline text-3xl text-foreground">Plan your wireless link</h2><p className="mt-5 leading-relaxed text-muted-foreground">Share your radio model, operating frequency and installation requirements with uConnect to discuss antenna selection, connectors and mounting. Suitability depends on your link design and local spectrum requirements.</p><Button asChild variant="outline" className="mt-6"><Link to="/services/rf-planning">RF planning services <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
            <div><h2 className="display-headline text-3xl text-foreground">Pricing & project enquiries</h2><p className="mt-5 leading-relaxed text-muted-foreground">Send your quantity, destination country and required delivery date to our sales team for pricing, availability and delivery details.</p><a href={salesEnquiry} className="mt-5 block break-words text-accent hover:underline">reachus@youconnecttech.com</a><Button asChild variant="cta" className="mt-6"><a href={salesEnquiry}>Request pricing <ArrowRight className="ml-2 h-4 w-4" /></a></Button></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
