// Logo artwork is 560x400 (7:5). Pass a height class and the width follows.
export function Logo({ className = 'h-10' }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}rarespot-logo.svg`}
      alt="RareSpot Collector Cards"
      className={`${className} w-auto object-contain`}
      width={56}
      height={40}
    />
  )
}
