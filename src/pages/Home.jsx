import Container from '../components/Container.jsx'
import Blocks from '../components/Blocks.jsx'
import { company, services, steps } from '../data/company.js'

export default function Home() {
  return (
    <>
      <section className="bg-mist py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl leading-tight font-extrabold sm:text-5xl">{company.tagline}</h1>
            <p className="mt-6 max-w-prose text-lg">{company.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#/contact" className="rounded-md bg-cobalt px-6 py-3 font-bold text-white hover:bg-ink">Hubungi kami</a>
              <a href="#/about" className="rounded-md px-6 py-3 font-bold underline underline-offset-4">Kenali kami</a>
            </div>
          </div>
          <Blocks />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-extrabold">Layanan kami</h2>
          <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {services.map((s) => (
              <li key={s.title} className="grid gap-2 py-6 md:grid-cols-2">
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="max-w-prose">{s.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-cobalt py-16 text-white sm:py-24">
        <Container>
          <h2 className="text-3xl font-extrabold">Cara kami bekerja</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-sun pt-4">
                <h3 className="text-xl font-semibold">{i + 1}. {s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  )
}
