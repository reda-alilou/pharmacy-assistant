import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { presentationContactPath } from './pages'

const readings = [
  {
    publisher: 'Google · Guide pratique',
    title: 'Modifier votre fiche d’établissement',
    description: 'Retrouvez comment actualiser votre adresse, vos horaires habituels ou exceptionnels et votre numéro de téléphone sur Google. Faites le point sur ce que vos clients peuvent déjà vérifier avant de venir.',
    url: 'https://support.google.com/business/answer/3039617?hl=fr-47',
  },
  {
    publisher: 'ANRT · Enquête 2024–2025',
    title: 'Les usages de la messagerie au Maroc',
    description: 'D’après l’enquête, 84 % des internautes marocains qui utilisent les réseaux sociaux échangent des messages écrits sur WhatsApp. La page 36 détaille aussi les usages vocaux et vidéo.',
    url: 'https://anrt.ma/sites/default/files/2025-10/Enqu%C3%AAte%20TIC%202024-2025.pdf#page=36',
  },
  {
    publisher: 'Fédération internationale pharmaceutique · Rapport en anglais',
    title: 'La place de la pharmacie dans la transformation numérique de la santé',
    description: 'Ce chapitre de la FIP revient sur ses consultations auprès des professionnels de la pharmacie. Il explique l’intérêt d’associer les pharmaciens et les patients à la conception des outils numériques et de mesurer les effets de leur utilisation.',
    url: 'https://www.fip.org/files/content/publications/2025/FINAL_VF-CH8_Pharmacys_role_in_the_digital_transformation_of_health.pdf',
  },
]

export function Blog() {
  return <div className="site-width site-page blog-page">
    <title>Blog — PharmaLink AI</title>
    <h1>Le blog PharmaLink AI</h1>
    <p className="site-intro">Guides et études pour les pharmaciens qui souhaitent être plus faciles à trouver et à joindre.</p>
    <ul className="blog-readings" aria-label="Guides et études">
      {readings.map(({ publisher, title, description, url }) => <li key={url}>
        <article>
          <p className="blog-publisher">{publisher}</p>
          <h2><a href={url}>{title} <ArrowUpRight size={19} aria-hidden="true" /></a></h2>
          <p>{description}</p>
        </article>
      </li>)}
    </ul>
    <section className="blog-next" aria-labelledby="blog-offer">
      <h2 id="blog-offer">Que verrait un client sur votre fiche ?</h2>
      <p>Voyez comment les horaires, les réponses approuvées et le contact de votre équipe apparaissent sur une fiche PharmaLink AI.</p>
      <div className="site-actions">
        <Button asChild><a href={presentationContactPath}>Demander une présentation <ArrowRight aria-hidden="true" /></a></Button>
        <a className="site-text-link" href="/pour-les-pharmacies">Découvrir le service <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  </div>
}
