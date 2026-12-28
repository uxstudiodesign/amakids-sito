import { useState } from 'react'
import { Copy } from 'lucide-react'
import SectionTag from '../components/SectionTag'
import SepLine from '../components/SepLine'
import { DONATION } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useI18n } from '../i18n'

export default function Sostieni() {
  const { t } = useI18n()
  const s = t.sostieni
  usePageMeta(s.metaTitle, s.metaDesc)
  const [copia, setCopia] = useState<'copiato' | 'erroreCopia' | null>(null)

  async function copiaIban() {
    try {
      await navigator.clipboard.writeText(DONATION.iban)
      setCopia('copiato')
    } catch {
      setCopia('erroreCopia')
    }
  }

  return (
    <>
      <section className="bg-grigio-ch">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTag>{s.tag}</SectionTag>
          <h1 className="mt-2 text-4xl font-black text-teal-scuro">{s.titolo}</h1>
          <p className="mt-4 max-w-2xl text-lg text-grigio">{s.intro}</p>
        </div>
        <SepLine />
      </section>

      <section aria-labelledby="titolo-bonifico" className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h2 id="titolo-bonifico" className="text-3xl font-extrabold text-teal-scuro">
          {s.comeTitolo}
        </h2>
        <p className="mt-4 text-lg text-grigio">{s.istruzioni}</p>
        <dl className="mt-6 divide-y divide-teal-medio/30 rounded-2xl bg-grigio-ch px-4 sm:px-6">
          <div className="py-5">
            <dt className="font-bold text-teal-scuro">IBAN</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="select-all break-all font-mono text-sm font-bold sm:text-xl">
                {DONATION.iban}
              </span>
              <button
                type="button"
                onClick={copiaIban}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-scuro px-5 py-2 font-(family-name:--font-display) font-bold text-bianco transition-colors hover:bg-teal-medio"
              >
                <Copy aria-hidden="true" className="h-4 w-4" />
                {s.copia}
              </button>
              <span role="status" className="text-teal-scuro">{copia && s[copia]}</span>
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-bold text-teal-scuro">{s.causaleLabel}</dt>
            <dd className="mt-1 select-all text-lg font-bold" lang="it">{DONATION.reference}</dd>
          </div>
        </dl>
      </section>
    </>
  )
}
