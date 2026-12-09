import { Download, QrCode } from "lucide-react";
import type { DishAntenna } from "@/data/dishAntennas";
import { dishAntennaQrUrl } from "@/data/dishAntennas";
import { cn } from "@/lib/utils";

type QrProduct = Pick<DishAntenna, "model" | "path" | "qrCode">;

interface ProductQrCodeProps {
  product: QrProduct;
  compact?: boolean;
}

export default function ProductQrCode({ product, compact = false }: ProductQrCodeProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-background",
        compact ? "flex items-center gap-4 p-3" : "p-5 text-center",
      )}
      aria-label={`${product.model} product QR code`}
    >
      <div className={cn("shrink-0 rounded-lg border border-border bg-background p-2", compact ? "w-24" : "mx-auto w-full max-w-56")}>
        <img
          src={product.qrCode.svg}
          alt={`QR code opening the ConnectLH ${product.model} product support page`}
          className="block h-auto w-full"
          loading="lazy"
        />
      </div>
      <div className={cn("min-w-0", compact && "flex-1")}>
        <div className={cn("flex items-center gap-2", !compact && "mt-4 justify-center")}>
          <QrCode className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <h4 className="text-sm font-semibold text-foreground">Scan for product details</h4>
        </div>
        <p className={cn("mt-1 text-xs leading-relaxed text-muted-foreground", !compact && "mt-2")}>
          {product.model} · Manuals, support and specifications
        </p>
        <div className={cn("mt-3 flex flex-wrap gap-2", !compact && "justify-center")}>
          <a
            href={product.qrCode.png}
            download={`ConnectLH-${product.model}-box-QR.png`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> PNG
          </a>
          <a
            href={product.qrCode.svg}
            download={`ConnectLH-${product.model}-box-QR.svg`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> SVG
          </a>
        </div>
        {!compact && (
          <>
            <p className="mt-4 break-all text-xs text-muted-foreground">{dishAntennaQrUrl(product)}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">For box printing, use the SVG or high-resolution PNG. Keep the white border clear and test the printed code before production.</p>
          </>
        )}
      </div>
    </div>
  );
}
