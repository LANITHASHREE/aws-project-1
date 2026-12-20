import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, MapPin, CalendarDays, Users, ArrowRight, ArrowUpRight, Sparkles, ShieldCheck, Headphones } from 'lucide-react'
import { destinations, hotels } from '../data'
import HotelCard from '../components/HotelCard'

export default function Home() {
  const [place, setPlace] = useState('')
  const [checkin, setCheckin] = useState('')
  const [guests, setGuests] = useState('2 guests')
  const navigate = useNavigate()
  const search = e => { e.preventDefault(); navigate(`/hotels?search=${encodeURIComponent(place)}`) }
  return <>
    <section className="hero">
      <div className="hero-bg"></div><div className="container hero-content">
        <div className="eyebrow light"><span></span> YOUR NEXT CHAPTER STARTS HERE</div>
        <h1>Find your place<br/>in the <em>world.</em></h1>
        <p className="hero-copy">From hidden hideaways to iconic destinations, discover stays that make every journey feel special.</p>
        <form className="search-panel" onSubmit={search}>
          <label><MapPin/><span><small>WHERE TO?</small><input value={place} onChange={e=>setPlace(e.target.value)} placeholder="Destination or hotel"/></span></label>
          <label><CalendarDays/><span><small>CHECK-IN</small><input type="date" value={checkin} onChange={e=>setCheckin(e.target.value)}/></span></label>
          <label><Users/><span><small>WHO'S GOING?</small><select value={guests} onChange={e=>setGuests(e.target.value)}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></span></label>
          <button className="btn btn-accent search-submit"><Search size={18}/> Search stays</button>
        </form>
        <div className="hero-note"><span>✦</span> Handpicked places. Unforgettable moments.</div>
      </div>
      <div className="hero-side-note">TRAVEL WELL · STAY CURIOUS</div>
    </section>

    <section className="trust-strip"><div className="container trust-grid"><div><Sparkles/><span><b>Handpicked stays</b><small>Places worth the journey</small></span></div><div><ShieldCheck/><span><b>Simple planning</b><small>Everything in one place</small></span></div><div><Headphones/><span><b>Here to help</b><small>Support when you need it</small></span></div></div></section>

    <section className="section container">
      <div className="section-heading"><div><div className="eyebrow">A WORLD OF POSSIBILITIES</div><h2>Where will you <em>wander?</em></h2><p className="section-intro">A little inspiration for your next great escape.</p></div><Link className="text-link" to="/destinations">All destinations <ArrowUpRight size={17}/></Link></div>
      <div className="destination-grid">{destinations.slice(0,4).map((d,i)=><Link to={`/destinations`} className={`destination-card destination-${i+1}`} key={d.id}><img src={d.image} alt={d.name}/><div className="destination-overlay"><span>{d.tag}</span><h3>{d.name}</h3><p>{d.country}</p></div><span className="destination-arrow"><ArrowUpRight size={20}/></span></Link>)}</div>
    </section>

    <section className="section section-soft"><div className="container"><div className="section-heading"><div><div className="eyebrow">STAYS THAT STAY WITH YOU</div><h2>Our favourite <em>stays.</em></h2><p className="section-intro">Thoughtfully picked places for every kind of traveller.</p></div><Link className="text-link" to="/hotels">Explore all hotels <ArrowUpRight size={17}/></Link></div><div className="hotel-grid">{hotels.slice(0,3).map(h=><HotelCard hotel={h} key={h.id}/>)}</div></div></section>

    <section className="container quote-banner"><div className="quote-image"></div><div className="quote-content"><div className="eyebrow light">A DIFFERENT WAY TO GET AWAY</div><h2>Make room for<br/><em>the unexpected.</em></h2><p>Take the scenic route. Stay an extra night. Find the little café you’ll remember for years.</p><Link className="btn btn-accent" to="/destinations">Find your escape <ArrowRight size={17}/></Link></div></section>
  </>
}
