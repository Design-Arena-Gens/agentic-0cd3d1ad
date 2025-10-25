import './globals.css'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Green Energy',
  description: 'Optimisez vos projets solaires facilement.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
          <div className="container-lg flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-primary-700">
              <span className="h-8 w-8 rounded bg-primary-600 inline-flex items-center justify-center text-white">GE</span>
              <span>Green Energy</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/" className="hover:text-primary-700 transition-colors">Accueil</Link>
              <Link href="#services" className="hover:text-primary-700 transition-colors">À propos</Link>
              <Link href="#contact" className="hover:text-primary-700 transition-colors">Contact</Link>
              <Link href="/(public)/connexion" className="btn-primary text-sm">Connexion</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer id="contact" className="border-t border-slate-200 bg-white">
          <div className="container-lg py-10 grid gap-6 md:grid-cols-3 text-sm">
            <div>
              <div className="font-semibold mb-2">Green Energy</div>
              <p className="text-slate-600">Solutions solaires: on-grid, off-grid, pompage.</p>
            </div>
            <div>
              <div className="font-semibold mb-2">Liens</div>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary-700">Mentions légales</Link></li>
                <li><Link href="#" className="hover:text-primary-700">Réseaux sociaux</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Contact</div>
              <p className="text-slate-600">contact@greenenergy.app</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
