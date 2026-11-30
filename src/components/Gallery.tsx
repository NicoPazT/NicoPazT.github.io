import { useCallback, useEffect, useId, useRef, useState } from "react";

export interface GalleryImage {
  avifSrcset: string;
  webpSrcset: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface Labels {
  prev: string;
  next: string;
  open: string;
  close: string;
  of: string;
  photos: string;
  goto: string;
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === "left" ? "M14.5 6 8.5 12l6 6" : "M9.5 6l6 6-6 6"} />
    </svg>
  );
}

function Photo({
  image,
  sizes,
  className,
  eager = false,
}: {
  image: GalleryImage;
  sizes: string;
  className: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcset} sizes={sizes} />
      <source type="image/webp" srcSet={image.webpSrcset} sizes={sizes} />
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

/**
 * Photo carousel for a publication post plus a keyboard-accessible lightbox
 * (native <dialog>: focus is trapped and Esc closes it). Every post uses the same 4:3
 * frame and object-fit: contain, so portrait and landscape photos are never cropped or distorted.
 * Photos change only with the arrows or dots (no swipe).
 */
export default function Gallery({
  images,
  labels,
  title,
}: {
  images: GalleryImage[];
  labels: Labels;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const count = images.length;
  const current = images[index];

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => openerRef.current?.focus();
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const onKey = (event: React.KeyboardEvent) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  if (!current) return null;
  const position = `${index + 1} ${labels.of} ${count}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${labels.photos}: ${title}`}
      onKeyDown={onKey}
      className="gallery"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center bg-slate-0">
        <button
          ref={openerRef}
          type="button"
          onClick={open}
          className="group flex h-full w-full cursor-zoom-in items-center justify-center"
          aria-label={`${labels.open}: ${current.alt} (${position})`}
        >
          <Photo
            image={current}
            sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-contain"
          />
        </button>
        <span
          aria-live="polite"
          data-testid="gallery-position"
          className="tabular absolute top-2 right-2 rounded-sm bg-slate-0/85 px-2 py-0.5 font-mono text-xs text-slate-7"
        >
          {position}
        </span>
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between gap-2 px-4 py-2 sm:px-5">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => go(-1)}
            aria-label={labels.prev}
          >
            <Arrow dir="left" />
          </button>
          <ul className="flex items-center gap-1" aria-label={labels.photos}>
            {images.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${labels.goto} ${i + 1} ${labels.of} ${count}`}
                  aria-current={i === index ? "true" : undefined}
                  className="flex size-8 items-center justify-center rounded-sm"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-colors motion-reduce:transition-none ${i === index ? "w-5 bg-ochre" : "w-1.5 bg-slate-5"}`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => go(1)}
            aria-label={labels.next}
          >
            <Arrow dir="right" />
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={`${uid}-caption`}
        onKeyDown={(event) => {
          onKey(event);
          event.stopPropagation();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="lightbox"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="tabular font-mono text-sm text-slate-7">{position}</span>
            <button type="button" onClick={close} className="btn btn-sm" autoFocus>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
              {labels.close}
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 sm:px-4">
            {count > 1 && (
              <button
                type="button"
                className="btn btn-sm shrink-0"
                onClick={() => go(-1)}
                aria-label={labels.prev}
              >
                <Arrow dir="left" />
              </button>
            )}
            <div className="flex h-full min-w-0 flex-1 items-center justify-center">
              <Photo
                image={current}
                sizes="100vw"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {count > 1 && (
              <button
                type="button"
                className="btn btn-sm shrink-0"
                onClick={() => go(1)}
                aria-label={labels.next}
              >
                <Arrow dir="right" />
              </button>
            )}
          </div>
          <p
            id={`${uid}-caption`}
            className="measure mx-auto px-4 py-3 text-center text-sm text-slate-7"
          >
            {current.alt}
          </p>
        </div>
      </dialog>
    </div>
  );
}
