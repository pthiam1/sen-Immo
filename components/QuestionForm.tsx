"use client"
import { useState } from 'react'

export default function QuestionForm({ annonceId }: { annonceId: number }) {
  const [contenu, setContenu] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!contenu.trim()) return setError('Veuillez saisir une question')
    setLoading(true)
    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contenu, annonceId })
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Erreur')
      }
      setContenu('')
      // trigger parent refresh by reloading the page fragment
      // simple approach: reload the whole page
      window.location.reload()
    } catch (err: any) {
      setError(err.message || 'Erreur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label className="block text-sm font-medium text-gray-700">Posez une question</label>
      <textarea
        value={contenu}
        onChange={(e) => setContenu(e.target.value)}
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        rows={3}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      <div className="mt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Envoi...' : 'Envoyer'}
        </button>
      </div>
    </form>
  )
}
