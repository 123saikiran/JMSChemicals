import Image from "next/image";

type PageImageProps = {
  src: string;
  alt: string;
  aspectRatio?: "landscape" | "portrait" | "square";
  className?: string;
};

export function PageImage({
  src,
  alt,
  aspectRatio = "landscape",
  className = "",
}: PageImageProps) {
  return (
    <div className={`page-image page-image--${aspectRatio} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={
          aspectRatio === "portrait"
            ? "(max-width: 760px) 100vw, 25vw"
            : "(max-width: 760px) 100vw, 50vw"
        }
        className="page-image__asset"
      />
    </div>
  );
}
