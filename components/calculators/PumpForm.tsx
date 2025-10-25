"use client"
import { useState } from 'react'

export default function PumpForm() {
  const [debit, setDebit] = useState('5') // m3/h
  const [hmt, setHmt] = useState('30') // m
  const [rendement, setRendement] = useState('0.5')

  const puissanceHydraulique = (Number(debit) / 3600) * 1000 * 9.81 * Number(hmt) // W
  const puissancePanneaux = puissanceHydraulique / Number(rendement) // W

  return (
    <div className="card p-6 space-y-4">
      <h2 className="font-semibold">Calcul pompage solaire</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium">Débit (m³/h)</label>
          <input value={debit} onChange={e=>setDebit(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">HMT (m)</label>
          <input value={hmt} onChange={e=>setHmt(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Rendement global</label>
          <input value={rendement} onChange={e=>setRendement(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="text-sm text-slate-500">P. hydraulique</div>
          <div className="text-xl font-semibold">{(puissanceHydraulique/1000).toFixed(2)} kW</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">P. panneaux nécessaire</div>
          <div className="text-xl font-semibold">{(puissancePanneaux/1000).toFixed(2)} kWc</div>
        </div>
      </div>
    </div>
  )
}
