export function Services() {
  const services = [
    { title: 'Calcul On-grid', desc: 'Dimensionnement raccordé au réseau.' },
    { title: 'Calcul Off-grid', desc: 'Autonomie avec batteries et solaire.' },
    { title: 'Pompage solaire', desc: 'Dimensionnement pour l’eau et l’irrigation.' },
  ]
  return (
    <section id="services" className="container-lg py-16">
      <h2 className="text-2xl font-bold">Nos services</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="card p-6 hover:shadow-soft transition-shadow">
            <div className="h-10 w-10 rounded bg-primary-100 text-primary-700 inline-flex items-center justify-center font-bold">✓</div>
            <div className="mt-4 font-semibold">{s.title}</div>
            <p className="text-slate-600 text-sm mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function WhyUs() {
  const items = [
    { title: 'Économie', desc: 'Optimisez coûts et rendement.' },
    { title: 'Fiabilité', desc: 'Méthodologies transparentes et reproductibles.' },
    { title: 'Durabilité', desc: 'Solutions respectueuses de l’environnement.' },
  ]
  return (
    <section className="container-lg py-16">
      <h2 className="text-2xl font-bold">Pourquoi nous choisir</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {items.map((s) => (
          <div key={s.title} className="card p-6">
            <div className="font-semibold">{s.title}</div>
            <p className="text-slate-600 text-sm mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Testimonials() {
  const items = [
    { quote: 'Des calculs rapides et précis.', author: 'SolTech' },
    { quote: 'Un gain de temps énorme.', author: 'EnergiePlus' },
    { quote: 'Interface propre et intuitive.', author: 'AgriPump' },
  ]
  return (
    <section className="container-lg py-16">
      <h2 className="text-2xl font-bold">Témoignages & partenaires</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <div key={i} className="card p-6">
            <p className="text-slate-700">“{t.quote}”</p>
            <div className="mt-4 text-sm text-slate-600">— {t.author}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
