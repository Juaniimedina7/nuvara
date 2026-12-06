import { useState } from 'react'
import { products, price, ProductCard } from './shop.jsx'

const cats = ['Todos', 'Limpieza', 'Hidratación', 'Protección solar', 'Tratamientos']
const sorts = {
  'Relevancia': () => 0,
  'Menor precio': (a, b) => a.price - b.price,
  'Mayor precio': (a, b) => b.price - a.price,
}

export default function Productos() {
  const [cat, setCat] = useState('Todos')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('Relevancia')
  const [bag, setBag] = useState(0)

  const q = query.trim().toLowerCase()
  const list = products
    .filter((p) => (cat === 'Todos' || p.cat === cat) && (p.name + ' ' + p.cat).toLowerCase().includes(q))
    .sort(sorts[sort])

  return (
    <>
      <section className="shop-hero wrap">
        <div>
          <p className="eyebrow eyebrow-dark">TIENDA NÜVARA</p>
          <h1 className="display display-sm">Cuidado para<br />todos los días.</h1>
          <p className="muted2 lead-narrow">Explorá productos para limpiar, hidratar y proteger tu piel.</p>
        </div>
        <img className="shop-hero-img" src="/img/packaging.jpg" alt="Packaging NÜVARA" width="582" height="358" />
      </section>

      <section className="catalog wrap">
        <div className="section-head center reveal">
          <div>
            <h2 className="h2">Explorá el catálogo</h2>
            <p className="muted2 small-text">Catálogo de muestra · Imágenes y precios ilustrativos en ARS.</p>
          </div>
          <span key={bag} className={bag ? 'bag bump' : 'bag'}><img src="/img/bolsa.svg" alt="" width="20" height="20" />Mi bolsa ({bag})</span>
        </div>

        <label className="search reveal">
          <img src="/img/lupa.svg" alt="" width="20" height="20" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscá por nombre o tipo de producto" aria-label="Buscar productos" />
        </label>
        <div className="chips reveal">
          {cats.map((c) => (
            <button key={c} className={c === cat ? 'chip active' : 'chip'} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="section-head center reveal">
          <p className="count">{list.length} {list.length === 1 ? 'producto' : 'productos'}</p>
          <label className="sort">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
              {Object.keys(sorts).map((s) => <option key={s} value={s}>Ordenar: {s}</option>)}
            </select>
            <img src="/img/chevron.svg" alt="" width="20" height="20" />
          </label>
        </div>

        <div className="grid3 shop-grid stagger">
          {list.map((p) => (
            <ProductCard key={p.name + cat + q + sort} p={p}>
              <p className="card-size">{p.size}</p>
              <div className="card-buy">
                <span className="card-price lg">{price(p.price)}</span>
                <button className="chip buy" onClick={() => setBag(bag + 1)}>Agregar a la bolsa</button>
              </div>
            </ProductCard>
          ))}
          {!list.length && <p className="muted">No encontramos productos con ese criterio.</p>}
        </div>
      </section>

      <section className="doctor wrap">
        <img src="/img/florencia.jpg" alt="Florencia Beunza" width="356" height="420" loading="lazy" />
        <div>
          <p className="eyebrow eyebrow-dark">DERMATOLOGÍA &amp; ESTÉTICA</p>
          <h2 className="h2 h2-doctor">¿No sabés por dónde empezar?</h2>
          <p className="muted2 lead-narrow">Una consulta dermatológica puede ayudarte a elegir una rutina según lo que tu piel necesita.</p>
          <p className="signature gold">Dra. Florencia Beunza&nbsp;&nbsp;·&nbsp;&nbsp;Dermatología</p>
        </div>
      </section>
    </>
  )
}
