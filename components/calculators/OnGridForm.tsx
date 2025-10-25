"use client"
import { useState } from 'react'

export default function OnGridForm() {
  const [puissance, setPuissance] = useState('5') // kWc
  const [productivite, setProductivite] = useState('1400') // kWh/kWc/an
  const [rendement, setRendement] = useState('0.9')

  const energieAnnuelle = Number(puissance) * Number(productivite) * Number(rendement)
  const co2Evite = energieAnnuelle * 0.000053 // tCO2/kWh approx.

  return (
    <div className="card p-6 space-y-4">
      <h2 className="font-semibold">Calcul On-grid</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium">Puissance (kWc)</label>
          <input value={puissance} onChange={e=>setPuissance(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Productivité (kWh/kWc/an)</label>
          <input value={productivite} onChange={e=>setProductivite(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Rendement global</label>
          <input value={rendement} onChange={e=>setRendement(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="text-sm text-slate-500">Énergie annuelle</div>
          <div className="text-xl font-semibold">{energieAnnuelle.toFixed(0)} kWh/an</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">CO₂ évité</div>
          <div className="text-xl font-semibold">{co2Evite.toFixed(2)} t/an</div>
        </div>
      </div>
    </div>
  )
}
