import Container from '../components/Container.jsx'

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-extrabold">Halaman tidak ditemukan</h1>
      <a href="#/" className="mt-6 inline-block font-bold text-cobalt underline">Kembali ke Home</a>
    </Container>
  )
}
