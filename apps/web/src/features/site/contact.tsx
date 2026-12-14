import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MapPin, Send, Store } from 'lucide-react'
import { api, ApiError, type ContactSubmission } from '@/shared/api/client'
import { randomId } from '@/shared/lib/random-id'
import { Button } from '@/shared/ui/button'

export function Contact() {
  const isPresentationRequest = new URLSearchParams(location.search).get('motif') === 'presentation'
  const messagePrefix = isPresentationRequest ? 'Demande de présentation PharmaLink\n\n' : ''
  const formTitle = isPresentationRequest ? 'Demander une présentation' : 'Écrire à l’équipe PharmaLink AI'
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const compose = useRef<HTMLElement>(null)
  const previous = useRef<ContactSubmission | null>(null)

  useEffect(() => {
    if (location.hash === '#ecrire') {
      compose.current?.scrollIntoView()
      compose.current?.focus({ preventScroll: true })
    }
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const fields = new FormData(form)
    const email = String(fields.get('email') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    setSent(false)
    if (message.length < 10) {
      setError('Saisissez un message de 10 caractères au minimum.')
      form.querySelector('textarea')?.focus()
      return
    }
    const inboxMessage = messagePrefix + message
    const current = previous.current
    const submission = current?.email === email && current.message === inboxMessage
      ? current : { email, message: inboxMessage, submission_id: randomId() }
    previous.current = submission
    setSending(true)
    setError('')
    try {
      await api.submitContact(submission)
      form.reset()
      previous.current = null
      setSent(true)
    } catch (cause) {
      const status = cause instanceof ApiError ? cause.status : 0
      setError(status === 429 ? 'Trop de messages ont été envoyés. Patientez une minute, puis réessayez.'
        : status === 422 ? 'Vérifiez votre adresse e-mail et la longueur du message.'
        : 'Le message n’a pas pu être enregistré. Réessayez dans quelques instants.')
    } finally {
      setSending(false)
    }
  }

  return <div className="site-width site-page contact-page">
    <title>Contact — PharmaLink AI</title>
    <h1>Contacter PharmaLink AI</h1>
    <div className="contact-routes">
      <section className="contact-route" aria-labelledby="contact-officine">
        <Store size={23} aria-hidden="true" />
        <div>
          <h2 id="contact-officine">Vous représentez une officine</h2>
          <p>Découvrez comment présenter les informations de votre officine et permettre à vos clients de vous joindre avant de venir.</p>
        </div>
        <Button asChild size="lg"><a href="#ecrire">Écrire à PharmaLink <ArrowDown aria-hidden="true" /></a></Button>
      </section>
      <section className="contact-route" aria-labelledby="contact-pharmacie">
        <MapPin size={23} aria-hidden="true" />
        <div>
          <h2 id="contact-pharmacie">Vous souhaitez joindre une pharmacie</h2>
          <p>Retrouvez ses coordonnées pour vérifier ses horaires ou poser une question à son équipe.</p>
        </div>
        <Button asChild variant="outline" size="lg"><a href="/assistant?mode=pharmacie">Chercher une pharmacie à Rabat <ArrowRight aria-hidden="true" /></a></Button>
      </section>
    </div>
    <section ref={compose} id="ecrire" className="contact-compose" aria-labelledby="contact-form-title" tabIndex={-1}>
      <div>
        <h2 id="contact-form-title">{formTitle}</h2>
        <p>{isPresentationRequest
          ? 'Indiquez le nom de votre officine, son quartier et ce que vous souhaitez voir pendant la présentation.'
          : 'Vous pouvez aussi signaler un problème sur le site. Si votre message concerne une officine, indiquez son nom et son quartier.'}</p>
      </div>
      <form className="site-form contact-form" onSubmit={submit} aria-labelledby="contact-form-title" onChange={() => { setSent(false); setError('') }}>
        <fieldset disabled={sending}>
          <label htmlFor="contact-email">Votre adresse e-mail</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
          <label htmlFor="contact-message">{isPresentationRequest ? 'Votre demande' : 'Votre message'}</label>
          <textarea id="contact-message" name="message" minLength={10} maxLength={2000 - messagePrefix.length} rows={5} required aria-describedby="contact-privacy" />
          <p id="contact-privacy">Votre message est enregistré pour que l’équipe puisse vous répondre. Gardez vos ordonnances et informations de santé pour votre pharmacien. <a className="site-inline-link" href="/confidentialite">Confidentialité</a></p>
          <Button type="submit" size="lg"><Send aria-hidden="true" />{sending
            ? 'Envoi en cours…'
            : isPresentationRequest ? 'Envoyer ma demande' : 'Envoyer le message'}</Button>
        </fieldset>
        {error && <p className="site-error" role="alert">{error}</p>}
        {sent && <p className="site-success" role="status"><Check size={18} aria-hidden="true" />{isPresentationRequest
          ? 'Votre demande de présentation a été enregistrée.'
          : 'Votre message a été enregistré.'}</p>}
      </form>
    </section>
    <div className="contact-resources">
      <a className="site-text-link" href="/faq">Consulter les questions fréquentes <ArrowRight size={17} aria-hidden="true" /></a>
      <a className="site-text-link" href="https://github.com/reda-alilou/pharmacy-assistant" rel="noreferrer">Dépôt du projet <ArrowUpRight size={17} aria-hidden="true" /></a>
    </div>
  </div>
}
