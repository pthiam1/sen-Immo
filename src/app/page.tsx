import Image from "next/image";
import { prisma } from "./lib/prisma";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default async function Home() {
   const prismaUsers = await prisma.user.findMany();
   const users: User[] = prismaUsers.map((user) => ({
     id: Number(user.id),
     name: user.name ?? "",
     email: user.email ?? "",
     role: String(user.role),
   }));
   
  return (
    <div>
      <p className="text-2xl font-bold mb-4">Bienvenue sur l'application SenImmo !</p>

      <ul className="space-y-2">
        {users.map((user: User) => (
          <li key={user.id} className="p-4 border rounded-lg shadow-sm">
            <p className="text-lg font-medium">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-500">Rôle: {user.role}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-lg">Votre plateforme de gestion immobilière au Sénégal</p>
    </div>
  );
}
