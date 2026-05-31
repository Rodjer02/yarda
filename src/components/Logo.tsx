type Props = {
  size?: "sm" | "lg";
  shimmer?: boolean;
};

export default function Logo({ size = "lg", shimmer = false }: Props) {
  const monogram = size === "lg" ? "text-3xl" : "text-lg";
  const word = size === "lg" ? "text-6xl sm:text-7xl" : "text-xl";

  return (
    <div className="flex flex-col items-center">
      <span
        className={`font-serif ${monogram} leading-none text-gold`}
        aria-hidden
      >
        Y
      </span>
      <span
        className={`font-serif ${word} font-bold tracking-wide leading-none mt-1 ${
          shimmer ? "gold-shimmer" : "text-ink"
        }`}
      >
        YARD&apos;A
      </span>
    </div>
  );
}
