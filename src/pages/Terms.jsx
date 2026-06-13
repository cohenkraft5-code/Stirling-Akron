import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <main className="min-h-screen bg-background text-ink px-6 sm:px-10 lg:px-16 py-20">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary hover:text-primary-light mb-10">
          <ArrowLeft className="h-4 w-4" /> Back to Stirling
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-3">Terms of Service</h1>
        <p className="font-serif italic text-primary text-xl mb-10">The fine print.</p>

        <div className="space-y-6 text-muted leading-relaxed">
          <p>Welcome to the Stirling website. By using this site you agree to the following terms.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">Menu &amp; availability</h2>
          <p>Our menu changes monthly as a new "chapter," and dishes, cocktails, and retail wine offerings are subject to change and availability. Prices are listed for general information.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">Reservations</h2>
          <p>Submitting the reservation form is a request — it is not confirmed until a member of our team contacts you to finalize the date, time, and party size.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">Contact</h2>
          <p>Questions? Call (330) 701-9303 or visit 1288 Weathervane Ln, Akron, OH 44313. Doors open at 4 PM.</p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted/70 pt-8">© 2026 Stirling · Akron, OH</p>
        </div>
      </div>
    </main>
  )
}
