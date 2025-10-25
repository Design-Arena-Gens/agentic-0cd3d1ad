import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50" />
      <svg className="absolute -top-24 -right-24 w-[40rem] h-[40rem] opacity-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="#10b981" d="M42.4,-67.3C49.6,-58.6,46.8,-38.3,51.4,-22.3C56,-6.2,68,5.7,69.5,19.1C70.9,32.4,61.9,47.2,49.2,56.9C36.5,66.6,20.1,71.3,5.2,65.1C-9.6,58.9,-19.2,41.8,-29.4,30.1C-39.6,18.3,-50.5,12,-59.1,0.4C-67.8,-11.2,-74.3,-28.1,-68.2,-37.9C-62.1,-47.8,-43.2,-50.7,-28.1,-56.8C-12.9,-62.8,-1.4,-72.9,11.5,-77.2C24.4,-81.5,48.8,-80.1,42.4,-67.3Z" transform="translate(100 100)" />
      </svg>
      <div className="container-lg relative py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div className="animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Optimisez vos projets solaires facilement.
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Outils de calcul on-grid, off-grid et pompage pour des décisions fiables et durables.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/(public)/connexion" className="btn-primary">Créer une note de calcul</Link>
            <Link href="#services" className="inline-flex items-center font-semibold text-primary-700 hover:text-primary-800">Découvrir nos services →</Link>
          </div>
        </div>
        <div className="animate-fadeIn md:delay-100">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary-200/40 blur-2xl rounded-full" />
            <img src="/solar-hero.jpg" alt="Panneaux solaires" className="relative rounded-2xl shadow-lg w-full object-cover aspect-[4/3]" />
          </div>
        </div>
      </div>
    </section>
  )
}
