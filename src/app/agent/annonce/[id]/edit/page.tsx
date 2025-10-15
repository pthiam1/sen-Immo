"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navbar } from "../../../../../../components/Navbar";

export default function EditAnnonce() {
  const router = useRouter();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    typeBien: "VENTE",
    prix: "",
    dateDispo: "",
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchAnnonce = async () => {
      const res = await fetch(`/api/agent/annonces/${id}`);
      const data = await res.json();
      setFormData({
        titre: data.titre,
        description: data.description,
        typeBien: data.typeBien,
        prix: data.prix,
        dateDispo: data.dateDispo.split("T")[0],
      });
      setLoading(false);
    };
    fetchAnnonce();
  }, [id]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch(`/api/agent/annonces/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Erreur de mise à jour");
      setMessage("✅ Annonce modifiée avec succès !");
      router.push("/agent/dashboard");
    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur lors de la modification");
    }
  };

  if (loading) return <div className="p-10 text-center">Chargement...</div>;

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Modifier l’annonce</h1>

        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <input name="titre" value={formData.titre} onChange={handleChange} className="w-full border rounded p-2" />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <select name="typeBien" value={formData.typeBien} onChange={handleChange} className="w-full border rounded p-2">
            <option value="VENTE">Vente</option>
            <option value="LOCATION">Location</option>
          </select>
          <input
            name="prix"
            type="number"
            value={formData.prix}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <input
            name="dateDispo"
            type="date"
            value={formData.dateDispo}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
            Sauvegarder
          </button>
          {message && <div className="text-center mt-4">{message}</div>}
        </form>
      </div>
    </>
  );
}
