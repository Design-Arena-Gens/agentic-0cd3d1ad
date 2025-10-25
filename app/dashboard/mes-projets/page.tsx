import DashboardShell from '../../../components/DashboardShell'

export default function MesProjets() {
  const projets = [] as { id: string, name: string, type: string, date: string }[]
  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Mes projets</h1>
      {projets.length === 0 ? (
        <p className="text-slate-600 mt-2">Aucun projet pour le moment.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {projets.map(p => (
            <div key={p.id} className="card p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-xs text-slate-500">{p.type} • {p.date}</div>
              </div>
              <button className="text-primary-700 hover:underline">Ouvrir</button>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
