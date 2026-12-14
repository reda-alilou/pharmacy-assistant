import { ArrowLeft, ArrowRight, MessagesSquare, Phone } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { pharmacyPhotoCredit, pharmacyPhotoSource, presentationContactPath } from './pages'
import pharmacyPhoto from './pharmacy-counter.jpg'

const articles = [
  {
    slug: 'fiche-officine',
    title: 'Une fiche utile avant la visite',
    summary: 'Trois informations à donner à vos clients avant qu’ils se déplacent.',
    sections: [
      ['Des horaires à jour', 'Affichez vos horaires habituels et signalez les changements avant les week-ends et jours fériés.'],
      ['Une adresse facile à retrouver', 'Indiquez le quartier et un repère simple si l’entrée est difficile à localiser.'],
      ['Un contact visible', 'Placez le numéro ou le canal choisi près des horaires. Vérifiez depuis un téléphone qu’il est facile à trouver.'],
    ],
  },
  {
    slug: 'questions-frequentes-officine',
    icon: MessagesSquare,
    title: 'Préparer les réponses aux questions fréquentes',
    summary: 'Transformez les questions qui reviennent au comptoir en réponses utiles en ligne.',
    sections: [
      ['Écoutez ce qui revient', 'Pendant une semaine, relevez les questions pratiques qui se répètent. Commencez par les trois plus fréquentes.'],
      ['Publiez des réponses courtes', 'Une ou deux phrases suffisent pour préciser un horaire, l’accès à l’officine ou le meilleur moment pour appeler. Faites valider les réponses par votre équipe.'],
      ['Orientez les demandes individuelles', 'Pour une question sur un traitement, indiquez comment parler directement à un pharmacien.'],
    ],
  },
  {
    slug: 'canal-contact-officine',
    icon: Phone,
    title: 'Choisir le bon canal de contact',
    summary: 'Proposez un moyen de vous joindre que votre équipe peut suivre au quotidien.',
    sections: [
      ['Partez de vos habitudes', 'Choisissez le téléphone ou une messagerie déjà consultée par votre équipe. Précisez les créneaux où quelqu’un peut répondre.'],
      ['Testez le parcours sur mobile', 'Ouvrez votre fiche et essayez de joindre l’officine. Le canal doit être visible et facile à utiliser.'],
      ['Faites le point avec l’équipe', 'Après quelques semaines, repérez les demandes récurrentes. Une réponse publique peut suffire pour les questions pratiques les plus courantes.'],
    ],
  },
]

const [featured, ...otherArticles] = articles

export function Blog() {
  return <div className="site-width site-page blog-page">
    <title>Blog — PharmaLink AI</title>
    <h1>Le blog PharmaLink AI</h1>
    <p className="site-intro">Des conseils pratiques pour rendre votre officine plus facile à trouver et à joindre.</p>
    <ul className="blog-articles" aria-label="Articles du blog">
      <li className="blog-featured">
        <article>
          <figure>
            <img src={pharmacyPhoto} width={1280} height={853} alt="" />
            <figcaption>Photo <a href={pharmacyPhotoSource}>{pharmacyPhotoCredit}</a></figcaption>
          </figure>
          <div className="blog-article-copy">
            <h2><a href={`/blog/${featured.slug}`}>{featured.title}<ArrowRight size={20} aria-hidden="true" /></a></h2>
            <p>{featured.summary}</p>
          </div>
        </article>
      </li>
      {otherArticles.map(({ slug, icon: Icon, title, summary }) => <li key={slug}>
        <article className="blog-article-copy">
          {Icon && <Icon className="blog-topic-icon" size={21} aria-hidden="true" />}
          <h2><a href={`/blog/${slug}`}>{title}<ArrowRight size={20} aria-hidden="true" /></a></h2>
          <p>{summary}</p>
        </article>
      </li>)}
    </ul>
  </div>
}

export function BlogArticle({ slug }: { slug: string }) {
  const article = articles.find(item => item.slug === slug)
  const title = article?.title ?? 'Article introuvable'

  return <article className="site-width site-reading blog-article">
    <title>{`${title} — PharmaLink AI`}</title>
    <a className="site-text-link blog-back" href="/blog"><ArrowLeft size={17} aria-hidden="true" /> Retour au blog</a>
    <h1>{title}</h1>
    {article && <>
      <p className="site-intro">{article.summary}</p>
      {article.sections.map(([heading, text]) => <section key={heading}>
        <h2>{heading}</h2>
        <p>{text}</p>
      </section>)}
      <section className="blog-next" aria-labelledby="blog-offer">
        <h2 id="blog-offer">Découvrez la fiche PharmaLink AI</h2>
        <div className="site-actions">
          <Button asChild><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
          <a className="site-text-link" href="/service">Voir le service <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </>}
  </article>
}
