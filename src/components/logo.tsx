import Image from "next/image";

type LogoProps = {
  variant?: "color" | "white";
  className?: string;
  priority?: boolean;
  eager?: boolean;
};

/** Real logo asset from public/brand. Do not redraw or recolour in CSS. */
export function Logo({
  variant = "color",
  className = "h-10 w-auto",
  priority = false,
  eager = false,
}: LogoProps) {
  return (
    <Image
      src={
        variant === "white"
          ? "/brand/karibu-bridge-logo-white.svg"
          : "/brand/karibu-bridge-logo.svg"
      }
      alt="Karibu Bridge"
      width={932}
      height={180}
      unoptimized
      priority={priority}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
