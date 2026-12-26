import { useState } from 'react'
import { API_BASE_URL } from '../../lib/apiConfig'

const sizes = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']

export default function HoodieReservationForm({ product }) {
  const [form, setForm] = useState({ customerName: '', customerPhone: '', size: 'T4', quantity: 1, city: '', fulfillmentPreference: 'ClubPickup' })
  const [state, setState] = useState({ busy: false, error: '', result: null })
  async function submit(e) {
    e.preventDefault()
    if (state.busy) return
    setState({ busy: true, error: '', result: null })
    try {
      const response = await fetch(API_BASE_URL + '/shop/hoodie-reservations', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ productId: product.id, ...form, quantity: Number(form.quantity) })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Réservation impossible. Réessayez.')
      setState({ busy: false, error: '', result: data })
    } catch (error) { setState({ busy: false, error: error.message, result: null }) }
  }
  if (state.result) return <div role="status" className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
    <h3 className="text-lg font-black">Pré-réservation confirmée !</h3>
    <p className="mt-2">Code de réservation : <strong>{state.result.confirmationCode}</strong></p>
    <p className="mt-2 text-sm">{state.result.message}</p>
  </div>
  return <form onSubmit={submit} className="mt-7 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
    <h2 className="text-xl font-black text-jso-navy">Pré-réserver — JSO 1973 Premium</h2>
    <p className="text-sm text-slate-600">Sans compte et sans paiement en ligne. Paiement au retrait ou à la livraison, après confirmation du club.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-bold">Nom complet<input required maxLength={100} value={form.customerName} onChange={e => setForm({...form, customerName:e.target.value})} className="mt-1 w-full rounded-xl border p-3"/></label>
      <label className="text-sm font-bold">Téléphone<input required type="tel" maxLength={32} value={form.customerPhone} onChange={e => setForm({...form, customerPhone:e.target.value})} className="mt-1 w-full rounded-xl border p-3"/></label>
      <label className="text-sm font-bold">Taille<select value={form.size} onChange={e => setForm({...form,size:e.target.value})} className="mt-1 w-full rounded-xl border p-3">{sizes.map(s=><option key={s}>{s}</option>)}</select></label>
      <label className="text-sm font-bold">Quantité<input type="number" min="1" max="20" required value={form.quantity} onChange={e => setForm({...form,quantity:e.target.value})} className="mt-1 w-full rounded-xl border p-3"/></label>
      <label className="text-sm font-bold">Ville (facultatif)<input maxLength={80} value={form.city} onChange={e => setForm({...form,city:e.target.value})} className="mt-1 w-full rounded-xl border p-3"/></label>
      <label className="text-sm font-bold">Mode de réception<select value={form.fulfillmentPreference} onChange={e => setForm({...form,fulfillmentPreference:e.target.value})} className="mt-1 w-full rounded-xl border p-3"><option value="ClubPickup">Retrait au club</option><option value="Delivery">Livraison</option></select></label>
    </div>
    {state.error && <p role="alert" className="text-sm font-bold text-red-600">{state.error}</p>}
    <button disabled={state.busy} className="rounded-full bg-jso-navy px-6 py-3 font-bold text-white disabled:opacity-50">{state.busy ? 'Enregistrement…' : 'Réserver maintenant'}</button>
  </form>
}