"use client"
import { useState } from 'react'

export default function OffGridForm() {
  const [consoQuotidienne, setConsoQuotidienne] = useState('5000') // Wh/jour
  const [autonomieJours, setAutonomieJours] = useState('2')
  const [tension, setTension] = useState('24') // V
  const [profDecharge, setProfDecharge] = useState('0.5')

  const capaciteBatterieWh = Number(consoQuotidienne) * Number(autonomieJours) / Number(profDecharge)
  const capaciteAh = capaciteBatterieWh / Number(tension)

  return (
    <div className="card p-6 space-y-4">
      <h2 className="font-semibold">Calcul Off-grid</h2>
      <div className="grid sm:grid-cols-4 gap-4">
        <div>
          <label className="text-sm font-medium">Conso (Wh/j)</label>
          <input value={consoQuotidienne} onChange={e=>setConsoQuotidienne(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Autonomie (jours)</label>
          <input value={autonomieJours} onChange={e=>setAutonomieJours(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Tension (V)</label>
          <input value={tension} onChange={e=>setTension(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
        <div>
          <label className="text-sm font-medium">Profondeur décharge</label>
          <input value={profDecharge} onChange={e=>setProfDecharge(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2"/>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="text-sm text-slate-500">Capacité batterie</div>
          <div className="text-xl font-semibold">{(capaciteBatterieWh/1000).toFixed(2)} kWh</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">Capacité nominale</div>
          <div className="text-xl font-semibold">{capaciteAh.toFixed(0)} Ah</div>
        </div>
      </div>
    </div>
  )
}
