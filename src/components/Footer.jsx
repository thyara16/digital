import Container from './Container.jsx'
import { company } from '../data/company.js'

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-white">
      <Container className="flex flex-col justify-between gap-3 sm:flex-row">
        <p>© {new Date().getFullYear()} {company.name}</p>
        <a href={`mailto:${company.email}`} className="underline underline-offset-4">{company.email}</a>
      </Container>
    </footer>
  )
}
