import Nav from '../../components/Nav'
import { ABOUT_TITLE } from '../../constants/copy'

export default function About() {
  return (
    <main className="min-h-svh px-6 pt-24 md:px-10">
      <Nav />
      <h1 className="text-4xl font-bold">{ABOUT_TITLE}</h1>
    </main>
  )
}
