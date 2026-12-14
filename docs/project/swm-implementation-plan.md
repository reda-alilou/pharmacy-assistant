# SWM implementation plan for Assistant pharmacie

This plan applies the page structure and e-merchandising principles from *Création et conception SWM.pdf* (pp. 1–5) to the current pharmacy information assistant. The proposed user journeys are to find a medication presentation, identify a box from a photo, and look up a pharmacy in Rabat. Use the existing healthcare visual style and French interface labels across the site.

The first version is a single React chat with medication and pharmacy cards, recorded prices, and source details. The core API already supports direct medication search and lookup by presentation ID. The proposed next version adds a navigable site around those capabilities. [Current project reference](../../PROJECT_CONTEXT.md) · [First-version decisions](../../DECISION_LOG.md) · [Catalogue API](../../services/core/src/pharmacy_core/api/routes/catalogue.py)

## 1. Accueil and shared navigation

*PDF pp. 1–3. The homepage presents the offer, reassures visitors, and gives them a clear action and access to the rest of the site.*

- [ ] Create a dedicated homepage at `/`. Put the existing chat at `/assistant` and link to it from the header and homepage.
- [ ] Use a shared header with the existing logo, a mobile-friendly menu, and the primary action **Poser une question**. Link to **Accueil**, **Catalogue**, **À propos**, **Contact** and **FAQ**. Repeat the main action near the end of the homepage.
- [ ] Build the first screen around a short title, an explanation of what the assistant offers, and a representative visual of the experience. Give **Rechercher un médicament** a clear path to the catalogue.
- [ ] Add an offer section that groups the three existing tasks. Under medication lookup, distinguish searching by name or active ingredient, choosing a presentation, and identifying a box by photo. Add a short project introduction that leads to **À propos**.
- [ ] Put reassurance close to the main actions. Show that prices are recorded in MAD and backed by dated sources, stock is unverified, and the directory covers part of Rabat. Use genuine feedback if available and approved for publication. The existing source links can support credibility from day one.
- [ ] Add a footer with the project’s available contact details, useful page links, and accurate legal and privacy information based on how this demo handles chats, photos, and contact submissions.

The diagram on p. 2 shows the sequence from header and hero to introduction, offer, testimonials, repeated action and footer. The Argania mockup on p. 3 illustrates that sequence with an unrelated product. Promotions and newsletter signup are examples to consider only if the project has a real offer or mailing list.

## 2. À propos

*PDF p. 4. Introduce the people behind the site, what they do and why, using an honest story.*

- [ ] Create `/a-propos` as **À propos** or **Qui sommes-nous ?**. Identify the project team or operator and describe the problem the demo addresses, its audience and its values.
- [ ] Tell the project’s story using verified facts. Explain how multilingual chat, catalogue lookup and box identification serve visitors, and credit the organizations that supplied the data.
- [ ] Explain where the data comes from and what the service covers. Link to **Catalogue**, **Assistant** and **Contact**.

## 3. Catalogue and fiche médicament

*PDF pp. 1, 4. Make information easy to find and give each item a clear, accurate, useful detail page.*

- [ ] Add `/catalogue` with search by medication name or active ingredient and filters for dosage, form and presentation. Show loading, no results, spelling suggestions and errors. Reuse `GET /api/medications/search` for typed searches. It requires a query, so browsing a category without a search term would need separate catalogue support.
- [ ] Create a shareable `/catalogue/:recordId` page for each presentation. Fetch from `GET /api/medications/{record_id}` and link to the page from catalogue results and chat cards. Handle unknown IDs with a clear message and a way back to search.
- [ ] Build the page around the brand and exact presentation. Show a factual description, active ingredient, strength, form, pack size, recorded commercialization status, and dated source links. Show missing information explicitly and use the existing record ID to keep pack sizes distinct.
- [ ] Show the recorded public price in MAD and label its type, such as **Prix public enregistré (PPV)**. Include TTC or HT only where verified for the displayed price, and show **Prix non renseigné** for a missing value. Keep commercialization status and stock availability distinct on the page.
- [ ] Add verified, authorized package photos or readable label close-ups for the exact presentation where available. Use a clearly labelled missing-image state elsewhere. Product photos are a content gap. The current upload feature identifies a user’s box and supplies no catalogue photography.
- [ ] Give the page a useful action such as **Poser une question sur cette présentation**. Where useful, link to other documented presentations of the same medication with the difference clearly labelled. Show authentic product feedback only if it exists and can be published. Treat recommendations of complementary medications as a separate clinical question.

## 4. Contact

*PDF pp. 4–5. Provide real contact details and a working way for visitors to send a message.*

- [ ] Create `/contact` with an approved project email, phone number or address. Add a map and directions if there is a physical location operated by the project. Label addresses and phone numbers from the Rabat directory as third-party pharmacy details.
- [ ] Add a working contact form, with the minimum fields needed to respond, a real delivery destination or monitored inbox, and clear success and failure states. Validate on the server, limit spam, and ask visitors to keep medical or prescription details out of the message.
- [ ] Verify delivery to the chosen recipient before marking this page complete. Agree on the recipient and how contact submissions are handled before enabling the form.

## 5. FAQ

*PDF p. 5. Answer the questions that would otherwise stop someone from using the service.*

- [ ] Create `/faq` with short French questions and answers linked from the main navigation and footer. Cover supported question languages, how to search and interpret multiple results, how to take a usable box photo, the source and date of prices, the meaning of unknown stock, the Rabat directory’s coverage, and the 30-minute inactivity expiry for conversations.
- [ ] Explain the service’s role as an information tool and direct visitors to **Contact** for project feedback. Payment, delivery, warranties, and returns are among the PDF’s example FAQ topics for sellers. In this demo, a short answer about the absence of ordering explains why those policies do not apply.

## Scope to confirm for the course

The brief introduces a merchant website and uses buying, promotions and testimonials in its examples. The current demo provides sourced information. If the course expects a transactional merchant site, confirm the expected purchase workflow, the operator and the real offer before planning a cart, checkout, payments or fulfilment. Selling medications would require a separate decision about what the operator is authorized to offer. Also confirm whether the course accepts the existing local Docker demo as hosting evidence or requires a published URL.

## Implementation order and completion checks

1. Add shared navigation, routing and the homepage. Give the chat a dedicated URL and verify that its text, photo and conversation restore flows work there.
2. Connect catalogue search and detail pages to the existing core endpoints. Check direct URLs and refresh, distinct package sizes, a missing price, and an unknown record ID.
3. Publish **À propos**, **FAQ** and the footer, then connect **Contact** to the agreed destination and verify successful delivery and the error state.
4. Review the full path on desktop and mobile using a keyboard as well as a pointer. From **Accueil**, verify that a visitor can find an exact medication presentation, reach the assistant, open its sources and reach each of the five page types described in the PDF.
