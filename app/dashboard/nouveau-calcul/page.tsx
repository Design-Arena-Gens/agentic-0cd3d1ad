import Link from 'next/link'
import DashboardShell from '../../../components/DashboardShell'

export default function NouveauCalcul() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Nouveau calcul</h1>
      <p className="text-slate-600 mt-2">Choisissez un type de calcul.</p>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/on-grid">On-grid</Link>
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/off-grid">Off-grid</Link>
        <Link className="card p-6 hover:shadow-soft" href="/dashboard/calcul/pompage">Pompage</Link>
      </div>
    </DashboardShell>
  )
}
