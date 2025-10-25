import Link from 'next/link'
import DashboardShell from '../../components/DashboardShell'

export default function DashboardHome() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Bienvenue 👋</h1>
      <p className="text-slate-600 mt-2">Commencez un nouveau calcul ou consultez vos projets.</p>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/on-grid">On-grid</Link>
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/off-grid">Off-grid</Link>
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/pompage">Pompage</Link>
      </div>
    </DashboardShell>
  )
}
