"use client"
import { useState } from 'react'
import Link from 'next/link'

export default function AuthCard() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (mode === 'signup' && password !== confirm) {
        setError('Les mots de passe ne correspondent pas.')
        return
      }
      const res = await fetch(`/api/auth/${mode === 'signin' ? 'login' : 'signup'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (!res.ok) throw new Error('Échec de l’authentification')
      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] grid place-items-center bg-gradient-to-br from-emerald-50 to-teal-50 py-10">
      <div className="w-full max-w-md card p-8 shadow-soft animate-fadeIn">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-10 w-10 rounded bg-primary-600 text-white inline-flex items-center justify-center font-bold">GE</div>
          <div className="font-semibold">Green Energy</div>
        </div>
        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode('signin')} className={`flex-1 py-2 rounded-md border ${mode==='signin'?'bg-primary-600 text-white border-primary-600':'hover:bg-slate-50'}`}>Se connecter</button>
          <button onClick={() => setMode('signup')} className={`flex-1 py-2 rounded-md border ${mode==='signup'?'bg-primary-600 text-white border-primary-600':'hover:bg-slate-50'}`}>Créer un compte</button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"/>
          </div>
          <div>
            <label className="text-sm font-medium">Mot de passe</label>
            <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"/>
          </div>
          {mode==='signup' && (
            <div className="transition-all animate-fadeIn">
              <label className="text-sm font-medium">Confirmer le mot de passe</label>
              <input type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"/>
            </div>
          )}
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">{loading ? 'Veuillez patienter...' : (mode==='signin'?'Se connecter':'Créer un compte')}</button>
        </form>
        <div className="my-4 text-center text-sm text-slate-500">ou</div>
        <Link href="/api/auth/login?provider=google" className="w-full inline-flex items-center justify-center gap-2 border rounded-md py-2 hover:bg-slate-50 transition">
          <img alt="Google" src="/google.svg" className="h-5 w-5"/>
          <span>Continuer avec Google</span>
        </Link>
        <div className="mt-4 text-xs text-right text-slate-500 hover:text-slate-700 cursor-pointer">Mot de passe oublié ?</div>
      </div>
    </div>
  )
}
