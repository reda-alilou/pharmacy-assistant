import { expect, test } from '@playwright/test'
import { raw } from '../support/mock-api'

test('catalogue filters lead to shareable medication details', async ({ page }) => {
  const record = raw.selected.medications[0].medication!
  await page.route('**/api/medications/**', async route => {
    const url = new URL(route.request().url())
    if (url.pathname.endsWith('/search')) {
      expect(url.searchParams.get('query')).toBe('ABIP')
      expect(url.searchParams.get('strength')).toBe('15 mg')
      expect(url.searchParams.get('limit')).toBe('24')
      return route.fulfill({ json: { status: 'matches', result_count: 1, medications: [record] } })
    }
    return route.fulfill({ json: record })
  })
  await page.goto('/catalogue')
  await page.getByLabel('Nom du médicament ou substance active').fill('ABIP')
  await page.getByText('Affiner par dosage, forme ou conditionnement').click()
  await page.getByLabel('Dosage', { exact: true }).fill('15 mg')
  await page.getByRole('button', { name: 'Rechercher', exact: true }).click()
  await expect(page.getByRole('heading', { name: '1 présentation trouvée' })).toBeVisible()
  await page.locator('.catalogue-list a').click()
  await expect(page).toHaveURL(/\/catalogue\/9080$/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'ABIP 15 MG' })).toBeVisible()
  await expect(page.getByText('372,00 MAD')).toBeVisible()
  await expect(page.getByRole('link', { name: /AMMPS/ })).toBeVisible()
  await page.getByRole('link', { name: 'Poser une question sur cette présentation' }).click()
  await expect(page.getByRole('textbox', { name: 'Votre question' })).toHaveValue(/ABIP.*BOITE DE 30/)
})

test('showcase presents both pharmacies and the pharmacy offer without a simulated message leaving the browser', async ({ page }) => {
  const posts: string[] = []
  page.on('request', request => {
    if (request.method() === 'POST') posts.push(request.url())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Deux pharmacies à 450 m' })).toBeVisible()
  await expect(page.getByText('Rabat · Exemple fictif')).toBeVisible()
  await page.getByRole('link', { name: 'Voir l’échange fictif', exact: true }).click()
  await expect(page).toHaveURL(/#exemple$/)
  await page.getByText('Contacter l’équipe', { exact: true }).click()
  await expect(page.getByText(/Cet exemple ne transmet aucun message/)).toBeVisible()
  await page.getByRole('region', { name: 'Le service côté officine' }).getByRole('link').click()
  await expect(page.getByRole('heading', { name: 'Le service pour les pharmacies' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Ce que comprend l’offre' })).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('pharmacy owners can go from the homepage offer to a labeled presentation request', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  const submissions: Array<{ email: string; message: string }> = []
  await page.route('**/api/contact', async route => {
    submissions.push(route.request().postDataJSON())
    return route.fulfill({ status: 204 })
  })

  await page.goto('/')
  await page.getByRole('link', { name: 'Voir l’offre pharmacie', exact: true }).click()
  await expect(page).toHaveURL(/\/pour-les-pharmacies$/)
  const presentationLink = page.getByRole('link', { name: 'Demander une présentation' }).first()
  await expect(presentationLink).toBeInViewport()
  await presentationLink.click()

  await expect(page).toHaveURL(/\/contact\?motif=presentation#ecrire$/)
  const form = page.getByRole('form', { name: 'Demander une présentation' })
  const email = form.getByLabel('Votre adresse e-mail')
  await expect(email).toBeInViewport()
  await email.fill('officine@example.org')
  await form.getByLabel('Votre demande').fill('Pharmacie fictive à Agdal. Je souhaite voir la fiche client.')
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click()
  await expect(form.getByRole('status')).toContainText('Votre demande de présentation a été enregistrée')
  expect(submissions).toEqual([expect.objectContaining({
    email: 'officine@example.org',
    message: 'Demande de présentation PharmaLink\n\nPharmacie fictive à Agdal. Je souhaite voir la fiche client.',
  })])
})

test('chatbot opens from the homepage and site header at desktop and mobile widths', async ({ page }) => {
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await page.getByRole('main').getByRole('link', { name: 'Ouvrir le chatbot' }).click()
    await expect(page).toHaveURL(/\/assistant$/)
    await expect(page.getByRole('textbox', { name: 'Votre question' })).toBeVisible()

    await page.goto('/pour-les-pharmacies')
    const header = page.getByRole('banner')
    const chatbot = header.getByRole('link', { name: 'Ouvrir le chatbot' })
    await expect(chatbot).toBeInViewport()
    await expect(chatbot.locator('svg')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await chatbot.click()
    await expect(page).toHaveURL(/\/assistant$/)
  }
})

test('the pharmacy site links the team, published readings, and legal pages', async ({ page }) => {
  await page.goto('/')
  const photo = page.getByRole('img', { name: /pharmaciens au comptoir/ })
  await expect(photo).toBeVisible()
  await expect.poll(() => photo.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)

  const navigation = page.getByRole('navigation', { name: 'Navigation principale' })
  await navigation.getByRole('link', { name: 'Service' }).click()
  await expect(page).toHaveURL(/\/pour-les-pharmacies$/)
  await navigation.getByRole('link', { name: 'À propos' }).click()
  const team = page.getByRole('region', { name: 'L’équipe' })
  await expect(team.getByRole('heading', { level: 3 })).toHaveText(['Reda Alilou', 'GOURICHI Abdellah', 'BOULKADI Abdessamad'])

  await navigation.getByRole('link', { name: 'Blog' }).click()
  const readings = page.getByRole('list', { name: 'Guides et études' }).getByRole('link')
  await expect(readings).toHaveCount(3)
  await expect(readings.nth(1)).toHaveAttribute('href', /^https:\/\/anrt\.ma\//)
  await page.getByRole('link', { name: 'Demander une présentation' }).click()
  await expect(page.getByRole('form', { name: 'Demander une présentation' })).toBeVisible()

  const legal = page.getByRole('navigation', { name: 'Informations légales' })
  for (const title of ['Confidentialité', 'Conditions de vente', 'Mentions légales']) {
    await legal.getByRole('link', { name: title }).click()
    await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible()
  }
})

test('mobile navigation is keyboard accessible and missing catalogue records have a recovery link', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  const menu = page.locator('summary[aria-label="Menu"]')
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('navigation', { name: 'Navigation mobile' }).getByRole('link', { name: 'FAQ' }).click()
  await expect(page.getByRole('heading', { name: 'Questions fréquentes' })).toBeVisible()
  await page.getByText('D’où viennent les prix ?', { exact: true }).click()
  await expect(page.getByText(/Ils proviennent des relevés/)).toBeVisible()
  await page.route('**/api/medications/999999', route => route.fulfill({ status: 404, json: { detail: 'Missing' } }))
  await page.goto('/catalogue/999999')
  await expect(page.getByRole('heading', { name: 'Fiche introuvable' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Retour au catalogue' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('contact routes pharmacy teams to the form and visitors to pharmacy lookup', async ({ page }) => {
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 820 })
    await page.goto('/contact')
    const formLink = page.getByRole('link', { name: 'Écrire à PharmaLink' })
    await formLink.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/contact#ecrire$/)
    await expect(page.getByRole('form', { name: 'Écrire à l’équipe PharmaLink AI' })).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(page.getByLabel('Votre adresse e-mail')).toBeFocused()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('link', { name: 'Chercher une pharmacie à Rabat' }).click()
    await expect(page).toHaveURL(/\/assistant\?mode=pharmacie$/)
    await expect(page.getByRole('textbox', { name: 'Votre question' })).toHaveValue('Je cherche une pharmacie à Rabat.')
  }
})

test('contact preserves the message and its submission ID after a temporary failure', async ({ page }) => {
  const submissions: unknown[] = []
  await page.route('**/api/contact', async route => {
    submissions.push(route.request().postDataJSON())
    if (submissions.length === 1) return route.fulfill({ status: 503, json: { detail: { code: 'storage_unavailable' } } })
    return route.fulfill({ status: 204 })
  })
  await page.goto('/contact')
  await page.getByLabel('Votre adresse e-mail').fill('test@example.org')
  await page.getByLabel('Votre message').fill('Retour fictif sur le catalogue.')
  await page.getByRole('button', { name: 'Envoyer le message' }).click()
  await expect(page.getByRole('alert')).toContainText('Le message n’a pas pu être enregistré')
  await expect(page.getByLabel('Votre message')).toHaveValue('Retour fictif sur le catalogue.')
  await page.getByRole('button', { name: 'Envoyer le message' }).click()
  await expect(page.getByRole('status')).toContainText('Votre message a été enregistré.')
  expect(submissions).toHaveLength(2)
  expect(submissions[0]).toEqual(submissions[1])
})
