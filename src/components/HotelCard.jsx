import { Link } from 'react-router-dom'
import { MapPin, Star, Heart, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
export default function HotelCard({ hotel }) {
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('tripnest-favourites') || '[]').includes(hotel.id))
  const toggle = () => {
    const current = JSON.parse(localStorage.getItem('tripnest-favourites') || '[]')
    const next = saved ? current.filter(id => id !== hotel.id) : [...current, hotel.id]
    localStorage.setItem('tripnest-favourites', JSON.stringify(next)); setSaved(!saved)
  }
  return <article className="hotel-card">
    <div className="hotel-image-wrap"><img src={hotel.image} alt={hotel.name}/><button className={saved ? 'save-btn saved' : 'save-btn'} onClick={toggle} aria-label="Save hotel"><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button><span className="image-tag">{hotel.category}</span></div>
    <div className="hotel-info"><div className="hotel-title-row"><h3>{hotel.name}</h3><span className="rating"><Star size={14} fill="currentColor"/> {hotel.rating}</span></div><p className="muted location"><MapPin size={14}/> {hotel.location}</p><div className="amenities">{hotel.amenities.slice(0, 3).map(a => <span key={a}>{a}</span>)}</div><div className="hotel-card-bottom"><div><strong>₹{hotel.price.toLocaleString('en-IN')}</strong><small> / night</small></div><Link className="round-link" to={`/hotels/${hotel.id}`} aria-label={`View ${hotel.name}`}><ArrowUpRight size={19}/></Link></div></div>
  </article>
}
