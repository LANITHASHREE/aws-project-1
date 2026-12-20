import { Link } from 'react-router-dom'
import { Compass, Instagram, Facebook, Twitter } from 'lucide-react'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Compass size={21}/></span>tripnest<span className="brand-dot">.</span></Link><p>Thoughtful journeys begin with the right place to stay. Find your next favourite escape with us.</p><div className="socials"><a href="#instagram" aria-label="Instagram"><Instagram/></a><a href="#facebook" aria-label="Facebook"><Facebook/></a><a href="#twitter" aria-label="Twitter"><Twitter/></a></div></div>
      <div><h4>Explore</h4><Link to="/destinations">Destinations</Link><Link to="/hotels">Hotels</Link><Link to="/about">About us</Link></div>
      <div><h4>Help</h4><Link to="/contact">Contact</Link><a href="mailto:hello@tripnest.example">Email support</a><Link to="/booking">Your booking</Link></div>
      <div><h4>Get inspired</h4><p className="footer-small">Ideas for slower mornings, new places and memorable stays.</p><Link className="footer-link" to="/destinations">Discover places ↗</Link></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 TripNest. Demo travel website.</span><span>Made for curious travellers.</span></div>
  </footer>
}
