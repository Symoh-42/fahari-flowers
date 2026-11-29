import { Eye, Handshake, Mountain, Scale, Sprout, Target } from 'lucide-react'
import { ButtonLink, PageHero, SectionHeading } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function AboutPage() {
  useDocumentTitle('About')
  return (
    <>
      <PageHero eyebrow="About Fahari Flowers" title="Pride in every stem" intro="“Fahari” is Swahili for pride, and for splendour. It is how Kenyan growers feel about a perfect stem, and what a buyer should feel when they open one of our boxes." image="/images/site/greenhouse-alstroemeria.jpg" />

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading eyebrow="Who we are" title="A Kenyan flower sourcing and export company" />
        <div className="space-y-5 text-[17px] leading-relaxed text-charcoal">
          <p>Fahari Flowers connects international buyers (wholesalers, supermarkets, florists, event companies and distributors) with flowers from Kenyan growers. We source, grade, pack and coordinate export, so buyers can work with one accountable partner rather than many separate contacts.</p>
          <p>Fahari is a sister company to Pamoja Flowers. Pamoja means <i>together</i>; Fahari carries that spirit of partnership into international trade.</p>
        </div>
      </section>

      <section className="bg-forest py-20 text-ivory">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="border border-forest-600 p-8">
            <Eye size={28} className="text-gold" />
            <p className="eyebrow mt-5 text-gold">Our vision</p>
            <p className="display mt-3 text-4xl">To be the most trusted gateway between Kenya’s flower farms and the world’s flower markets.</p>
          </div>
          <div className="border border-forest-600 p-8">
            <Target size={28} className="text-gold" />
            <p className="eyebrow mt-5 text-gold">Our mission</p>
            <p className="mt-3 text-lg leading-relaxed text-[#d8e0da]">To source the finest Kenyan flowers from growers we know, grade and pack them to buyer specifications, and coordinate every step from farm to destination, so international buyers receive consistent quality and Kenyan growers reach the markets they deserve.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="Our approach" title="How we intend to work" />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [Handshake, 'Connecting growers and buyers', 'One platform where growers present their varieties and buyers build mixed orders, with Fahari coordinating between them.'],
            [Scale, 'Quality and transparency', 'Honest grading, clear specifications and pricing, and documentation buyers can rely on. We do not publish claims we cannot support.'],
            [Sprout, 'Long-term partnerships', 'Fair, clear terms with growers and buyers, built for season after season rather than single transactions.'],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Eye
            return (
              <div key={t as string} className="border-t-2 border-gold pt-5">
                <I size={26} className="text-forest" />
                <h3 className="mt-4 font-heading text-xl font-bold text-forest">{t as string}</h3>
                <p className="mt-2 text-stone">{d as string}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <img src="/images/site/greenhouse-rows.jpg" alt="Flowers growing in a Kenyan greenhouse" loading="lazy" className="leaf-corner aspect-[4/3] w-full object-cover" />
          <div>
            <SectionHeading eyebrow="Why Kenyan flowers" title="Grown on the equator, at altitude">
              <p>Kenya is one of the world’s leading cut-flower exporters. Highland growing areas combine equatorial sunlight with cool nights, conditions associated with strong stems, large heads, intense colour and long vase life, and with year-round production.</p>
            </SectionHeading>
            <div className="mt-6 flex items-center gap-3 text-sm text-stone"><Mountain size={20} className="text-forest" />Specific farm locations and certifications are confirmed per order.</div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 text-center">
        <p className="eyebrow">Our commitment</p>
        <p className="display mx-auto mt-4 max-w-3xl text-4xl text-forest sm:text-5xl">What we offer is what you receive: variety, length, grade and quantity, packed and documented correctly.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><ButtonLink to="/flowers">Explore flowers</ButtonLink><ButtonLink to="/contact" variant="secondary">Contact us</ButtonLink></div>
      </section>
    </>
  )
}
