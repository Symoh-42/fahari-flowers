import { ButtonLink } from '../components/ui'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-x py-28 text-center">
      <img src="/brand/fahari-symbol-color.svg" alt="" className="mx-auto h-24" />
      <p className="eyebrow mt-8">404</p>
      <h1 className="display mt-3 text-5xl text-forest">This page hasn’t bloomed yet</h1>
      <p className="mt-4 text-stone">The link may be incorrect, or the page isn’t part of this demo.</p>
      <div className="mt-8 flex justify-center gap-3"><ButtonLink to="/">Back home</ButtonLink><ButtonLink to="/flowers" variant="secondary">Explore flowers</ButtonLink></div>
    </section>
  )
}
