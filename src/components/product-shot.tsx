import { useEffect, useId, useRef, useState } from "react";

const productDir = "/images/product";

/** Swap to "D-impact-v2-blurred" to hide the dashboard numbers. */
const pilotDashboardImage = "D-impact-v2-labeled";

type ProductShotProps = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const productShots = {
  ruleset: {
    file: "A-ruleset-clean",
    width: 1600,
    height: 946,
    alt: "Ruleset creation screen: SOP text with a rule highlighted, and the approved rules list (demo data)",
    caption: "Rules come from your SOP text, and your experts approve each one.",
  },
  validation: {
    file: "B-validation-review",
    width: 2200,
    height: 717,
    alt: "Finding detail screen: what AudRI found, the evidence from the claim file, and Agree or Override (demo data)",
    caption: "Each finding shows the evidence from the claim file. Your reviewer agrees or overrides.",
  },
  pilot: {
    file: pilotDashboardImage,
    width: 1600,
    height: 1025,
    alt: "Pilot dashboard with hours per file, cost per auditor per quarter and files per week (demo data)",
    caption: "Your pilot dashboard: hours per file, cost per auditor and files per week, measured on your own claims.",
  },
} as const satisfies Record<string, ProductShotProps>;

function ShotPicture({ file, width, height, alt, loading }: ProductShotProps & { loading?: "lazy" | "eager" }) {
  return (
    <picture>
      <source srcSet={`${productDir}/${file}.webp`} type="image/webp" />
      <img src={`${productDir}/${file}.png`} alt={alt} width={width} height={height} loading={loading} decoding="async" />
    </picture>
  );
}

export function ProductShot({ file, width, height, alt, caption }: ProductShotProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      openButton.current?.focus();
    };
  }, [open]);

  return (
    <figure className="product-shot">
      <p className="product-shot-label">From the working product, demo data</p>
      <button ref={openButton} type="button" className="product-shot-frame" onClick={() => setOpen(true)}>
        <ShotPicture file={file} width={width} height={height} alt={alt} caption={caption} loading="lazy" />
      </button>
      <figcaption>{caption}</figcaption>
      {open ? (
        <div className="product-lightbox" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="product-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <p id={titleId} className="product-shot-label">{caption}</p>
            <ShotPicture file={file} width={width} height={height} alt={alt} caption={caption} loading="eager" />
            <button ref={closeButton} type="button" className="product-lightbox-close" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
