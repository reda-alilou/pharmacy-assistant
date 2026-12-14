import type { ReactNode } from 'react'
import { BotMessageSquare, Cross, GitFork, Menu } from 'lucide-react'
import { Button } from '@/shared/ui/button'

const pages = [
  ['/', 'Accueil'],
  ['/pour-les-pharmacies', 'Service'],
  ['/a-propos', 'À propos'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
  ['/faq', 'FAQ'],
] as const

function PageLinks() {
  return pages.map(([href, label]) => (
    <a key={href} href={href} aria-current={location.pathname === href ? 'page' : undefined}>{label}</a>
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
        {chatAction ?? <Button asChild size="icon-lg" className="site-header-cta">
          <a href="/assistant" aria-label="Ouvrir le chatbot" title="Ouvrir le chatbot">
            <BotMessageSquare className="size-[22px]" aria-hidden="true" />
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
            <a href="/pour-les-pharmacies">Service</a>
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
          <a className="footer-social" href="https://github.com/reda-alilou/pharmacy-assistant" rel="noreferrer" aria-label="PharmaLink AI sur GitHub">
            <GitFork size={17} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </footer>
  </div>
}
