import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background text-ink px-6 sm:px-10 lg:px-16 py-20">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary hover:text-primary-light mb-10">
          <ArrowLeft className="h-4 w-4" /> Back to Stirling
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-3">Privacy Policy</h1>
        <p className="font-serif italic text-primary text-xl mb-10">How we handle your information.</p>

        <div className="space-y-6 text-muted leading-relaxed">
          <p>Stirling ("we", "us") respects your privacy. This policy explains what we collect when you contact us or request a reservation through this website and how we use it.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">What we collect</h2>
          <p>When you submit a reservation or inquiry, we collect the name, email, phone number, party size, and any notes you provide. We use this solely to confirm your reservation and respond to your request.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">How we use it</h2>
          <p>Your information is used only to manage your reservation and reply to you. We do not sell your data or share it with third-party marketers.</p>
          <h2 className="font-display font-bold text-xl text-ink pt-4">Contact</h2>
          <p>Questions about this policy? Call us at (330) 701-9303 or visit us at 1288 Weathervane Ln, Akron, OH 44313.</p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted/70 pt-8">© 2026 Stirling · Akron, OH</p>
        </div>
      </div>
    </main>
  )
}
