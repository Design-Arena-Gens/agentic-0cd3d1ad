import DashboardShell from '../../../components/DashboardShell'

export default function Profil() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Profil</h1>
      <div className="mt-4 card p-4">
        <div className="text-sm text-slate-600">Email: utilisateur@example.com</div>
      </div>
    </DashboardShell>
  )
}
