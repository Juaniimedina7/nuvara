export const products = [
  { name: 'Gel de limpieza suave', cat: 'Limpieza', size: '150 ml', price: 18500, img: 'gel' },
  { name: 'Crema hidratante diaria', cat: 'Hidratación', size: '50 ml', price: 24000, img: 'crema' },
  { name: 'Protector facial FPS 50', cat: 'Protección solar', size: '50 ml', price: 29500, img: 'protector' },
  { name: 'Sérum de niacinamida', cat: 'Tratamientos', size: '30 ml', price: 27000, img: 'serum' },
  { name: 'Bálsamo desmaquillante', cat: 'Limpieza', size: '80 g', price: 22000, img: 'balsamo' },
  { name: 'Bálsamo labial nutritivo', cat: 'Hidratación', size: '10 g', price: 12500, img: 'labial' },
]

export const price = (n) => `$ ${n.toLocaleString('es-AR')}`

export function ProductCard({ p, children }) {
  return (
    <article className="card">
      <img src={`/img/${p.img}.jpg`} alt={p.name} loading="lazy" />
      <div className="card-body">
        <p className="card-cat">{p.cat.toUpperCase()}</p>
        <h3 className="card-name">{p.name}</h3>
        {children}
      </div>
    </article>
  )
}
