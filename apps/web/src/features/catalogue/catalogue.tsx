import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, ImageOff, Search } from 'lucide-react'
import { api, ApiError } from '@/shared/api/client'
import { Button } from '@/shared/ui/button'
import { collected, money } from '@/features/results/lib/presentation'
import { SourceLink } from '@/features/results/components/source-link'

const pageSize = 24
const fields = [
  ['strength', 'Dosage', '15 mg'],
  ['form', 'Forme', 'Comprimés'],
  ['presentation', 'Conditionnement', 'Boîte de 30'],
] as const

function getSearch(query: string) {
  return api.searchMedications(new URLSearchParams(query))
}

type Resource<T> = { status: 'loading' } | { status: 'loaded'; value: T } | { status: 'error'; code: number }

function useResource<T>(load: (key: string) => Promise<T>, key: string) {
  const [resource, setResource] = useState<Resource<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!key) return
    let active = true
    load(key).then(value => {
      if (active) setResource({ status: 'loaded', value })
    }).catch(cause => {
      if (active) setResource({ status: 'error', code: cause instanceof ApiError ? cause.status : 0 })
    })
    return () => { active = false }
  }, [attempt, key, load])

  return {
    resource,
    retry: () => { setResource({ status: 'loading' }); setAttempt(value => value + 1) },
  }
}

export function Catalogue() {
  const input = new URLSearchParams(location.search)
  const filters = new URLSearchParams()
  for (const field of ['query', ...fields.map(([name]) => name)]) {
    const value = input.get(field)?.trim().slice(0, 200)
    if (value) filters.set(field, value)
  }
  const query = filters.get('query') ?? ''
  const requestedPage = Number(input.get('page'))
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 4167 ? requestedPage : 1
  const offset = (page - 1) * pageSize
  const request = new URLSearchParams(filters)
  request.set('limit', String(pageSize))
  request.set('offset', String(offset))
  const { resource, retry } = useResource(getSearch, query ? request.toString() : '')

  function pageLink(next: number) {
    const params = new URLSearchParams(filters)
    params.set('page', String(next))
    return '/catalogue?' + params.toString()
  }

  return <div className="site-width site-page">
    <title>Catalogue des médicaments — Assistant pharmacie</title>
    <div className="site-page-intro">
      <h1>Catalogue des médicaments</h1>
      <p className="site-intro">Retrouvez une présentation et son prix public enregistré en recherchant par nom ou substance active.</p>
    </div>
    <form className="site-form catalogue-search" action="/catalogue" method="get" role="search" aria-label="Catalogue des médicaments">
      <label htmlFor="medication-query">Nom du médicament ou substance active</label>
      <div className="search-input-row">
        <input id="medication-query" name="query" type="search" maxLength={200} defaultValue={query} placeholder="Ex. ABIP ou paracétamol" required />
        <Button type="submit" size="lg"><Search aria-hidden="true" />Rechercher</Button>
      </div>
      <details className="search-filters" open={fields.some(([name]) => filters.has(name)) || undefined}>
        <summary>Affiner par dosage, forme ou conditionnement <ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="filter-fields">{fields.map(([name, label, placeholder]) => <div key={name}>
          <label htmlFor={'filter-' + name}>{label}</label>
          <input id={'filter-' + name} name={name} defaultValue={filters.get(name) ?? ''} placeholder={placeholder} maxLength={200} />
        </div>)}</div>
      </details>
    </form>
    {!query ? <p className="search-example">Exemple de recherche <a href="/catalogue?query=ABIP">ABIP</a></p>
      : resource.status === 'loading' ? <p className="site-status" role="status">Recherche dans le catalogue…</p>
      : resource.status === 'error' ? <div className="site-status" role="alert">
        <p>La recherche est indisponible pour le moment.</p>
        <Button type="button" variant="outline" onClick={retry}>Relancer la recherche</Button>
      </div> : <section className="catalogue-results" aria-labelledby="catalogue-results">
        <h2 id="catalogue-results">{resource.value.result_count === 1 ? '1 présentation trouvée'
          : `${resource.value.result_count} présentations trouvées`}</h2>
        {resource.value.status === 'suggestions' && <p className="search-example">Vouliez-vous rechercher {Array.from(new Set(resource.value.suggestions.map(({ term }) => term))).map(term =>
          <a key={term} href={'/catalogue?' + new URLSearchParams({ query: term })}>{term}</a>)} ?</p>}
        {resource.value.status === 'not_found' && <p>Vérifiez le nom ou essayez en retirant un filtre.</p>}
        {resource.value.medications.length ? <ul className="catalogue-list">
          {resource.value.medications.map(record => <li key={record.source_record_id}>
            <a href={'/catalogue/' + record.source_record_id}>
              <div><h3>{record.brand_name} <span>{record.dosage}</span></h3>
                <p>{record.active_substance}</p><p>{record.presentation}</p></div>
              <span className="catalogue-price">{money(record.ppv_price_mad)}</span>
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </li>)}
        </ul> : resource.value.status === 'matches' && <p>Cette page est vide. <a className="site-inline-link" href={pageLink(1)}>Revenir à la première page</a></p>}
        {resource.value.result_count > pageSize && offset < resource.value.result_count && <nav className="catalogue-pagination" aria-label="Pages de résultats">
          {page > 1 && <Button asChild variant="outline"><a href={pageLink(page - 1)}><ArrowLeft aria-hidden="true" />Précédente</a></Button>}
          <span>Page {page} sur {Math.ceil(resource.value.result_count / pageSize)}</span>
          {offset + pageSize < resource.value.result_count && <Button asChild variant="outline"><a href={pageLink(page + 1)}>Suivante <ArrowRight aria-hidden="true" /></a></Button>}
        </nav>}
      </section>}
  </div>
}

export function MedicationDetail({ recordId }: { recordId: string }) {
  const validId = /^\d{1,20}$/.test(recordId)
  const { resource, retry } = useResource(api.medication, validId ? recordId : '')
  const back = <a className="site-text-link detail-back" href="/catalogue"><ArrowLeft size={17} aria-hidden="true" />Retour au catalogue</a>

  if (!validId || resource.status !== 'loaded') {
    const missing = !validId || (resource.status === 'error' && resource.code === 404)
    return <div className="site-width site-page">
      <title>Fiche médicament — Assistant pharmacie</title>
      {back}<h1>{missing ? 'Fiche introuvable' : 'Fiche médicament'}</h1>
      {missing ? <p>Recherchez le nom du médicament pour retrouver une présentation du catalogue.</p>
        : resource.status === 'loading' ? <p className="site-status" role="status">Chargement de la fiche…</p>
        : <div className="site-status" role="alert">
          <p>Cette fiche est temporairement indisponible.</p><Button variant="outline" onClick={retry}>Réessayer</Button>
        </div>}
    </div>
  }

  const record = resource.value
  const related = new URLSearchParams({ query: record.brand_name, strength: record.dosage })
  const sources = [
    { source: 'AMMPS', source_url: record.source_url, fetched_at_utc: record.source_fetched_at_utc },
    ...record.source_observations,
  ]

  return <article className="site-width site-page medication-detail">
    <title>{`${record.brand_name} ${record.dosage} — Assistant pharmacie`}</title>
    {back}
    <div className="detail-grid">
      <div className="detail-summary">
        <h1>{record.brand_name} <span>{record.dosage}</span></h1>
        <p className="site-intro">{record.presentation}</p>
        <p>Présentation de {record.active_substance.toLocaleLowerCase('fr')} enregistrée dans le catalogue AMMPS.</p>
        <dl className="detail-facts">
          <div><dt>Substance active</dt><dd>{record.active_substance}</dd></div>
          <div><dt>Dosage</dt><dd>{record.dosage}</dd></div>
          <div><dt>Forme</dt><dd>{record.form}</dd></div>
          <div><dt>Conditionnement</dt><dd>{record.presentation}</dd></div>
          <div><dt>Commercialisation enregistrée</dt><dd>{record.commercialization_status}</dd></div>
          <div><dt>Stock en pharmacie</dt><dd>Non vérifié</dd></div>
        </dl>
        <p className="detail-price">Prix public enregistré (PPV)<strong>{money(record.ppv_price_mad)}</strong></p>
        <Button asChild size="lg"><a href={'/assistant?presentation=' + record.source_record_id}>Poser une question sur cette présentation <ArrowRight aria-hidden="true" /></a></Button>
      </div>
      <div className="detail-image"><ImageOff size={30} strokeWidth={1.5} aria-hidden="true" /><p>Photo de l’emballage indisponible</p></div>
    </div>
    <section className="detail-sources" aria-labelledby="fiche-sources">
      <h2 id="fiche-sources">Sources de la fiche</h2>
      <ul>{sources.map((entry, index) => <li key={entry.source_url + index}>
        <SourceLink url={entry.source_url}>{entry.source}</SourceLink><span>{collected(entry.fetched_at_utc)}</span>
      </li>)}</ul>
      {record.data_conflicts.length > 0 && <p>Des différences figurent dans les relevés. Les informations de la fiche suivent la source AMMPS.</p>}
    </section>
    <a className="site-text-link" href={'/catalogue?' + related}>Voir les présentations de {record.brand_name} <ArrowRight size={17} aria-hidden="true" /></a>
  </article>
}
