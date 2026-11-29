import { PageHero } from '../../components/ui'
import { imageCredits, libraryImages } from '../../data/imageCredits'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function CreditsPage() {
  useDocumentTitle('Image credits')
  return (
    <>
      <PageHero eyebrow="Image credits" title="Photography used in this demo" intro="Reference photography for demonstration. Replace it with commissioned Fahari Flowers photography before public launch." />
      <section className="container-x py-14">
        <h2 className="font-heading text-xl font-bold text-forest">Openly licensed images (Wikimedia Commons)</h2>
        <p className="mt-2 max-w-3xl text-stone">Used under the licences shown. CC BY and CC BY-SA licences require this attribution. Images have been resized; no other changes were made.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13.5px]">
            <thead><tr className="border-b border-line text-left text-[11px] tracking-[0.1em] text-stone uppercase"><th className="py-2 pr-3">Image</th><th className="pr-3">Title &amp; author</th><th className="pr-3">Licence</th><th>Source</th></tr></thead>
            <tbody>
              {imageCredits.map((c) => (
                <tr key={c.file} className="border-b border-sand align-top">
                  <td className="py-2.5 pr-3"><img src={`/images/products/${c.file}`} alt="" loading="lazy" className="h-12 w-16 object-cover" /></td>
                  <td className="pr-3 py-2.5"><p className="font-semibold">{c.title}</p><p className="text-stone">{c.author}</p></td>
                  <td className="pr-3 py-2.5 whitespace-nowrap">{c.license}</td>
                  <td className="py-2.5"><a href={c.source} target="_blank" rel="noreferrer noopener" className="break-all text-forest underline underline-offset-2">Wikimedia Commons</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="mt-12 font-heading text-xl font-bold text-forest">Group farm library</h2>
        <p className="mt-2 max-w-3xl text-stone">{libraryImages.length} product photographs and the greenhouse images are from the Pamoja Flowers farm library (sister company), used with permission of the owner for this demo.</p>
      </section>
    </>
  )
}
