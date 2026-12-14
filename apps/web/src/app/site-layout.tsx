import type { ReactNode } from 'react'
import { BotMessageSquare, Cross, Menu } from 'lucide-react'
import { Button } from '@/shared/ui/button'

const pages = [
  ['/', 'Accueil'],
  ['/service', 'Service'],
  ['/a-propos', 'À propos'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
  ['/faq', 'FAQ'],
] as const

function PageLinks() {
  const currentPath = location.pathname.replace(/\/+$/, '') || '/'
  const sectionPath = currentPath === '/pour-les-pharmacies' ? '/service' : currentPath

  return pages.map(([href, label]) => (
    <a key={href} href={href} aria-current={sectionPath === href ? 'page' : sectionPath.startsWith(`${href}/`) ? 'location' : undefined}>{label}</a>
  ))
}

export function SiteHeader({ chatAction }: { chatAction?: ReactNode }) {
  return <header className="app-header site-header">
    <div className="header-inner">
      <a className="brand" href="/" aria-label="PharmaLink AI, accueil">
        <span className="brand-mark"><Cross size={22} strokeWidth={1.8} aria-hidden="true" /></span>
        <span>PharmaLink<span className="brand-second"> AI</span></span>
      </a>
      <nav className="site-nav" aria-label="Navigation principale"><PageLinks /></nav>
      <div className="site-header-actions">
        {chatAction ?? <Button asChild variant="outline" size="lg" className="site-header-cta">
          <a href="/assistant" aria-label="Ouvrir le chatbot" title="Ouvrir le chatbot">
            <BotMessageSquare className="size-5" aria-hidden="true" />
            <span>Chatbot</span>
          </a>
        </Button>}
        <details className="site-menu">
          <summary aria-label="Menu"><Menu size={20} aria-hidden="true" /></summary>
          <nav aria-label="Navigation mobile"><PageLinks /></nav>
        </details>
      </div>
    </div>
  </header>
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return <div className="site-shell">
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <SiteHeader />
    <main id="contenu" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="site-width footer-content">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="/">PharmaLink AI</a>
            <p>Le contact à distance pour les pharmacies de proximité.</p>
          </div>
          <nav aria-label="Liens utiles">
            <a href="/service">Service</a>
            <a href="/a-propos">À propos</a>
            <a href="/blog">Blog</a>
            <a href="/catalogue">Catalogue</a>
            <a href="/faq">FAQ</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <nav aria-label="Informations légales">
            <a href="/confidentialite">Confidentialité</a>
            <a href="/conditions-de-vente">Conditions de vente</a>
            <a href="/mentions-legales">Mentions légales</a>
          </nav>
          <ul className="footer-socials" aria-label="Réseaux sociaux">
            <li><svg viewBox="0 0 24 24" width="19" height="19" role="img" aria-label="Instagram" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg></li>
            <li><svg viewBox="0 0 24 24" width="19" height="19" role="img" aria-label="Facebook" fill="currentColor">
              <path d="M14 22v-9h3l.5-3H14V8c0-1 .3-2 1.8-2H18V3.3c-.4-.1-1.5-.3-2.8-.3-2.8 0-4.7 1.7-4.7 4.8V10H8v3h2.5v9z" />
            </svg></li>
            <li><svg viewBox="0 0 24 24" width="19" height="19" role="img" aria-label="LinkedIn" fill="currentColor">
              <circle cx="5" cy="5" r="2" /><path d="M3.3 9h3.4v12H3.3zM10 9h3.3v1.6c.6-1.1 1.8-1.9 3.5-1.9 3 0 4.2 1.8 4.2 4.7V21h-3.4v-6.8c0-1.5-.6-2.5-2-2.5s-2.2 1-2.2 2.5V21H10z" />
            </svg></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
}
