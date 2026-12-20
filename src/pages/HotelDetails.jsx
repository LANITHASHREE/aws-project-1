import { Link, useParams } from 'react-router-dom'
import { MapPin, Star, Wifi, Coffee, Waves, Car, ArrowLeft, Check } from 'lucide-react'
import { hotels } from '../data'
const icons = { 'Wi-Fi': Wifi, Breakfast: Coffee, Pool: Waves, Parking: Car, 'Sea view': Waves, Spa: Waves, 'Mountain view': Waves, Restaurant: Coffee, Gym: Waves }
export default function HotelDetails() {
  const { id } = useParams()
  const hotel = hotels.find(h => h.id === Number(id))
  if (!hotel) return <main className="page-shell container section"><h2>Hotel not found</h2><Link to="/hotels" className="text-link">Back to hotels</Link></main>
  return <main className="page-shell"><div className="container detail-page"><Link to="/hotels" className="back-link"><ArrowLeft size={16}/> All hotels</Link><div className="detail-heading"><div><div className="eyebrow">{hotel.category.toUpperCase()} · FEATURED STAY</div><h1>{hotel.name}</h1><p><MapPin size={16}/> {hotel.location} <span className="rating"><Star size={14} fill="currentColor"/> {hotel.rating}</span> <span className="muted">({hotel.reviews} reviews)</span></p></div><div className="detail-price"><strong>₹{hotel.price.toLocaleString('en-IN')}</strong><span>per night</span></div></div><img className="detail-image" src={hotel.image} alt={hotel.name}/><div className="detail-columns"><div><h2>A stay to look forward to</h2><p className="detail-description">{hotel.description}</p><h3>What this place offers</h3><div className="facility-grid">{hotel.amenities.map(a=>{const Icon=icons[a] || Check;return <div key={a}><Icon size={19}/>{a}</div>})}</div></div><aside className="booking-box"><span className="eyebrow">YOUR GETAWAY</span><h2>₹{hotel.price.toLocaleString('en-IN')} <small>/ night</small></h2><p>Ready to make this your next stay?</p><Link to={`/booking?hotel=${hotel.id}`} className="btn btn-accent btn-full">Book this stay <span>↗</span></Link><small className="booking-note">Demo booking · No payment required</small></aside></div></div></main>
}
