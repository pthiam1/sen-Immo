'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // ✅ import des toasts

type Props = {
  initial?: {
    titre?: string;
    description?: string;
    prix?: number;
    typeBien?: string;
    dateDispo?: string;
    statutBien?: string;
    statutPubli?: string;
    photos?: string[];
  };
  action: "create" | "edit";
  annonceId?: number;
};

export default function AnnonceForm({ initial = {}, action, annonceId }: Props) {
  const router = useRouter();
  const [titre, setTitre] = useState(initial.titre || "");
  const [description, setDescription] = useState(initial.description || "");
  const [prix, setPrix] = useState(initial.prix?.toString() || "");
  const [typeBien, setTypeBien] = useState(initial.typeBien || "VENTE");
  const [dateDispo, setDateDispo] = useState(
    initial.dateDispo ? initial.dateDispo.slice(0, 10) : ""
  );
  const [statutPubli, setStatutPubli] = useState(initial.statutPubli || "BROUILLON");
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>(initial.photos || []);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  // 📸 Upload d’image
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    setUploading(true);
    const toastId = toast.loading("Upload des images...");

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.size > 5 * 1024 * 1024) {
          toast.error("L'image dépasse 5MB");
          continue;
        }

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          setUploadedPhotos((prev) => [...prev, data.url]);
        } else {
          toast.error("❌ Erreur lors de l'upload de l'image");
        }
      }

      toast.success("Upload terminé avec succès !", {
        style: { backgroundColor: "#16a34a", color: "white", fontWeight: "600" },
      });
    } catch (error) {
      toast.error("Erreur réseau pendant l’upload");
    } finally {
      toast.dismiss(toastId);
      setUploading(false);
    }
  };

  // 🗑️ Supprimer une photo
  const removePhoto = (index: number) => {
    const url = uploadedPhotos[index]
    // if editing an existing annonce, call API to remove photo record from DB
    if (action === 'edit' && annonceId) {
      fetch('/api/agent/photos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ annonceId, url }),
      }).then(res => {
        if (res.ok) {
          setUploadedPhotos((prev) => prev.filter((_, i) => i !== index));
          toast.info('🗑️ Image supprimée', { duration: 2500 })
        } else {
          res.json().then(data => toast.error(data?.error || 'Erreur suppression'))
        }
      }).catch(() => toast.error('Erreur réseau lors de la suppression'))
    } else {
      setUploadedPhotos((prev) => prev.filter((_, i) => i !== index));
      toast.info("🗑️ Image supprimée", { duration: 2500 });
    }
  };

  // Soumission du formulaire
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = { 
      titre, 
      description, 
      prix: parseFloat(prix), 
      typeBien, 
      dateDispo, 
      statutPubli,
      photos: uploadedPhotos 
    };

    const url =
      action === "create"
        ? "/api/agent/annonces"
        : `/api/agent/annonces/${annonceId}`;

    const method = action === "create" ? "POST" : "PUT";

    const toastId = toast.loading(
      action === "create" ? "Création de l’annonce..." : "Mise à jour en cours..."
    );

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      toast.dismiss(toastId);
      setLoading(false);

      if (res.ok) {
        toast.success(
          action === "create"
            ? "Annonce créée avec succès !"
            : "Modifications enregistrées avec succès !",
          {
            duration: 4000,
            style: {
              backgroundColor: "#16a34a",
              color: "white",
              fontWeight: "600",
            },
          }
        );
        router.push("/agent/dashboard");
      } else {
        const data = await res.json().catch(() => ({}));
        toast.error(data?.error || "Erreur lors de l’enregistrement.", {
          duration: 4000,
          style: {
            backgroundColor: "#dc2626",
            color: "white",
            fontWeight: "600",
          },
        });
      }
    } catch (error) {
      toast.dismiss(toastId);
      setLoading(false);
      toast.error("Erreur réseau. Veuillez réessayer.", {
        duration: 4000,
        style: {
          backgroundColor: "#dc2626",
          color: "white",
          fontWeight: "600",
        },
      });
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6 max-w-2xl mx-auto">
      <div>
        <label className="block text-sm font-medium mb-2">Titre *</label>
        <input 
          value={titre} 
          onChange={(e) => setTitre(e.target.value)} 
          required 
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description *</label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required 
          rows={4}
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Prix (FCFA) *</label>
          <input 
            type="number" 
            value={prix} 
            onChange={(e) => setPrix(e.target.value)} 
            required 
            min="0"
            step="0.01"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Type de bien *</label>
          <select 
            value={typeBien} 
            onChange={(e) => setTypeBien(e.target.value)} 
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="VENTE">Vente</option>
            <option value="LOCATION">Location</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Date disponible *</label>
          <input 
            type="date" 
            value={dateDispo} 
            onChange={(e) => setDateDispo(e.target.value)} 
            required 
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Statut de publication</label>
          <select 
            value={statutPubli} 
            onChange={(e) => setStatutPubli(e.target.value)} 
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="BROUILLON">Brouillon</option>
            <option value="PUBLIE">Publié</option>
          </select>
        </div>
      </div>

      {/* 📷 Upload d'images */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Photos {uploadedPhotos.length > 0 && `(${uploadedPhotos.length})`}
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            disabled={uploading}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className={`cursor-pointer inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${
              uploading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {uploading ? "Upload en cours..." : "Choisir des images"}
          </label>
          <p className="text-sm text-gray-500 mt-2">
            PNG, JPG, JPEG jusqu’à 5MB
          </p>
        </div>

        {uploadedPhotos.length > 0 && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {uploadedPhotos.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Annuler
        </button>
        <button 
          type="submit" 
          disabled={loading || uploading}
          className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading 
            ? (action === "create" ? "Création..." : "Enregistrement...") 
            : (action === "create" ? "Créer l'annonce" : "Enregistrer les modifications")
          }
        </button>
      </div>
    </form>
  );
}
