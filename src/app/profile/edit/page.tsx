"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";


export default function EditProfilePage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: session, update } = useSession();
  console.log("SESSION USER ID ===>", session?.user?.id);


  useEffect(() => {
    fetch("/api/profile").then(async (res) => {
      const data = await res.json();
      if (data.user) {
        setName(data.user.name || "");
        setImage(data.user.image || "");
      }
    });
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload/profile", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (data.success) setImage(data.url);
    else toast.error(data.error || "Erreur lors du téléchargement");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password, image }),
    });

    setLoading(false);

    if (res.ok) {
      const data = await res.json();
      toast.success("Profil mis à jour 🎉");

      // ⚡ Rafraîchir instantanément la session locale sans déconnexion
      await update({
        user: {
          ...session?.user,
          name: data.user.name,
          image: data.user.image,
        },
      });

      router.push("/profile");
    } else {
      toast.error("Erreur lors de la mise à jour du profil");
    }

  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen  from-green-50 via-yellow-50 to-red-50 py-12">
        <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
             Modifier mon profil
          </h1>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Photo */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 mb-4">
              <Image
                src={preview || image || "/default-avatar.png"}
                alt="Photo de profil"
                width={128}
                height={128}
                className="object-cover w-full h-full rounded-full border-4 border-green-300 shadow-lg"
              />
              <label
                htmlFor="profile-photo-upload"
                className="absolute bottom-2 right-2 bg-green-600 hover:bg-green-700 text-white p-2 rounded-full shadow cursor-pointer transition"
                title="Changer la photo"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.536-6.536a2 2 0 112.828 2.828L11.828 15.828a4 4 0 01-2.828 1.172H7v-2a4 4 0 011.172-2.828z" />
                </svg>
              </label>
              <input
                id="profile-photo-upload"
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
              </div>
              <span className="text-xs text-gray-500">Formats acceptés: JPG, PNG, GIF</span>
            </div>

            {/* Nom */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">
                Nom complet
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">
                Nouveau mot de passe
              </label>
              <input
                type="password"
                value={password}
                placeholder="Laisser vide pour ne pas changer"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
            >
              {loading ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </form>

          <div className="text-center mt-6">
            <Link
              href="/profile"
              className="text-gray-600 hover:text-green-600 transition text-sm underline"
            >
              ← Retour au profil
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
