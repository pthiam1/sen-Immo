"use client"
import { useState } from 'react'
import QuestionForm from './QuestionForm'

type Question = {
  id: number
  contenu: string
  reponse?: string | null
  createdAt: string
  user?: { name?: string }
}

export default function AnnonceQuestions({
  questions,
  annonceId,
  agentId,
  userId,
  role
}: {
  questions: Question[]
  annonceId: number
  agentId: string | number
  userId?: string
  role?: string
}) {
  const [replying, setReplying] = useState<number | null>(null)
  const [loadingId, setLoadingId] = useState<number | null>(null)
  // Allow reply only to the agent who created the annonce (exclude ADMIN)
  const canReply = (q: Question) => String(agentId) === String(userId)

  async function submitReply(id: number, text: string) {
    setLoadingId(id)
    try {
      const res = await fetch(`/api/questions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reponse: text })
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Erreur')
      }
      // refresh
      window.location.reload()
    } catch (err) {
      console.error(err)
      alert('Impossible d\'envoyer la réponse')
    } finally {
      setLoadingId(null)
      setReplying(null)
    }
  }

  return (
    <div>
      <div className="space-y-4">
        {questions && questions.length > 0 ? (
          questions.map((q) => (
            <div key={q.id} className="bg-white p-4 rounded shadow">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{q.user?.name || 'Utilisateur'}</div>
                <div className="text-xs text-gray-400">{new Date(q.createdAt).toLocaleString()}</div>
              </div>
              <div className="mt-2 text-gray-700">{q.contenu}</div>
              {q.reponse && (
                <div className="mt-3 p-3 bg-gray-50 rounded border-l-4 border-indigo-200">
                  <div className="text-sm text-gray-600 font-medium">Réponse</div>
                  <div className="mt-1 text-gray-700">{q.reponse}</div>
                </div>
              )}
              {!q.reponse && canReply(q) && (
                <div className="mt-2">
                  {replying === q.id ? (
                    <ReplyEditor
                      id={q.id}
                      onCancel={() => setReplying(null)}
                      onSubmit={(text) => submitReply(q.id, text)}
                      loading={loadingId === q.id}
                    />
                  ) : (
                    <button className="text-sm text-indigo-600" onClick={() => setReplying(q.id)}>Répondre</button>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-gray-600">Aucune question pour le moment.</div>
        )}
      </div>

      <div className="mt-4">
        <QuestionForm annonceId={annonceId} agentId={agentId} userId={userId} role={role} />
      </div>
    </div>
  )
}

function ReplyEditor({ id, onCancel, onSubmit, loading }: { id: number; onCancel: () => void; onSubmit: (text: string) => void; loading?: boolean }) {
  const [text, setText] = useState('')
  return (
    <div className="flex items-start space-x-2 mt-2">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="flex-1 rounded border px-2 py-1" rows={2} />
      <div className="flex flex-col space-y-2">
        <button disabled={loading} onClick={() => onSubmit(text)} className="px-3 py-1 bg-indigo-600 text-white rounded">{loading ? 'Envoi...' : 'Envoyer'}</button>
        <button onClick={onCancel} className="px-3 py-1 border rounded">Annuler</button>
      </div>
    </div>
  )
}
