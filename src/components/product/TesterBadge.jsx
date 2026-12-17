import { Gem } from 'lucide-react'

export default function TesterBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-deep/50 bg-ebony/80 px-2 py-1 text-[10px] font-bold text-gold-soft">
      <Gem size={12} />
      Free diamond tester included
    </span>
  )
}
