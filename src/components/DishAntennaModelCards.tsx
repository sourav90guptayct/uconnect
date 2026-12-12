import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail } from "lucide-react";
import { dishAntennas, dishAntennaEnquiry, type DishAntenna } from "@/data/dishAntennas";
import DishAntennaCompatibility from "@/components/DishAntennaCompatibility";

const specValue = (product: DishAntenna, key: string) =>
  [...product.electrical, ...product.mechanical, ...product.environmental].find(
    ([label]) => label === key,
  )?.[1];

const DishAntennaModelCards = () => (
  <section
    className="border-b border-border bg-background py-10 lg:py-12"
    aria-labelledby="dish-antenna-models"
  >
    <div className="container mx-auto px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
          ConnectLH™ dish antennas
        </div>
        <h2
          id="dish-antenna-models"
          className="display-headline mt-5 text-3xl text-foreground lg:text-4xl"
        >
          Choose your dish antenna model
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Every model has its own page with full electrical, mechanical and environmental
          specifications, the official datasheet and a direct sales enquiry. Open the model you need,
          or scan the QR code printed on the box.
        </p>
      </motion.div>

      <div className="mt-8"><DishAntennaCompatibility /></div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {dishAntennas.map((product, idx) => (
          <motion.article
            key={product.model}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
          >
            <div className="product-media-gray flex items-center justify-center p-6">
              <img
                src={product.image}
                alt={`ConnectLH ${product.model} dish antenna`}
                loading="lazy"
                className="h-44 w-auto object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-foreground">{product.model}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{product.subtitle}</p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                {[
                  ["Gain", specValue(product, "Gain")],
                  ["Frequency", specValue(product, "Frequency")],
                  ["Reflector", specValue(product, "Dish diameter")],
                  ["Protection", specValue(product, "Ingress protection")],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {product.specs.slice(0, 3).map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 pt-1">
                <Link
                  to={product.path}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  View specifications <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={product.datasheet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> Datasheet
                </a>
                <a
                  href={dishAntennaEnquiry(product)}
                  className="inline-flex items-center gap-2 rounded-xl border border-accent/50 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Enquire with sales
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default DishAntennaModelCards;
