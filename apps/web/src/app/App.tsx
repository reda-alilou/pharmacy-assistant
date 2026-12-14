import Chat from '@/features/chat/components/chat'
import { Catalogue, MedicationDetail } from '@/features/catalogue/catalogue'
import { About, Faq, Home, LegalNotice, PharmacyOffer, Privacy, SalesTerms } from '@/features/site/pages'
import { Blog, BlogArticle } from '@/features/site/blog'
import { Contact } from '@/features/site/contact'
import { SiteLayout } from './site-layout'

export default function App() {
  const path = location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/assistant') return <Chat />

  let page
  switch (path) {
    case '/': page = <Home />; break
    case '/service':
    case '/pour-les-pharmacies': page = <PharmacyOffer />; break
    case '/catalogue': page = <Catalogue />; break
    case '/a-propos': page = <About />; break
    case '/blog': page = <Blog />; break
    case '/contact': page = <Contact />; break
    case '/faq': page = <Faq />; break
    case '/confidentialite': page = <Privacy />; break
    case '/conditions-de-vente': page = <SalesTerms />; break
    case '/mentions-legales': page = <LegalNotice />; break
    default:
      if (path.startsWith('/catalogue/')) page = <MedicationDetail recordId={path.slice('/catalogue/'.length)} />
      else if (path.startsWith('/blog/')) page = <BlogArticle slug={path.slice('/blog/'.length)} />
      else page = <div className="site-width site-reading">
        <title>Page introuvable — PharmaLink AI</title>
        <h1>Page introuvable</h1><p><a href="/">Retour à l’accueil</a></p>
      </div>
  }
  return <SiteLayout>{page}</SiteLayout>
}
