'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Voulez-vous vraiment supprimer cette annonce ?")) return;

    setIsDeleting(true);
    const toastId = toast.loading("Suppression en cours...");

    try {
      const res = await fetch(`/api/agent/annonces/${id}`, { method: "DELETE" });
      toast.dismiss(toastId);

      if (res.ok) {
        toast.success("Annonce supprimée avec succès !", {
          duration: 4000,
          style: {
            backgroundColor: "#16a34a",
            color: "white",
            fontWeight: "600",
          },
        });
        router.refresh();
      } else {
        const errorText = await res.text();
        toast.error("Erreur lors de la suppression : " + errorText, {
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
      toast.error("Erreur réseau. Veuillez réessayer.", {
        duration: 4000,
        style: {
          backgroundColor: "#dc2626",
          color: "white",
          fontWeight: "600",
        },
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="inline-flex items-center px-4 py-2 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50 text-sm"
    >
      <svg
        className="w-4 h-4 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
      {isDeleting ? "Suppression..." : "Supprimer"}
    </button>
  );
}
