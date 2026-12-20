import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle2, CalendarDays, Users } from 'lucide-react'
import { hotels } from '../data'
export default function Booking() {
  const [params] = useSearchParams()
  const selected = hotels.find(h=>h.id===Number(params.get('hotel'))) || hotels[0]
  const [form,setForm] = useState({name:'',email:'',phone:'',checkin:'',checkout:'',guests:'2'})
  const [done,setDone] = useState(false)
  const [error,setError] = useState('')
  const update = e=>setForm({...form,[e.target.name]:e.target.value})
  const submit = e=>{
    e.preventDefault(); setError('')
    if (form.checkout <= form.checkin) { setError('Check-out date must be after check-in date.'); return }
    const booking = { ...form, hotelId:selected.id, hotelName:selected.name, reference:'TN'+Date.now().toString().slice(-7), createdAt:new Date().toISOString() }
    const all = JSON.parse(localStorage.getItem('tripnest-bookings') || '[]')
    localStorage.setItem('tripnest-bookings',JSON.stringify([booking,...all])); setDone(true)
  }
  if(done) return <main className="page-shell"><section className="success-card container"><CheckCircle2 size={58}/><div className="eyebrow">BOOKING REQUEST SAVED</div><h1>You're one step closer<br/>to <em>getting away.</em></h1><p>Your demo booking for <b>{selected.name}</b> has been saved in this browser.</p><p className="reference">Reference: TN{Date.now().toString().slice(-7)}</p><Link to="/" className="btn btn-dark">Back to home</Link></section></main>
  return <main className="page-shell"><section className="page-hero container"><div className="eyebrow">LET'S MAKE IT HAPPEN</div><h1>Plan your <em>stay.</em></h1><p>Just a few details and your next getaway starts to feel real.</p></section><section className="container booking-layout section"><form className="booking-form" onSubmit={submit}><h2>Your details</h2><div className="form-grid"><label>Full name<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Phone number<input required type="tel" name="phone" value={form.phone} onChange={update} placeholder="Your phone number"/></label><label>Guests<select name="guests" value={form.guests} onChange={update}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5+ guests</option></select></label><label><span><CalendarDays size={15}/> Check-in</span><input required type="date" min={new Date().toISOString().split('T')[0]} name="checkin" value={form.checkin} onChange={update}/></label><label><span><CalendarDays size={15}/> Check-out</span><input required type="date" min={form.checkin || new Date().toISOString().split('T')[0]} name="checkout" value={form.checkout} onChange={update}/></label></div>{error&&<p className="form-error">{error}</p>}<p className="form-disclaimer">This is a frontend demo. No real reservation or payment will be made.</p><button className="btn btn-accent btn-full">Confirm demo booking <span>↗</span></button></form><aside className="booking-summary"><img src={selected.image} alt={selected.name}/><div><span className="eyebrow">YOUR SELECTED STAY</span><h3>{selected.name}</h3><p>{selected.location}</p><div className="summary-price">₹{selected.price.toLocaleString('en-IN')} <small>/ night</small></div><p className="muted"><Users size={14}/> Flexible guest options</p></div></aside></section></main>
}
