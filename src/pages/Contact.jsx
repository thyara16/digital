import { useState } from 'react'
import Container from '../components/Container.jsx'
import { company } from '../data/company.js'

const field = 'mt-1 w-full rounded-md border border-ink/30 bg-white px-3 py-2.5'

export default function Contact() {
  const [status, setStatus] = useState('')

  // Tanpa backend: formulir membuka aplikasi email dengan pesan yang sudah terisi.
  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const subject = encodeURIComponent(`Pesan dari ${data.name}`)
    const body = encodeURIComponent(`${data.message}\n\nNama: ${data.name}\nEmail: ${data.email}`)
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
    setStatus(`Lanjutkan pengiriman di aplikasi email Anda. Jika tidak terbuka, kirim ke ${company.email}.`)
  }

  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Contact Us</h1>
          <p className="mt-6 max-w-prose text-lg">Ceritakan kebutuhan Anda. Kami bantu menentukan langkah pertamanya.</p>
          <dl className="mt-10 space-y-5">
            {[['Email', company.email], ['Telepon', company.phone], ['Alamat', company.address], ['Jam kerja', company.hours]].map(([k, v]) => (
              <div key={k}>
                <dt className="font-bold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 rounded-lg bg-mist p-6 sm:p-8">
          <label className="block font-medium">Nama
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block font-medium">Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block font-medium">Pesan
            <textarea name="message" rows="5" required className={field} />
          </label>
          <button type="submit" className="cursor-pointer rounded-md bg-cobalt px-6 py-3 font-bold text-white hover:bg-ink">Kirim lewat email</button>
          <p role="status">{status}</p>
        </form>
      </Container>
    </section>
  )
}
