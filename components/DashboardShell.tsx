import Link from 'next/link'

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const menu = [
    { href: '/dashboard', label: 'Accueil' },
    { href: '/dashboard/mes-projets', label: 'Mes projets' },
    { href: '/dashboard/nouveau-calcul', label: 'Nouveau calcul' },
    { href: '/dashboard/profil', label: 'Profil' },
  ]
  return (
    <div className="min-h-[calc(100vh-4rem)] grid grid-cols-12">
      <aside className="col-span-12 md:col-span-3 lg:col-span-2 border-r border-slate-200 bg-white">
        <div className="p-4 font-semibold">Tableau de bord</div>
        <nav className="px-2 space-y-1">
          {menu.map((m) => (
            <Link key={m.href} href={m.href} className="block px-3 py-2 rounded-md hover:bg-slate-50">
              {m.label}
            </Link>
          ))}
          <form action="/api/auth/logout" method="post">
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50">Déconnexion</button>
          </form>
        </nav>
      </aside>
      <section className="col-span-12 md:col-span-9 lg:col-span-10 p-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">{children}</div>
      </section>
    </div>
  )
}
