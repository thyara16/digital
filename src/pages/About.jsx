import Container from '../components/Container.jsx'
import { company, values } from '../data/company.js'

export default function About() {
  return (
    <>
      <section className="bg-mist py-16 sm:py-24">
        <Container>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Tentang {company.name}</h1>
          <p className="mt-6 max-w-prose text-lg">
            {company.intro} Kami percaya teknologi yang baik berawal dari pemahaman tentang
            orang yang akan memakainya setiap hari.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">Visi</h2>
            <p className="mt-4 max-w-prose">Menjadi mitra digital yang dipercaya usaha untuk tumbuh dengan alat yang tepat.</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold">Misi</h2>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5">
              <li>Membuat produk digital yang mudah digunakan.</li>
              <li>Bekerja terbuka bersama klien di setiap tahap.</li>
              <li>Mendampingi produk setelah diluncurkan.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <h2 className="text-3xl font-extrabold">Nilai kami</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className={`rounded-lg p-6 ${['bg-sun', 'bg-mist', 'bg-ink text-white'][i % 3]}`}>
                <h3 className="text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
