import dynamic from 'next/dynamic'

const AuthCard = dynamic(() => import('../../../components/AuthCard'), { ssr: false })

export default function ConnexionPage() {
  return <AuthCard />
}
