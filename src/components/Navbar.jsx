import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Compass } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="navbar">
    <div className="container nav-inner">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Compass size={21}/></span>tripnest<span className="brand-dot">.</span></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/destinations" onClick={close}>Destinations</NavLink>
        <NavLink to="/hotels" onClick={close}>Hotels</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
      </nav>
      <Link className="btn btn-dark nav-cta" to="/hotels">Find a stay <span>↗</span></Link>
    </div>
  </header>
}
