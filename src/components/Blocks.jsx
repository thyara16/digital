// Ilustrasi hero: blok-blok yang "dirakit" satu per satu saat halaman dibuka.
const blocks = [
  { label: 'Perawatan', style: 'col-span-6 bg-ink text-white', delay: 0, order: 'row-start-3' },
  { label: 'Data', style: 'col-span-2 bg-sun text-ink', delay: 150, order: 'row-start-2' },
  { label: 'Aplikasi', style: 'col-span-4 bg-cobalt text-white', delay: 300, order: 'row-start-2' },
  { label: 'Tampilan', style: 'col-span-4 col-start-2 bg-white text-ink ring-2 ring-ink ring-inset', delay: 450, order: 'row-start-1' },
]

export default function Blocks() {
  return (
    <div aria-hidden="true" className="grid grid-cols-6 gap-2 font-display text-lg font-semibold sm:text-2xl">
      {blocks.map((b) => (
        <div
          key={b.label}
          style={{ animationDelay: `${b.delay}ms` }}
          className={`flex h-24 items-end rounded-lg p-4 motion-safe:animate-rakit sm:h-32 ${b.style} ${b.order}`}
        >
          {b.label}
        </div>
      ))}
    </div>
  )
}
