const SOVRIXA_URL = import.meta.env.VITE_SOVRIXA_URL

export default function Products() {
  return (
    <section id="products" className="section products-section">
      <div className="container products-grid">
        <div>
          <p className="eyebrow">Independent thinking</p>
          <h2>Products from our studio.</h2>
          <p className="lead">
            Sovrixa AI is an independently branded product owned by Tervolio Technologies.
            It has its own identity and grows on its own merits.
          </p>
        </div>
        <article className="product-card">
          <div className="product-mark" aria-hidden="true">S</div>
          <div>
            <p className="eyebrow">A Tervolio Technologies product</p>
            <h3>Sovrixa AI</h3>
            <p>{SOVRIXA_URL ? 'Explore Sovrixa AI.' : 'More about Sovrixa AI will be shared here when its website is available.'}</p>
            {SOVRIXA_URL
              ? <a href={SOVRIXA_URL} target="_blank" rel="noopener noreferrer">Visit Sovrixa AI <span aria-hidden="true">↗</span></a>
              : <span className="product-status">Website coming soon</span>}
          </div>
        </article>
      </div>
    </section>
  )
}
