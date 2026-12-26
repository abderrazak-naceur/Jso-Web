import { useState } from 'react'
import { API_BASE_URL } from '../../lib/apiConfig'

const sizes = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']

export default function HoodieReservationForm({ product }) {
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    size: 'T4',
    quantity: 1,
    city: '',
    fulfillmentPreference: 'ClubPickup',
  })
  const [state, setState] = useState({ busy: false, error: '', result: null })

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (state.busy) return

    const productId = product?.id ?? product?.Id
    if (!productId) {
      setState({ busy: false, error: 'Le produit est introuvable. Veuillez réessayer plus tard.', result: null })
      return
    }

    setState({ busy: true, error: '', result: null })
    try {
      const response = await fetch(API_BASE_URL + '/shop/hoodie-reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // Public endpoint: deliberately no account token and no login redirect.
        body: JSON.stringify({
          productId,
          ...form,
          quantity: Number(form.quantity),
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        const message = response.status === 401
          ? 'La réservation doit être accessible sans compte. Réessayez ou contactez le club.'
          : response.status === 429
            ? 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.'
            : data.message || data.title || 'Réservation impossible. Réessayez.'
        throw new Error(message)
      }
      setState({ busy: false, error: '', result: data })
    } catch (error) {
      setState({ busy: false, error: error.message || 'Connexion impossible. Vérifiez votre réseau.', result: null })
    }
  }

  if (state.result) {
    return (
      <section role="status" aria-live="polite" className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
        <h2 className="text-xl font-black">Pré-réservation confirmée !</h2>
        <p className="mt-2">Votre demande pour {product.name || product.Name || 'le hoodie JSO 1973 Classique'} a bien été enregistrée.</p>
        <p className="mt-2">Taille : <strong>{form.size}</strong> · Quantité : <strong>{form.quantity}</strong></p>
        <p className="mt-2">Code de réservation : <strong className="select-all">{state.result.confirmationCode || state.result.ConfirmationCode}</strong></p>
        <p className="mt-2 text-sm">{state.result.message || 'Le club vous contactera pour confirmer votre réservation.'}</p>
      </section>
    )
  }

  return (
    <form onSubmit={submit} className="mt-7 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div>
        <p className="text-xs font-black uppercase tracking-widest text-jso-blue">Commande sans compte</p>
        <h2 className="mt-1 text-xl font-black text-jso-navy">Pré-réserver — JSO 1973 Classique</h2>
        <p className="mt-2 text-sm text-slate-600">
          Remplissez vos coordonnées et choisissez la taille. Aucun compte ni paiement en ligne n’est nécessaire.
          Le club vous contactera pour confirmer la disponibilité et les modalités de retrait ou de livraison.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold text-slate-700">
          Nom complet *
          <input required autoComplete="name" maxLength={100} value={form.customerName}
            onChange={(event) => update('customerName', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Téléphone *
          <input required type="tel" autoComplete="tel" inputMode="tel" maxLength={32}
            pattern="[0-9+() .-]{7,32}" value={form.customerPhone}
            onChange={(event) => update('customerPhone', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Taille *
          <select required value={form.size} onChange={(event) => update('size', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3">
            {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-slate-700">
          Quantité *
          <input required type="number" min="1" max="20" step="1" value={form.quantity}
            onChange={(event) => update('quantity', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Ville (facultatif)
          <input autoComplete="address-level2" maxLength={80} value={form.city}
            onChange={(event) => update('city', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Mode de réception *
          <select required value={form.fulfillmentPreference}
            onChange={(event) => update('fulfillmentPreference', event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3">
            <option value="ClubPickup">Retrait au club</option>
            <option value="Delivery">Livraison</option>
          </select>
        </label>
      </div>

      {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-bold text-red-700">{state.error}</p>}
      <button type="submit" disabled={state.busy}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-jso-navy px-7 py-3 font-extrabold text-white transition hover:bg-jso-blue disabled:cursor-not-allowed disabled:opacity-50">
        {state.busy ? 'Enregistrement…' : 'Confirmer ma pré-réservation'}
      </button>
      <p className="text-xs text-slate-500">* Champs obligatoires. Votre demande sera enregistrée et transmise au club. Aucun paiement ne sera prélevé en ligne.</p>
    </form>
  )
}
