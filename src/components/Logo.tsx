// Company logo, cropped from the original upload (public/rarespot-logo.jpg) to 572x373 with a transparent background.
// Pass a height class and the width follows.
export function Logo({ className = 'h-10' }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}rarespot-logo.png`}
      alt="RareSpot Collector Cards"
      className={`${className} w-auto object-contain`}
      width={572}
      height={373}
      decoding="async"
    />
  )
}
