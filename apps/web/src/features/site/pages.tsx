import { ArrowRight, BotMessageSquare, ChevronDown, ClipboardList, MapPin, MessageCircle, Phone, Store } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import pharmacyPhoto from './pharmacy-counter.jpg'

export const presentationContactPath = '/contact?motif=presentation#ecrire'

const team = [
  {
    name: 'Reda Alilou',
    slug: 'reda-alilou',
    initials: 'RA',
    role: 'Produit et intégration',
    focus: 'Relier la fiche de l’officine, l’assistant et le contact avec son équipe pour que le client sache quoi faire à chaque étape.',
  },
  {
    name: 'GOURICHI Abdellah',
    slug: 'abdellah-gourichi',
    initials: 'AG',
    role: 'Données et qualité',
    focus: 'Organiser les données du catalogue et de l’annuaire, identifier leurs sources et distinguer les informations disponibles de celles à confirmer.',
  },
  {
    name: 'BOULKADI Abdessamad',
    slug: 'abdessamad-boulkadi',
    initials: 'AB',
    role: 'Expérience et tests',
    focus: 'Vérifier le parcours sur téléphone, de la recherche d’une pharmacie à la prise de contact, et repérer les étapes qui prêtent à confusion.',
  },
]
const teamPortraits = import.meta.glob<string>('./team-photos/*.jpg', { eager: true, import: 'default', query: '?url' })
const pharmacyPhotoSource = 'https://www.pexels.com/photo/man-and-woman-working-together-in-a-pharmacy-8657290/'
const pharmacyPhotoCredit = 'cottonbro studio / Pexels'

const offer = [
  { title: 'Une fiche à partager', description: 'Présentez l’adresse, les horaires et les coordonnées utiles de l’officine.', icon: Store },
  { title: 'Des réponses approuvées', description: 'Choisissez les réponses aux questions courantes que le visiteur peut consulter à distance.', icon: ClipboardList },
  { title: 'Un accès à l’équipe', description: 'Indiquez le canal permettant de joindre l’officine quand une réponse humaine est nécessaire.', icon: Phone },
]

export function Home() {
  return <>
    <title>PharmaLink AI — Le contact à distance pour les pharmacies</title>
    <section className="home-hero site-width">
      <div className="hero-copy">
        <h1>Rendez votre officine <em>facile à joindre.</em></h1>
        <p>Quand deux pharmacies sont à la même distance, un client peut choisir celle qu’il peut joindre avant de partir. PharmaLink AI aide votre officine à se faire trouver et à répondre aux questions pratiques.</p>
        <div className="site-actions">
          <Button asChild size="lg"><a href="/pour-les-pharmacies">Voir l’offre pharmacie <ArrowRight aria-hidden="true" /></a></Button>
          <Button asChild variant="outline" size="lg"><a href="/assistant"><BotMessageSquare aria-hidden="true" /> Ouvrir le chatbot</a></Button>
        </div>
      </div>
      <figure className="home-photo">
        <img src={pharmacyPhoto} width={1280} height={853} fetchPriority="high" alt="Deux pharmaciens au comptoir, l’un au téléphone et l’autre devant un ordinateur" />
        <figcaption>
          Photo d’illustration · <a href={pharmacyPhotoSource}>{pharmacyPhotoCredit}</a>
        </figcaption>
      </figure>
    </section>
    <section className="home-example site-width" aria-labelledby="comparison-title">
      <div>
        <h2 id="comparison-title">Deux pharmacies à 450 m</h2>
        <p className="comparison-location"><MapPin size={16} aria-hidden="true" /> Rabat · Exemple fictif</p>
        <p className="comparison-intro">Un client veut vérifier les horaires du samedi. Il peut poser sa question en ligne à la pharmacie B.</p>
      </div>
      <ul className="comparison-list">
          <li>
            <div><h3>Pharmacie A</h3><p>Fiche et coordonnées</p></div><span className="comparison-distance">450 m</span>
          </li>
          <li>
            <div><h3>Pharmacie B</h3><p className="contact-capability"><MessageCircle size={15} aria-hidden="true" /> Contact à distance</p></div>
            <span className="comparison-distance">450 m</span>
            <a className="site-text-link" href="#exemple">Voir l’échange fictif <ArrowRight size={16} aria-hidden="true" /></a>
          </li>
      </ul>
    </section>
    <section className="site-width patient-example" id="exemple" aria-labelledby="parcours">
      <div>
        <h2 id="parcours">Une question avant de partir</h2>
        <p>L’officine renseigne ses horaires et choisit quelles réponses afficher. Son équipe reste disponible sur le canal de contact de l’officine pour les demandes qui nécessitent un échange.</p>
      </div>
      <div className="example-dialogue">
        <header><div><h3>Pharmacie B</h3><p>Échange fictif</p></div><MessageCircle size={21} aria-hidden="true" /></header>
        <div className="example-turn">
          <p><strong>Client</strong>Vous êtes ouverts samedi après-midi&nbsp;?</p>
          <p><strong>Assistant de la pharmacie</strong>Dans cet exemple, les horaires renseignés pour le samedi sont de 9&nbsp;h à 18&nbsp;h.</p>
        </div>
        <details className="example-contact">
          <summary><Phone size={17} aria-hidden="true" /> Contacter l’équipe <ChevronDown size={16} aria-hidden="true" /></summary>
          <p>La fiche d’une officine participant au service indiquerait ici son canal de contact. Cet exemple ne transmet aucun message.</p>
        </details>
      </div>
    </section>
    <section className="site-width home-about" aria-labelledby="projet">
      <h2 id="projet">Le service côté officine</h2>
      <div><p>La fiche de votre officine regroupe les informations que les clients cherchent avant de venir, les réponses validées par votre équipe et le canal de contact que vous choisissez.</p>
        <a className="site-text-link" href="/pour-les-pharmacies">Découvrir l’offre pharmacie <ArrowRight size={17} aria-hidden="true" /></a></div>
    </section>
    <section className="home-cta" aria-labelledby="demarrer">
      <div className="site-width">
        <h2 id="demarrer">Vous représentez une pharmacie ?</h2>
        <Button asChild size="lg"><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
      </div>
    </section>
  </>
}

export function PharmacyOffer() {
  return <article className="site-width site-page pharmacy-offer">
    <title>Pour les pharmacies — PharmaLink AI</title>
    <h1>Le service pour les pharmacies</h1>
    <p className="site-intro">Quand un client hésite entre deux pharmacies proches, pouvoir poser une question avant de partir peut orienter son choix. Avec PharmaLink AI, rendez ce contact visible dès la recherche.</p>
    <div className="site-actions">
      <Button asChild size="lg"><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
    </div>
    <div className="offer-layout">
      <section aria-labelledby="offer-contents">
        <h2 id="offer-contents">Ce que comprend l’offre</h2>
        <ul className="offer-items">{offer.map(({ title, description, icon: Icon }) => <li key={title}>
          <Icon size={21} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div>
        </li>)}</ul>
      </section>
      <aside className="offer-example" aria-labelledby="offer-label">
        <h2 id="offer-label">Ce que voit le client</h2>
        <p>Sur une fiche équipée du service, ce libellé signale un moyen de joindre la pharmacie avant de se rendre sur place.</p>
        <span className="contact-capability"><MessageCircle size={16} aria-hidden="true" /> Contact à distance</span>
        <a className="site-text-link" href="/#exemple">Voir le parcours client <ArrowRight size={17} aria-hidden="true" /></a>
      </aside>
    </div>
    <section className="offer-pilot">
      <h2>Découvrez le service pour votre officine</h2>
      <p>La présentation montre ce qu’un client verrait sur la fiche de votre officine, comment il poserait une question et comment il pourrait joindre votre équipe.</p>
      <Button asChild size="lg"><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
    </section>
  </article>
}

export function About() {
  return <article className="site-width site-page about-page">
    <title>À propos — PharmaLink AI</title>
    <h1>À propos de PharmaLink AI</h1>
    <p className="site-intro">Nous sommes trois étudiants en ingénierie des données. Notre mission est d’aider les pharmacies de proximité à se faire trouver et à répondre aux questions pratiques de leurs clients avant un déplacement.</p>
    <section className="about-team" aria-labelledby="about-team">
      <h2 id="about-team">L’équipe</h2>
      <ul>
        {team.map(({ name, slug, initials, role, focus }) => {
          const portrait = teamPortraits[`./team-photos/${slug}.jpg`]
          return <li key={slug}>
            <div className="team-portrait">
              {portrait ? <img src={portrait} alt={`Portrait de ${name}`} /> : <span aria-hidden="true">{initials}</span>}
            </div>
            <div className="team-profile">
              <h3>{name}</h3>
              <p className="team-role">{role}</p>
              <p>{focus}</p>
            </div>
          </li>
        })}
      </ul>
    </section>
    <div className="about-overview">
      <section aria-labelledby="about-story">
        <h2 id="about-story">Notre histoire</h2>
        <p>Nous sommes partis d’un problème courant. Un client trouve deux pharmacies proches de chez lui et veut vérifier les horaires du samedi. S’il sait facilement comment joindre l’une des deux, il a une raison de commencer par elle.</p>
        <p>Nous avons conçu la fiche PharmaLink AI autour de ce moment. Le client y trouve les horaires, les coordonnées et les réponses pratiques que l’officine choisit de publier.</p>
      </section>
      <section className="about-built" aria-labelledby="about-built">
        <h2 id="about-built">Ce que nous avons construit</h2>
        <p>Notre assistant permet déjà de rechercher les coordonnées d’une pharmacie à Rabat. Le catalogue affiche les sources utilisées pour ses fiches de médicaments, dont les données de l’AMMPS.</p>
        <a className="site-text-link" href="/assistant?mode=pharmacie">Essayer la recherche de pharmacie <ArrowRight size={17} aria-hidden="true" /></a>
        <a className="site-text-link" href="/catalogue">Consulter le catalogue <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
    </div>
    <section className="about-values" aria-labelledby="about-values">
      <h2 id="about-values">Nos valeurs</h2>
      <dl>
        <div><dt>Proximité</dt><dd>Faire ressortir les informations utiles au client qui cherche une pharmacie dans son quartier.</dd></div>
        <div><dt>Clarté</dt><dd>Laisser chaque officine choisir les informations et les réponses qu’elle souhaite publier.</dd></div>
        <div><dt>Contact humain</dt><dd>Renvoyer le client vers le canal choisi par l’officine dès qu’une question demande l’intervention de son équipe.</dd></div>
      </dl>
    </section>
    <section className="about-contact" aria-labelledby="about-contact">
      <h2 id="about-contact">Parlons de votre officine</h2>
      <p>Lors d’une présentation, nous pouvons parcourir une fiche avec vous, examiner les questions que vos clients posent souvent et voir quel moyen de contact convient à votre équipe.</p>
      <div className="site-actions">
        <Button asChild><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
        <a className="site-text-link" href="/pour-les-pharmacies">Découvrir le service <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  </article>
}

const questions = [
  ['Les pharmacies de l’exemple sont-elles réelles ?', 'Les pharmacies A et B, les distances et l’échange du parcours sont fictifs. Ils illustrent le choix entre deux officines situées à la même distance.'],
  ['Comment peut-on joindre une pharmacie ?', 'Sur la fiche d’une officine équipée, vous pouvez consulter ses réponses approuvées et retrouver le canal de contact choisi par son équipe.'],
  ['À qui s’adresse l’offre PharmaLink AI ?', 'L’offre s’adresse aux pharmaciens titulaires qui souhaitent rendre leur officine plus facile à joindre.'],
  ['Comment rechercher un médicament ?', 'Dans le catalogue, cherchez par nom ou substance active. Précisez le dosage, la forme ou le conditionnement si plusieurs résultats s’affichent. Ouvrez la fiche correspondant à l’emballage que vous cherchez.'],
  ['Comment prendre une photo utile ?', 'Cadrez la boîte en entier. Utilisez une lumière uniforme et vérifiez que le nom et le dosage sont lisibles. Dans l’assistant, choisissez le bouton photo et joignez une image de moins de 15 Mo. Vérifiez les candidats proposés sur votre emballage.'],
  ['D’où viennent les prix ?', 'Ils proviennent des relevés du catalogue AMMPS et sont affichés en dirhams marocains. La fiche précise la date de collecte lorsqu’elle est disponible. Un prix peut manquer ou avoir changé depuis la collecte.'],
  ['Puis-je vérifier le stock ou trouver une pharmacie ?', 'L’assistant peut rechercher des coordonnées dans un annuaire partiel de Rabat. Pour confirmer le stock, les horaires ou une garde, contactez directement la pharmacie.'],
  ['Dans quelles langues puis-je poser une question ?', 'Vous pouvez écrire en français, en arabe ou en darija, y compris en mélangeant ces langues. Les menus et les pages du site sont en français.'],
  ['Combien de temps ma conversation reste-t-elle disponible ?', 'Votre conversation est temporaire. Elle expire après 30 minutes d’inactivité. Le bouton Nouvelle conversation permet de la supprimer plus tôt.'],
  ['Puis-je passer une commande ou obtenir un conseil médical ?', 'Vous pouvez consulter des informations pratiques et retrouver les coordonnées d’une officine. Pour une commande ou un conseil de traitement, prenez contact avec votre pharmacien.'],
]

export function Faq() {
  return <div className="site-width site-reading">
    <title>Questions fréquentes — PharmaLink AI</title>
    <h1>Questions fréquentes</h1>
    <div className="faq-list">
      {questions.map(([question, answer]) => <details key={question}>
        <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>)}
    </div>
    <a className="site-text-link" href="/contact">Contacter l’équipe <ArrowRight size={17} aria-hidden="true" /></a>
  </div>
}

export function Privacy() {
  return <article className="site-width site-reading">
    <title>Confidentialité — PharmaLink AI</title>
    <h1>Confidentialité</h1>
    <p className="site-intro">Données utilisées par l’assistant et le formulaire de contact de PharmaLink AI.</p>
    <section>
      <h2>Questions et photos</h2>
      <p>Le navigateur garde un identifiant temporaire dans l’onglet pour retrouver la conversation. Le serveur conserve l’échange jusqu’à son expiration après 30 minutes d’inactivité ou jusqu’à sa suppression via Nouvelle conversation.</p>
      <p>Le texte des questions est transmis au fournisseur de traitement linguistique configuré pour comprendre la demande. Le service local analyse les photos pendant la demande. Le texte reconnu peut figurer dans la conversation et dans les journaux du service local.</p>
      <p>Cadrez la boîte de médicament seule et évitez d’inclure une ordonnance, un nom ou des informations médicales personnelles.</p>
    </section>
    <section>
      <h2>Messages de contact</h2>
      <p>Votre adresse e-mail et votre message sont enregistrés pour que l’équipe puisse vous répondre. Le service supprime les messages après 30 jours lorsqu’il fonctionne.</p>
    </section>
    <a className="site-text-link" href="/contact">Contacter l’équipe au sujet de vos données <ArrowRight size={17} aria-hidden="true" /></a>
  </article>
}

export function LegalNotice() {
  return <article className="site-width site-reading">
    <title>Mentions légales — PharmaLink AI</title>
    <h1>Mentions légales</h1>
    <section>
      <h2>Équipe éditoriale</h2>
      <p>PharmaLink AI est porté par {new Intl.ListFormat('fr').format(team.map(({ name }) => name))}.</p>
      <p>Pour toute question concernant le site, <a className="site-inline-link" href="/contact">contactez l’équipe PharmaLink AI</a>.</p>
    </section>
    <section>
      <h2>Crédit photographique</h2>
      <p>Accueil · <a className="site-inline-link" href={pharmacyPhotoSource}>{pharmacyPhotoCredit}</a>, sous <a className="site-inline-link" href="https://www.pexels.com/license/">licence Pexels</a>.</p>
    </section>
    <section>
      <h2>Données personnelles</h2>
      <p>Les traitements liés au formulaire de contact et à l’assistant sont décrits sur la page <a className="site-inline-link" href="/confidentialite">Confidentialité</a>.</p>
    </section>
  </article>
}

export function SalesTerms() {
  return <article className="site-width site-reading">
    <title>Conditions de vente — PharmaLink AI</title>
    <h1>Conditions de vente</h1>
    <p className="site-intro">Conditions de l’offre professionnelle, destinée aux officines.</p>
    <section>
      <h2>Demande de présentation</h2>
      <p>Le formulaire permet à une officine d’échanger avec l’équipe PharmaLink AI sur ses besoins. L’envoi du formulaire ouvre une prise de contact sans engagement.</p>
    </section>
    <section>
      <h2>Proposition commerciale</h2>
      <p>Les modalités de souscription, le prix, la durée et l’accompagnement sont à préciser dans la proposition commerciale soumise à l’officine. Les conditions applicables sont celles convenues entre l’officine et PharmaLink AI.</p>
    </section>
    <div className="site-actions">
      <Button asChild><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
      <a className="site-text-link" href="/confidentialite">Confidentialité</a>
    </div>
  </article>
}
