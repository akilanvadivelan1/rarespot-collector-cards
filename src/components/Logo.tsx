export function Logo({ className = 'h-9 w-9' }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}rarespot-logo.png`} alt="RareSpot" className={`${className} object-contain`} width={36} height={36} />
}
