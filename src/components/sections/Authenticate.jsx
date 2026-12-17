import { copy } from '../../data/copy.js'

export default function Authenticate() {
  return (
    <section id="authenticate" className="bg-onyx px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-display text-3xl text-gold">{copy.authenticateTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ash">{copy.authenticateIntro}</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <img src="/images/diamond-tester.jpg" alt="Diamond tester in action over moissanite earrings" className="aspect-[4/3] w-full rounded-2xl border border-cocoa object-cover" />
          <img src="/images/certificate-card.jpg" alt="GRA certificate and card" className="aspect-[4/3] w-full rounded-2xl border border-cocoa object-cover" />
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {copy.authenticateSteps.map((step, index) => (
            <li key={step} className="flex min-h-20 items-center gap-3 rounded-2xl border border-cocoa bg-ebony p-4 text-sm text-cream">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold-deep text-xs font-bold text-gold">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-xs leading-6 text-ash">{copy.authenticateCaption}</p>
      </div>
    </section>
  )
}
