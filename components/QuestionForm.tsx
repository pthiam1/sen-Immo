"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function QuestionForm({ annonceId }: { annonceId: number }) {
  const [contenu, setContenu] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contenu.trim()) {
      toast.error("Veuillez saisir une question avant d’envoyer.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contenu, annonceId }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Une erreur est survenue.");
      }

      setContenu("");
      toast.success("Question envoyée avec succès !");
      setTimeout(() => window.location.reload(), 1500); // petit délai pour voir le toast
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de l’envoi de la question.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 bg-white rounded-xl p-4 shadow-sm border border-gray-200"
    >
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Posez une question
      </label>
      <textarea
        value={contenu}
        onChange={(e) => setContenu(e.target.value)}
        placeholder="Votre question ici..."
        className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 text-sm"
        rows={3}
      />
      <div className="mt-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow disabled:opacity-50 transition-colors"
        >
          {loading ? "Envoi..." : "Envoyer"}
        </button>
      </div>
    </form>
  );
}
