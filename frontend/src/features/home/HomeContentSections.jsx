export { default as TeamSection } from '../team/TeamSection'

import {
  ArrowUpRight,
  Apple,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Download,
  FileText,
  HeartHandshake,
  Landmark,
  MapPin,
  ShoppingBag,
} from 'lucide-react'
import { formatDate, formatMoney, formatTime, pick } from '../../lib/format'
import { CLUB_FOUNDED, CLUB_NAME } from '../site/brand'
import { isHoodieReservationProduct } from '../shop/hoodieReservation'
import SectionHeading from './SectionHeading'
import { SectionError, SectionLoading } from './SectionState'

export function ShopSection({ section, products, cart, onOpenCart, status = 'ready' }) {
  // Use the persisted product ID and slug returned by the API. The old
  // hard-coded cart item had no database ID and could not be reserved.
  const featuredHoodieProduct = products.find(isHoodieReservationProduct)
  const featuredHoodie = {
    name: featuredHoodieProduct ? pick(featuredHoodieProduct, 'name', 'Name') : 'JSO 1973 Classique – Hoodie officiel',
    description: pick(featuredHoodieProduct, 'description', 'Description') || 'Sweat à capuche bleu navy, logo brodé discret et dos uni.',
    price: featuredHoodieProduct ? pick(featuredHoodieProduct, 'price', 'Price') : null,
    currency: pick(featuredHoodieProduct, 'currency', 'Currency') || 'TND',
    slug: pick(featuredHoodieProduct, 'slug', 'Slug'),
  }

  return (
    <section id="shop" aria-labelledby="shop-title" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-jso-gold p-7 sm:p-10 lg:p-12">
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border-[48px] border-jso-navy/5" aria-hidden="true" />
        <div className="relative">
          <SectionHeading
            section={section}
            title="Porte les couleurs."
            muted="Vis l’identité."
            description="Le hoodie officiel JSO 1973 Classique : un seul modèle, pensé pour les supporters."
            action={<button type="button" onClick={onOpenCart} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-jso-navy px-6 py-4 font-extrabold text-white transition hover:bg-jso-blue"><ShoppingBag size={18} aria-hidden="true" /> Panier ({cart.count})</button>}
          />
          <div className="mt-10 grid gap-8 overflow-hidden rounded-[2rem] bg-white p-5 shadow-xl shadow-jso-navy/10 md:grid-cols-2 md:p-8">
            <div className="grid min-h-72 place-items-center rounded-2xl bg-gradient-to-br from-jso-navy to-slate-950 p-5">
              <svg viewBox="0 0 300 280" role="img" aria-label="Hoodie JSO 1973 Classique bleu navy, vue avant" className="h-full max-h-80 w-full">
                <path d="M105 34 Q150 -4 195 34 L225 68 270 91 250 155 224 142 218 250 Q150 270 82 250 L76 142 50 155 30 91 75 68Z" fill="#0B1D51" stroke="#071438" strokeWidth="4"/>
                <path d="M105 34 Q150 10 195 34 L180 72 150 88 120 72Z" fill="#0B1D51" stroke="#071438" strokeWidth="3"/>
                <path d="M120 76 L115 112 M180 76 L185 112" stroke="#0B1D51" strokeWidth="5" strokeLinecap="round"/>
                <path d="M100 178 Q150 188 200 178" stroke="#FFC700" strokeWidth="4" fill="none"/>
                <text x="150" y="168" textAnchor="middle" fontSize="42" fontWeight="900" fill="#FFC700">1973</text>
                <path d="M105 195 L85 235 M195 195 L215 235" stroke="#FFC700" strokeWidth="8"/>
                <circle cx="205" cy="112" r="13" fill="#FFC700"/><circle cx="205" cy="112" r="8" fill="#0B1D51"/>
                <text x="38" y="132" fontSize="15" fontWeight="900" fill="#FFC700">1973</text>
                <text x="235" y="130" fontSize="12" fontWeight="900" fill="#FFC700" transform="rotate(-12 235 130)">Fierté</text>
                <path d="M45 245 H80 M220 245 H255" stroke="#FFC700" strokeWidth="5"/>
              </svg>
              <p className="text-center text-xs font-bold text-white/70">Aperçu illustratif · face avant</p>
            </div>
            <div className="flex flex-col justify-center p-2">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-jso-blue">Collection club · 1973</p>
              <h3 className="mt-2 text-3xl font-black text-jso-navy sm:text-4xl">{featuredHoodie.name}</h3>
              <p className="mt-3 leading-6 text-slate-600">{featuredHoodie.description}</p>
              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                {featuredHoodie.price !== null
                  ? <span className="text-4xl font-black text-jso-navy">{formatMoney(featuredHoodie.price, featuredHoodie.currency)}</span>
                  : <span className="text-sm font-bold text-slate-500">{status === 'loading' ? 'Chargement du produit…' : 'Produit à configurer dans la boutique'}</span>}
              </div>
              {featuredHoodie.slug ? (
                <a href={'/boutique/' + encodeURIComponent(featuredHoodie.slug)} className="mt-5 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-jso-navy px-6 py-4 font-extrabold text-white transition hover:bg-jso-blue">
                  Commander — pré-réserver
                </a>
              ) : (
                <p role="status" className="mt-5 rounded-xl bg-slate-100 p-4 text-sm font-semibold text-slate-600">
                  {status === 'loading'
                    ? 'Préparation du formulaire de pré-réservation…'
                    : 'La pré-réservation sera disponible dès que le produit officiel sera activé dans le catalogue.'}
                </p>
              )}
              <ul className="mt-5 space-y-2 text-sm font-semibold text-slate-600">
                <li>✓ Logo poitrine discret (max. 4 cm)</li><li>✓ Cordon et intérieur de capuche navy</li><li>✓ Dos uni, sans inscription</li><li>✓ Détails jaune or JSO 1973</li>
              </ul>
            </div>
          </div>
          {status === 'loading' ? (
            <p className="mt-10 rounded-2xl bg-white/45 p-6 font-semibold text-jso-navy/75" role="status">Chargement des produits…</p>
          ) : status === 'error' ? (
            <p className="mt-10 rounded-2xl bg-white/60 p-6 font-semibold text-jso-navy/75" role="alert">La boutique est momentanément indisponible.</p>
          ) : products.length > 0 ? (
            <div className="mt-12 grid gap-5 border-t border-jso-navy/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((rawProduct) => {
                const product = {
                  id: pick(rawProduct, 'id', 'Id'), slug: pick(rawProduct, 'slug', 'Slug'),
                  name: pick(rawProduct, 'name', 'Name') || 'Produit JSO',
                  description: pick(rawProduct, 'description', 'Description'),
                  price: pick(rawProduct, 'price', 'Price') || 0,
                  currency: pick(rawProduct, 'currency', 'Currency') || 'TND',
                  imageUrl: pick(rawProduct, 'imageUrl', 'ImageUrl'),
                  category: pick(rawProduct, 'category', 'Category'),
                  inStock: Boolean(pick(rawProduct, 'inStock', 'InStock')),
                }
                return (
                  <article key={product.id || product.name} className="flex flex-col overflow-hidden rounded-[1.7rem] bg-white shadow-xl shadow-jso-navy/10">
                    <div className="grid aspect-[4/3] place-items-center overflow-hidden bg-slate-100">
                      {product.imageUrl ? <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-cover" /> : <ShoppingBag size={42} className="text-slate-300" aria-hidden="true" />}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      {product.category && <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-jso-blue">{product.category}</p>}
                      <h3 className="mt-1 text-xl font-black text-jso-ink">{product.slug ? <a href={'/boutique/' + encodeURIComponent(product.slug)} className="hover:text-jso-blue hover:underline">{product.name}</a> : product.name}</h3>
                      {product.description && <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{product.description}</p>}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                         <span className="text-xl font-black text-jso-navy">{formatMoney(product.price, product.currency)}</span>
                         {isHoodieReservationProduct(product)
                           ? product.slug
                             ? <a href={'/boutique/' + encodeURIComponent(product.slug)} className="rounded-full bg-jso-navy px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-jso-blue">Pré-réserver</a>
                             : <span className="text-xs font-bold text-slate-400">Lien indisponible</span>
                           : product.inStock
                             ? <button type="button" onClick={() => cart.add(product)} className="rounded-full bg-jso-navy px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-jso-blue">Ajouter</button>
                             : <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-400">Épuisé</span>}
                       </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : <p className="mt-10 rounded-2xl bg-white/45 p-6 font-semibold text-jso-navy/75">Les articles officiels à vendre seront ajoutés ici dès leur disponibilité.</p>}
        </div>
      </div>
    </section>
  )
}

export function AgendaSection({ section, events, status = 'ready' }) {
  return (
    <section id="events" aria-labelledby="events-title" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading section={section} title="Les rendez-vous" muted="du club." description="Matchs, réunions et événements à ne pas manquer." />
      {status === 'loading' ? (
        <div className="mt-10"><SectionLoading message="Chargement de l’agenda…" /></div>
      ) : status === 'error' ? (
        <div className="mt-10"><SectionError message="L’agenda est momentanément indisponible." /></div>
      ) : (
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.length > 0 ? events.map((event) => {
          const id = pick(event, 'id', 'Id')
          const slug = pick(event, 'slug', 'Slug')
          const title = pick(event, 'title', 'Title')
          const startAt = pick(event, 'startAt', 'StartAt')
          const endAt = pick(event, 'endAt', 'EndAt')
          const location = pick(event, 'location', 'Location')
          const description = pick(event, 'description', 'Description')
          return (
            <article key={id || `${title}-${startAt}`} className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/35">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-jso-blue"><CalendarDays size={16} aria-hidden="true" />{formatDate(startAt, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <h3 className="mt-4 text-2xl font-black">{slug ? <a href={'/agenda/' + encodeURIComponent(slug)} className="hover:text-jso-blue hover:underline">{title}</a> : title}</h3>
              {location && <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin size={15} aria-hidden="true" />{location}</p>}
              {description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{description}</p>}
              <p className="mt-5 text-sm font-black text-jso-navy">{formatTime(startAt)}{endAt ? ` → ${formatTime(endAt)}` : ''}</p>
            </article>
          )
        }) : (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-slate-500 md:col-span-2 lg:col-span-3">Aucun événement annoncé pour le moment.</div>
        )}
      </div>
      )}
    </section>
  )
}

export function CommunitySection({ section, programs }) {
  return (
    <section id="community" aria-labelledby="community-title" className="border-y border-slate-200 bg-white/45">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading section={section} title="Ensemble pour" muted="Oudhref." description="Les initiatives sportives et citoyennes portées par le club et ses partenaires." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 md:col-span-2 lg:col-span-3">Les initiatives de la communauté apparaîtront ici dès leur publication par le club.</p>}
          {programs.map((program) => (
            <article key={pick(program, 'id', 'Id')} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/35">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-jso-navy text-jso-gold"><HeartHandshake size={24} aria-hidden="true" /></span>
              <h3 className="mt-7 text-2xl font-black">{pick(program, 'title', 'Title')}</h3>
              {pick(program, 'partnerName', 'PartnerName') && <p className="mt-1 text-sm font-bold text-jso-blue">Avec {pick(program, 'partnerName', 'PartnerName')}</p>}
              {pick(program, 'description', 'Description') && <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-500">{pick(program, 'description', 'Description')}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ArchiveSection({ section, archive }) {
  return (
    <section id="archive" aria-labelledby="archive-title" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading section={section} title="La mémoire" muted="du club." description="Archives, images et histoires qui construisent l’identité de la JSO." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {archive.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 sm:col-span-2 lg:col-span-3">Les archives du club apparaîtront ici dès leur publication.</p>}
        {archive.map((item) => {
          const mediaUrl = pick(item, 'mediaUrl', 'MediaUrl')
          return (
            <article key={pick(item, 'id', 'Id')} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-200/35">
              {mediaUrl
                ? <div className="aspect-[4/3] overflow-hidden bg-slate-100"><img src={mediaUrl} alt={pick(item, 'title', 'Title') || ''} loading="lazy" className="h-full w-full object-cover" /></div>
                : <div className="grid aspect-[4/3] place-items-center bg-jso-navy"><Landmark size={50} className="text-jso-gold" aria-hidden="true" /></div>}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em]">
                  {pick(item, 'year', 'Year') && <span className="rounded-full bg-jso-navy px-3 py-1 text-jso-gold">{pick(item, 'year', 'Year')}</span>}
                  {pick(item, 'category', 'Category') && <span className="text-slate-400">{pick(item, 'category', 'Category')}</span>}
                </div>
                <h3 className="mt-4 text-xl font-black">{pick(item, 'title', 'Title')}</h3>
                {pick(item, 'body', 'Body') && <p className="mt-2 line-clamp-4 text-sm leading-6 text-slate-500">{pick(item, 'body', 'Body')}</p>}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function MobileSection({ section }) {
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="overflow-hidden bg-jso-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-24">
        <div>
          <div className="flex items-center gap-4">
            <img src="/JSO-official-crest.png" alt="Stemma ufficiale JSO Oudhref" className="h-16 w-16 rounded-full bg-white object-contain p-1" />
            <span className="inline-flex rounded-full border border-jso-gold/40 bg-jso-gold/10 px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-jso-gold">JSO Mobile</span>
          </div>
          <div className="mt-5"><SectionHeading section={section} title="La JSO" muted="dans ta poche." description="Match Center, billets, actualités et vie du club sur votre téléphone. Les responsables peuvent aussi gérer le club directement dans l’application." light /></div>
          <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="font-extrabold">Version 1.0.3 · Build 4</p>
            <p className="mt-1 text-sm text-white/65">Dernière mise à jour : 14/10/2026</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href="https://github.com/abderrazak-naceur/Jso-Web/releases/download/android-latest/app-release.apk" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-jso-gold px-5 py-3 text-center font-extrabold text-jso-navy transition hover:-translate-y-0.5 hover:bg-white">
              <Download size={18} aria-hidden="true" /> Télécharger l’APK Android
            </a>
            <a href="https://github.com/abderrazak-naceur/Jso-Web/actions/workflows/ios-test-build.yml" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/35 px-5 py-3 text-center font-extrabold text-white transition hover:bg-white hover:text-jso-navy">
              <Apple size={18} aria-hidden="true" /> iPhone · builds de test
            </a>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">La version iPhone n’est pas encore distribuée sur l’App Store. Son installation nécessite une build signée par Apple.</p>
          <a href="/admin" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-jso-gold underline decoration-jso-gold/45 underline-offset-4 hover:text-white">Vous gérez le club ? Ouvrir l’administration <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="relative mx-auto w-full max-w-[38rem] rounded-[2.5rem] border border-white/10 bg-white/5 px-4 pb-4 pt-7 shadow-2xl shadow-black/25 sm:px-8 sm:pb-8">
          <div className="absolute inset-x-8 top-0 h-28 rounded-full bg-jso-blue/40 blur-3xl" aria-hidden="true" />
          <p className="relative mb-5 text-center text-xs font-black uppercase tracking-[0.2em] text-jso-gold">Une expérience pour les supporters</p>
          <div className="relative grid grid-cols-2 items-end gap-3 sm:gap-6">
            <img src="/jso-flutter-home-concept.png" alt="Aperçu de l’accueil de l’application JSO" loading="lazy" className="w-full rounded-[1.5rem] border border-white/15 shadow-2xl shadow-black/35" />
            <img src="/jso-flutter-match-concept.png" alt="Aperçu du Match Center sur mobile" loading="lazy" className="w-full rounded-[1.5rem] border border-white/15 shadow-2xl shadow-black/35" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function SponsorsSection({ section, sponsors }) {
  // Sponsors that provide a wide advertising banner are featured on top as
  // clickable banners; the rest keep the compact logo grid below.
  const visibleSponsors = sponsors.filter((sponsor) => ['Home', 'Footer'].includes(pick(sponsor, 'placement', 'Placement')))
  const banners = visibleSponsors.filter((sponsor) => pick(sponsor, 'bannerImageUrl', 'BannerImageUrl'))
  const reservationEmail = import.meta.env.VITE_SPONSOR_CONTACT_EMAIL?.trim()
  const adSlots = [
    { title: 'Bannière en page d’accueil', detail: 'Une visibilité grand format auprès des supporters.' },
    { title: 'Partenaire officiel', detail: 'Votre logo dans la vitrine des partenaires JSO.' },
    { title: 'Campagne jour de match', detail: 'Associez votre marque aux rendez-vous du club.' },
  ]

  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading section={section} title="Ils soutiennent" muted="le club." />

      {banners.length > 0 && (
        <div className="mt-10 space-y-4">
          {banners.map((sponsor) => {
            const id = pick(sponsor, 'id', 'Id')
            const name = pick(sponsor, 'name', 'Name') || 'Partenaire JSO'
            const bannerUrl = pick(sponsor, 'bannerImageUrl', 'BannerImageUrl')
            const websiteUrl = pick(sponsor, 'websiteUrl', 'WebsiteUrl')
            const banner = <img src={bannerUrl} alt={`Bannière ${name}`} loading="lazy" className="aspect-[3/1] w-full object-contain bg-white" />
            const bannerClass = 'block overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl'
            return websiteUrl
              ? <a key={`banner-${id || name}`} href={websiteUrl} target="_blank" rel="noopener noreferrer" aria-label={`${name} (nouvel onglet)`} className={bannerClass}>{banner}</a>
              : <div key={`banner-${id || name}`} className={bannerClass}>{banner}</div>
          })}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {visibleSponsors.map((sponsor) => {
          const id = pick(sponsor, 'id', 'Id')
          const name = pick(sponsor, 'name', 'Name') || 'Partenaire JSO'
          const logoUrl = pick(sponsor, 'logoUrl', 'LogoUrl')
          const websiteUrl = pick(sponsor, 'websiteUrl', 'WebsiteUrl')
          const content = logoUrl ? <img src={logoUrl} alt={name} loading="lazy" className="max-h-16 max-w-full object-contain" /> : <span className="text-center text-lg font-black text-jso-navy">{name}</span>
          const className = 'grid h-28 w-44 place-items-center rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg'
          return websiteUrl
            ? <a key={id || name} href={websiteUrl} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
            : <div key={id || name} className={className}>{content}</div>
        })}
      </div>

      <div className="mt-12 rounded-[2rem] border border-jso-blue/15 bg-gradient-to-br from-white to-blue-50 p-6 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-jso-blue">Visibilité & partenariat</p>
          <h3 className="mt-2 text-2xl font-black text-jso-navy sm:text-3xl">Réservez votre espace publicitaire</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Présentez votre entreprise aux supporters de la JSO. Choisissez un emplacement et envoyez au club votre demande avec vos coordonnées et la période souhaitée.</p>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {adSlots.map((slot) => <article key={slot.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
            <span className="text-[11px] font-black uppercase tracking-wider text-jso-blue">Emplacement à réserver</span>
            <h4 className="mt-2 font-extrabold text-jso-navy">{slot.title}</h4>
            <p className="mt-2 flex-1 text-sm leading-5 text-slate-600">{slot.detail}</p>
            {reservationEmail
              ? <a href={`mailto:${reservationEmail}?subject=${encodeURIComponent(`Réserver : ${slot.title} · JSO`)}&body=${encodeURIComponent(`Bonjour,\n\nJe souhaite réserver l’emplacement « ${slot.title} » sur le site de la JSO.\n\nEntreprise :\nNom et prénom :\nTéléphone :\nEmail :\nPériode souhaitée :\nMessage :\n\nJe peux transmettre mon logo et mon visuel publicitaire après confirmation des disponibilités.\n`)}`} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-jso-navy px-4 py-2 text-sm font-bold text-white hover:bg-jso-blue">Demander cet emplacement</a>
              : <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">Les demandes en ligne seront bientôt ouvertes. Contactez le club par ses canaux habituels.</p>}
          </article>)}
        </div>
      </div>
    </section>
  )
}

export function InfoSection({ section, club, documents, faq, documentsStatus = 'ready', faqStatus = 'ready' }) {
  const city = pick(club, 'city', 'City') || 'Oudhref'
  const country = pick(club, 'country', 'Country') || 'Tunisie'

  return (
    <section id="infos" aria-labelledby="infos-title" className="border-t border-slate-200 bg-white/55">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading section={section} title="Tout savoir" muted="sur la JSO." description="Accès au club, documents officiels et réponses aux questions fréquentes." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            <article className="rounded-[2rem] bg-jso-navy p-7 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-jso-gold text-jso-navy"><MapPin size={22} aria-hidden="true" /></span>
              <h3 className="mt-8 text-2xl font-black">Retrouvez le club</h3>
              <p className="mt-3 text-white/65">Stade d’Oudhref<br />{city}, {country}</p>
              <a href="/matchs" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-jso-gold">Voir le calendrier <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>

            {documentsStatus === 'error' ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3"><FileText className="text-jso-blue" size={22} aria-hidden="true" /><h3 className="text-xl font-black">Documents officiels</h3></div>
                <p className="mt-4 text-sm font-semibold text-amber-800" role="alert">Les documents sont momentanément indisponibles.</p>
              </div>
            ) : documents.length > 0 && (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3"><FileText className="text-jso-blue" size={22} aria-hidden="true" /><h3 className="text-xl font-black">Documents officiels</h3></div>
                <div className="mt-4 space-y-2">
                  {documents.map((document) => (
                    <a key={pick(document, 'id', 'Id')} href={pick(document, 'fileUrl', 'FileUrl')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm font-bold transition hover:bg-slate-100">
                      <span className="min-w-0 flex-1 truncate">{pick(document, 'title', 'Title')}</span><span className="sr-only"> (télécharger, nouvel onglet)</span><Download size={16} className="shrink-0 text-jso-blue" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><CircleHelp className="text-jso-blue" size={24} aria-hidden="true" /><h3 className="text-2xl font-black">Questions fréquentes</h3></div>
            {faqStatus === 'loading' ? (
              <p className="mt-6 rounded-2xl bg-slate-50 p-6 font-semibold text-slate-500" role="status">Chargement des questions…</p>
            ) : faqStatus === 'error' ? (
              <p className="mt-6 rounded-2xl bg-amber-50 p-6 font-semibold text-amber-900" role="alert">La foire aux questions est momentanément indisponible.</p>
            ) : faq.length > 0 ? (
              <div className="mt-5 divide-y divide-slate-200">
                {faq.map((item) => (
                  <details key={pick(item, 'id', 'Id')} className="group py-4 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-black">
                      {pick(item, 'question', 'Question')}
                      <ChevronRight size={18} className="shrink-0 text-jso-blue transition group-open:rotate-90" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 whitespace-pre-line pr-8 text-sm leading-6 text-slate-600">{pick(item, 'answer', 'Answer')}</p>
                  </details>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl bg-slate-50 p-6">
                <p className="font-black">Besoin d’une information ?</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">Les informations pratiques du club seront complétées prochainement.</p>
              </div>
            )}
          </div>
        </div>
        <p className="sr-only">{CLUB_NAME}, fondé en {CLUB_FOUNDED}.</p>
      </div>
    </section>
  )
}
