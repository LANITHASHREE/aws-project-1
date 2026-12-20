import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { destinations } from '../data'
export default function Destinations() {
  return <main className="page-shell"><section className="page-hero container"><div className="eyebrow">GO SOMEWHERE NEW</div><h1>Places to <em>fall for.</em></h1><p>From slow island days to lively city streets, find a destination that feels like you.</p></section><section className="container section destination-list-grid">{destinations.map(d=><article className="destination-large" key={d.id}><div className="destination-large-img"><img src={d.image} alt={d.name}/><span className="image-tag">{d.tag}</span></div><div className="destination-large-info"><div><h2>{d.name}</h2><p><MapPin size={15}/> {d.country}</p><small>Suggested trip from ₹{d.price.toLocaleString('en-IN')}</small></div><Link to="/hotels" className="round-link"><ArrowUpRight/></Link></div></article>)}</section></main>
}
