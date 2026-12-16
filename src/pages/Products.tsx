import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import RequestQuote from "@/components/RequestQuote";
import ProductQrCode from "@/components/ProductQrCode";
import { motion } from "framer-motion";
import { Download, ChevronRight, ArrowUpRight, ArrowLeft, ArrowRight, DraftingCompass, BadgeCheck, SlidersHorizontal, RadioTower, Layers, Headset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";
import dishAntenna from "@/assets/dish-antenna-connectlh.png.asset.json";
import teltonikaRutm50 from "@/assets/teltonika-rutm50.png.asset.json";
import teltonikaSwm280 from "@/assets/teltonika-swm280.png.asset.json";
import teltonikaTrb501 from "@/assets/teltonika-trb501.png.asset.json";
import teltonikaTrm500 from "@/assets/teltonika-trm500.png.asset.json";
import teltonikaTap400 from "@/assets/teltonika-tap400.png.asset.json";
import teltonikaOtd500 from "@/assets/teltonika-otd500.png.asset.json";
import { productCategories, connectLHProductDatasheetSlug } from "@/data/connectLHProducts";
import DishAntennaCompatibility from "@/components/DishAntennaCompatibility";

const teltonikaTiles = [
  { title: "Industrial Routers", description: "4G/5G cellular routers for enterprise, CCTV, traffic and smart-city connectivity.", image: teltonikaRutm50.url, to: "/teltonika-networks#group-routers" },
  { title: "Ethernet Switches", description: "Managed and unmanaged industrial switches with PoE+ and L2/L3 features.", image: teltonikaSwm280.url, to: "/teltonika-networks#group-ethernet-switches" },
  { title: "IoT Gateways", description: "Compact industrial gateways for M2M, telemetry and remote monitoring.", image: teltonikaTrb501.url, to: "/teltonika-networks#group-gateways" },
  { title: "Cellular Modems", description: "Reliable 4G/5G modems for primary and backup connectivity.", image: teltonikaTrm500.url, to: "/teltonika-networks#group-modems" },
  { title: "Wireless Access Points", description: "Enterprise Wi-Fi access points for indoor and outdoor coverage.", image: teltonikaTap400.url, to: "/teltonika-networks#group-access-points" },
  { title: "Embedded Systems", description: "Embedded connectivity modules for OEM and custom integrations.", image: teltonikaOtd500.url, to: "/teltonika-networks#group-embedded-systems" },
];

const datasheetAssets = import.meta.glob("../assets/connectlh-datasheets/*.pdf.asset.json", {
  eager: true,
  import: "default",
}) as Record<string, { url: string }>;

const generatedDatasheets = Object.fromEntries(
  Object.entries(datasheetAssets).map(([path, asset]) => [
    path.split("/").pop()?.replace(".pdf.asset.json", ""),
    asset.url,
  ]),
);

const getProductDatasheet = (product: { name: string; datasheet?: string }) =>
  product.datasheet ?? generatedDatasheets[connectLHProductDatasheetSlug(product.name)];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string | null>(
    searchParams.get("category")
  );

  // Sync URL → state when query param changes (e.g. via header dropdown)
  useEffect(() => {
    const param = searchParams.get("category");
    setActiveCategory(param);
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeCategory]);

  // Curated hero images shown on each category tile in the overview grid
  const categoryHeroImages: Record<string, string> = {
    antennas: dishAntenna.url,
    sectorAntennas: "/products/category-sectorAntennas.jpg",
    networkCables: "/products/category-networkCables.jpg",
    specializedCables: "/products/category-specializedCables.jpg",
    ftth: "/products/category-ftth.png",
    racks: "/products/category-racks.webp",
    poe: "/products/category-poe.png",
    rfCables: "/products/category-rfCables.png",
    fiberCables: "/products/category-fiberCables.png",
    bts: "/products/category-bts.jpg",
    fabricated: "/products/category-fabricated.webp",
  };

  const activeCategoryData = activeCategory && activeCategory in productCategories
    ? productCategories[activeCategory as keyof typeof productCategories]
    : null;
  const seoTitle = activeCategoryData
    ? `${activeCategoryData.title} — uConnect Technologies`
    : "Products — ConnectLH™ Antennas, FTTH, Cables, PoE | uConnect";
  const seoDescription = activeCategoryData
    ? String(activeCategoryData.description).slice(0, 300)
    : "ConnectLH™ antennas, FTTH equipment, fiber & RF cables, PoE, racks and BTS — engineered for the wireless edge. Global supply to the USA, Canada, Europe, Middle East & South America. Request pricing from our sales team.";
  const seoPath = activeCategory ? `/products?category=${activeCategory}` : "/products";

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={seoPath}
        image="https://uconnecttech.com/og/products.jpg"
        jsonLd={activeCategoryData ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: activeCategoryData.title,
          itemListElement: (activeCategoryData.subProducts || []).map((p, i: number) => ({
            "@type": "ListItem", position: i + 1,
            item: { "@type": "Product", name: p.name, brand: { "@type": "Brand", name: "uConnect Technologies" } }
          }))
        } : {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "uConnect Technologies Product Catalogue",
          itemListElement: [
            "Dish Antennas", "Sector Antennas",
            "AC & DC PoE", "FTTH Products",
            "Fiber Optic Cables", "RF Cables", "Network Cables",
            "Racks & Cabinets", "BTS Equipment", "Specialized Cables"
          ].map((name, i) => ({
            "@type": "ListItem", position: i + 1,
            item: { "@type": "Product", name, brand: { "@type": "Brand", name: "uConnect Technologies" } }
          }))
        }}
        breadcrumbs={
          activeCategoryData
            ? [
                { name: "Home", path: "/" },
                { name: "Products", path: "/products" },
                { name: activeCategoryData.title, path: seoPath },
              ]
            : [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]
        }
      />
      <Header />
      
      <main className="animate-fade-in">
        {/* Editorial Hero */}
        <div
          className="relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
          style={{ background: "var(--gradient-hero-soft)" }}
        >
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
              backgroundSize: "72px 72px",
            }}
          />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl">
              <div className="text-sm font-semibold text-accent uppercase tracking-widest mb-5">
                Our products
              </div>
              <h1 className="display-headline text-foreground text-5xl sm:text-6xl lg:text-8xl">
                Engineered for
                <br />
                <span className="text-accent">the wireless edge.</span>
              </h1>
              <p className="mt-8 text-base lg:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                From our proprietary ConnectLH™ antenna systems to fiber optics and network
                infrastructure — a complete product ecosystem engineered for performance.
              </p>
              <Button asChild variant="outline" className="mt-6"><Link to="/shop">Shop available products <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">

        {!activeCategory && (
          <>
          {/* ConnectLH™ brand story */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-10">
            <div>
              <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">ConnectLH™ — our own brand</p>
              <h2 className="display-headline text-foreground text-3xl lg:text-4xl leading-tight">
                Engineered in-house, proven in the field.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                ConnectLH™ is the proprietary product line of uConnect Technologies — designed and
                engineered by our own team for telecom operators, ISPs, system integrators and
                enterprises. Every product begins as a field problem: an antenna that must survive
                200 km/h winds, a splitter that deploys without splicing equipment, a rack that keeps
                running from -30°C to +70°C.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The result is a portfolio of fiber, RF, cable, power and site-infrastructure
                products that are factory-tested, standards-compliant and built for the realities of
                deployment — not just catalog specs.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">Distributed partners</p>
              <h2 className="display-headline text-foreground text-3xl lg:text-4xl leading-tight">
                One catalogue, two ways to connect.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Alongside ConnectLH™, we are an authorised distributor for Teltonika Networks —
                industrial IoT routers, gateways, switches, modems and access points trusted
                worldwide for machine-to-machine connectivity. Their range completes our offering:
                ConnectLH™ covers the passive and site side of your network, Teltonika covers the
                active connectivity layer.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Sourcing both from one supplier means matched specifications, simpler logistics and
                a single accountable partner for your entire network build.
              </p>
            </div>
          </div>

          {/* Value addition */}
          <div className="border-t border-border pt-10 mb-10">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">The uConnect value addition</p>
            <h2 className="display-headline text-foreground text-3xl lg:text-4xl leading-tight max-w-3xl">
              More than a product list — a partner behind every box.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-3xl">
              Since 2017, our engineers have deployed 10,000+ links across 30+ projects. That
              deployment experience shapes how we select, build and support every product we sell.
            </p>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: DraftingCompass,
                  title: "In-house engineering",
                  text: "Products designed by network engineers who install and operate the same systems — every spec is field-justified, not assumed."
                },
                {
                  icon: BadgeCheck,
                  title: "Factory-tested quality",
                  text: "Every ConnectLH™ batch is tested for gain, isolation, return loss and build integrity before it ships. Datasheets state measured, not nominal, performance."
                },
                {
                  icon: SlidersHorizontal,
                  title: "Customised to your build",
                  text: "Cable lengths, connector types, pin assignments, IP ratings and mounting configurations are manufactured to your project requirements."
                },
                {
                  icon: RadioTower,
                  title: "Deployment-backed expertise",
                  text: "We don't just supply — we deploy. Our teams have built wireless, fiber and surveillance networks for operators, railways and enterprises."
                },
                {
                  icon: Layers,
                  title: "Single source for the site",
                  text: "Antennas, fiber, cables, PoE, racks and BTS accessories from one catalogue — fewer vendors, matched specs, consolidated logistics."
                },
                {
                  icon: Headset,
                  title: "Engineering support & after-sales",
                  text: "Pre-sales design assistance, installation guidance and responsive post-sales support from the same engineers who understand your network."
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="bg-card border border-border rounded-3xl p-8 hover:border-accent/40 hover:shadow-lg transition-all duration-500"
                >
                  <span className="inline-flex w-12 h-12 rounded-2xl bg-secondary text-foreground items-center justify-center mb-5">
                    <item.icon className="w-5 h-5" />
                  </span>
                  <h3 className="display-headline text-foreground text-xl leading-tight mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
          </>
        )}

        {!activeCategory && (
          <div className="mb-14">
            <div className="border-y border-border py-6 mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-2">Distributed by uConnect Technologies</p>
              <h2 className="display-headline text-foreground text-2xl sm:text-3xl">Teltonika Networks</h2>
              <p className="mt-2 text-muted-foreground max-w-2xl">Industrial IoT routers, gateways, switches, modems and access points — browse the full range without leaving our site.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {teltonikaTiles.map((tile, idx) => (
                <motion.div key={tile.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: idx * 0.05 }}>
                  <Link
                    to={tile.to}
                    className="group relative flex flex-col rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative m-3 rounded-2xl overflow-hidden aspect-[4/3] p-3 bg-secondary">
                      <img
                        src={tile.image}
                        alt={tile.title}
                        loading="lazy"
                        className="w-full h-full object-contain object-center rounded-xl group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <div className="px-6 pb-6 pt-2 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="display-headline text-foreground text-xl lg:text-2xl leading-tight">{tile.title}</h3>
                        <span className="shrink-0 w-10 h-10 rounded-full bg-secondary text-foreground flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                      <p className="mt-3 text-muted-foreground text-sm line-clamp-2">{tile.description}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Inseego-style: image-tile category overview / drill-down */}
        {!activeCategory ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {Object.entries(productCategories).map(([key, category], idx) => {
              const heroImg = categoryHeroImages[key] ?? category.subProducts[0]?.image;
              return (
                <motion.button
                  key={key}
                  type="button"
                  onClick={() => setSearchParams({ category: key })}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative flex flex-col text-left rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className={`relative m-3 rounded-2xl overflow-hidden aspect-[4/3] p-3 ${key === "antennas" ? "product-media-gray" : "bg-secondary"}`}>
                    {heroImg && (
                      <img
                        src={heroImg}
                        alt={category.title}
                        loading="lazy"
                        className="w-full h-full object-contain object-center rounded-xl group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    )}
                  </div>
                  <div className="px-6 pb-6 pt-2 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display-headline text-foreground text-xl lg:text-2xl leading-tight">
                        {category.title}
                      </h3>
                      <span className="shrink-0 w-10 h-10 rounded-full bg-secondary text-foreground flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 text-muted-foreground text-sm line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/70 hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All products
            </button>

            <div className="border-t border-border pt-5">
              <div className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">
                Category
              </div>
              <h2 className="display-headline text-foreground text-4xl lg:text-6xl max-w-4xl">
                {productCategories[activeCategory as keyof typeof productCategories].title}
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed max-w-3xl">
                {productCategories[activeCategory as keyof typeof productCategories].description}
              </p>
            </div>

            {activeCategory === "antennas" && <DishAntennaCompatibility />}

            <div className="grid gap-6">
              {productCategories[activeCategory as keyof typeof productCategories].subProducts.map((product, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-accent/40 hover:shadow-xl transition-all duration-500"
                >
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className={`md:col-span-2 relative p-6 flex items-center justify-center min-h-[200px] ${activeCategory === "antennas" ? "product-media-gray" : "bg-gradient-to-br from-muted/60 to-muted/20"}`}>
                      {product.image && (
                        <img loading="lazy" decoding="async"
                          src={product.image}
                          alt={`${product.name} – ${activeCategoryData?.title || 'uConnect Technologies product'}`}
                          className="w-full h-auto max-h-56 object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="md:col-span-3 p-6 flex flex-col justify-center space-y-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                          {product.name}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                        {product.specs.map((spec, specIdx) => (
                          <div
                            key={specIdx}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground py-1"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                      {'qrCode' in product && (
                        <ProductQrCode product={product} compact />
                      )}
                      <div className="flex flex-wrap items-center gap-3">
                        {'path' in product && typeof product.path === 'string' && (
                          <Button asChild variant="outline"><Link to={product.path}>View product details <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                        )}
                        {getProductDatasheet(product) && (
                          <a
                            href={getProductDatasheet(product)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground rounded-xl hover:bg-accent/90 transition-all text-sm font-semibold w-fit shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-300"
                            aria-label={`Download ${product.name} datasheet`}
                          >
                            <Download className="w-4 h-4" aria-hidden="true" />
                            Download Datasheet
                          </a>
                        )}
                        <a
                          href={`mailto:reachus@youconnecttech.com?subject=${encodeURIComponent(`Pricing enquiry — ${product.name}`)}&body=${encodeURIComponent(`Hello uConnect sales team,\n\nPlease share pricing, availability and lead time for:\n\nProduct: ${product.name}\nCategory: ${productCategories[activeCategory as keyof typeof productCategories].title}\nQuantity: \nCountry / Region: \n\nThank you.`)}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent/50 text-accent rounded-xl hover:bg-accent hover:text-accent-foreground transition-all text-sm font-semibold w-fit duration-300"
                        >
                          Request pricing
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Global reach strip */}
        <div className="mt-8 rounded-2xl border border-border/60 bg-muted/40 px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent shrink-0">
            Global supply
          </span>
          <p className="text-sm text-muted-foreground">
            We quote, ship and support orders across the <strong className="text-foreground">USA, Canada, Europe, Middle East, South America</strong> and India — with export documentation and logistics handled by our team.
          </p>
        </div>

        {/* Sales enquiry */}
        <div className="mt-10">
          <RequestQuote />
        </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;