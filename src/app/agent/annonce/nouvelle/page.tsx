"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "../../../../../components/Navbar";

export default function NouvelleAnnonce() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    typeBien: "VENTE",
    prix: "",
    dateDispo: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/agent/annonces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Erreur lors de la création");

      setMessage("✅ Annonce créée avec succès !");
      router.push("/agent/dashboard");
    } catch (err) {
      console.error(err);
      setMessage("Erreur de création de l’annonce");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Créer une nouvelle annonce</h1>

        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <div>
            <label className="block text-sm font-medium">Titre</label>
            <input
              type="text"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              required
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Type de bien</label>
            <select
              name="typeBien"
              value={formData.typeBien}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="VENTE">Vente</option>
              <option value="LOCATION">Location</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Prix (FCFA)</label>
            <input
              type="number"
              name="prix"
              value={formData.prix}
              onChange={handleChange}
              required
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Date de disponibilité</label>
            <input
              type="date"
              name="dateDispo"
              value={formData.dateDispo}
              onChange={handleChange}
              required
              className="w-full border rounded p-2"
            />
          </div>
          <div>
        <label>Statut publication</label>
        <select name="statutPubli" value={formData.statutPubli} onChange={handleChange}>
            <option value="BROUILLON">Brouillon</option>
            <option value="PUBLIE">Publié</option>
        </select>
        </div>

        <div>
        <label>Photos</label>
        <input
            type="file"
            name="photos"
            multiple
            onChange={handleChange}
        />
        </div>


          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
          >
            {loading ? "Création..." : "Créer l’annonce"}
          </button>

          {message && <div className="text-center mt-4">{message}</div>}
        </form>
      </div>
    </>
  );
}
