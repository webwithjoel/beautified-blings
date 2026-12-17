import { BadgeCheck, Globe2, Percent, Users } from 'lucide-react'

export default function StatStrip() {
  const stats = [
    { label: '30% Off Everything', icon: Percent },
    { label: 'Worldwide Delivery', icon: Globe2 },
    { label: 'GRA Certificate and Free Diamond Tester', icon: BadgeCheck },
    { label: 'Wholesale and Dropship', icon: Users },
  ]
  return (
    <section className="border-y border-cocoa bg-onyx">
      <div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">
        {stats.map(({ label, icon: Icon }) => (
          <div key={label} className="flex min-h-28 flex-col items-center justify-center border-cocoa px-3 text-center even:border-l sm:border-l first:border-l-0">
            <Icon size={22} className="text-gold" />
            <p className="mt-2 max-w-40 text-xs font-bold leading-5 text-cream">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
