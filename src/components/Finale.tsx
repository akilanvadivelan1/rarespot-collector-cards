import { focusSignup } from './Header'

export function Finale() {
  return (
    <section data-scene="finale" className="relative h-[100svh] min-h-[620px]" aria-labelledby="finale-h">
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1400px] px-4 pb-12 sm:px-6 sm:pb-16">
        <h2 id="finale-h" className="display text-[clamp(2.4rem,7vw,6rem)]">
          <span className="text-chrome block">45 Cards.</span>
          <span className="text-red block">One Set.</span>
        </h2>
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-slate2">
            JDM icons, Euro hypercars, American muscle and vintage rally legends. Every card carries verified factory numbers, so
            every battle is settled by the spec.
          </p>
          <button type="button" onClick={focusSignup} className="btn-crimson self-start">
            Join Set 1 Waitlist
          </button>
        </div>
      </div>
    </section>
  )
}
