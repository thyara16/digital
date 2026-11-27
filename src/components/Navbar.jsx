import { useEffect, useState } from 'react'
import Container from './Container.jsx'
import { company } from '../data/company.js'

export default function Navbar({ path, routes }) {
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [path])

  return (
    <header className="border-b border-ink/10">
      <Container className="flex flex-wrap items-center justify-between py-4">
        <a href="#/" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <span aria-hidden="true" className="grid grid-cols-2 gap-0.5">
            <i className="size-2.5 bg-cobalt" />
            <i className="size-2.5 bg-sun" />
            <i className="col-span-2 h-2.5 bg-ink" />
          </span>
          {company.name}
        </a>
        <button
          type="button"
          className="rounded-md border border-ink/20 px-3 py-1.5 font-medium sm:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Tutup' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Utama" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-4 sm:flex sm:w-auto sm:flex-row sm:pt-0`}>
          {Object.entries(routes).map(([href, { title }]) => (
            <a
              key={href}
              href={`#${href}`}
              onClick={() => setOpen(false)}
              aria-current={path === href ? 'page' : undefined}
              className="rounded-md px-4 py-2 font-medium hover:bg-mist aria-[current=page]:bg-ink aria-[current=page]:text-white"
            >
              {title}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  )
}
