import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { hotels } from '../data'
import HotelCard from '../components/HotelCard'
export default function Hotels() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('search') || '')
  const [category, setCategory] = useState('All stays')
  const [sort, setSort] = useState('Recommended')
  const filtered = useMemo(() => {
    let result = hotels.filter(h => `${h.name} ${h.location}`.toLowerCase().includes(query.toLowerCase()))
    if (category !== 'All stays') result = result.filter(h => h.category === category)
    if (sort === 'Price: low to high') result = [...result].sort((a,b)=>a.price-b.price)
    if (sort === 'Price: high to low') result = [...result].sort((a,b)=>b.price-a.price)
    if (sort === 'Top rated') result = [...result].sort((a,b)=>b.rating-a.rating)
    return result
  }, [query, category, sort])
  return <main className="page-shell"><section className="page-hero container"><div className="eyebrow">YOUR HOME AWAY FROM HOME</div><h1>Find a stay worth <em>remembering.</em></h1><p>Comfort, character and a great location. Your next favourite stay is right here.</p></section><section className="container section">
    <div className="filter-bar"><label className="filter-search"><Search/><input placeholder="Search hotel or location..." value={query} onChange={e=>setQuery(e.target.value)}/></label><label className="filter-select"><SlidersHorizontal/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All stays</option><option>Resort</option><option>Luxury</option><option>Nature</option><option>City</option><option>Heritage</option></select></label><select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}><option>Recommended</option><option>Price: low to high</option><option>Price: high to low</option><option>Top rated</option></select></div>
    <div className="results-count">{filtered.length} stays to explore</div>{filtered.length ? <div className="hotel-grid">{filtered.map(h=><HotelCard hotel={h} key={h.id}/>)}</div> : <div className="empty-state"><h3>No stays found</h3><p>Try a different destination or category.</p><button className="btn btn-dark" onClick={()=>{setQuery('');setCategory('All stays')}}>Clear filters</button></div>}
  </section></main>
}
