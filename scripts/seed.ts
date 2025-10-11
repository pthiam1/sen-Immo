import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Début du seeding de la base de données...')

  // Nettoyer la base de données
  console.log(' Nettoyage de la base de données...')
  await prisma.question.deleteMany()
  await prisma.photo.deleteMany()
  await prisma.annonce.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.user.deleteMany()

  // Créer des utilisateurs de test
  console.log('Création des utilisateurs...')
  
  const adminUser = await prisma.user.create({
    data: {
      name: 'Administrateur Système',
      email: 'admin@immobilier.com',
      password: await bcrypt.hash('admin123', 12),
      role: 'ADMIN',
    },
  })

  const agent1 = await prisma.user.create({
    data: {
      name: 'Papa Thiam',
      email: 'papa.thiam@immobilier.com',
      password: await bcrypt.hash('tp240053', 12),
      role: 'AGENT',
    },
  })

  const agent2 = await prisma.user.create({
    data: {
      name: 'Lamine Kebe',
      email: 'lamine.kebe@immobilier.com',
      password: await bcrypt.hash('km233436', 12),
      role: 'AGENT',
    },
  })

  const user1 = await prisma.user.create({
    data: {
      name: 'Fatou Diallo',
      email: 'fatou.diallo@immobilier.com',
      password: await bcrypt.hash('user123', 12),
      role: 'USER',
    },
  })

  const user2 = await prisma.user.create({
    data: {
      name: 'Mamadou Ndiaye',
      email: 'mamadou.ndiaye@immobilier.com',
      password: await bcrypt.hash('user456', 12),
      role: 'USER',
    },
  })

  console.log(' Utilisateurs créés:', {
    admin: adminUser.email,
    agents: [agent1.email, agent2.email],
    users: [user1.email, user2.email]
  })

  // Créer des annonces de test
  console.log('Création des annonces...')

  const annonce1 = await prisma.annonce.create({
    data: {
      titre: 'Appartement T4 lumineux - Dakar Plateau',
      description: `Superbe appartement de 95m² rénové, situé au coeur du Plateau à Dakar. 4 pièces : salon spacieux, 3 chambres, cuisine équipée, 2 salles de bain. Balcon avec vue sur la ville. Accès facile aux commerces et administrations. Idéal pour famille ou investissement locatif.`,
      typeBien: 'VENTE',
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE',
      prix: 38000000, // en FCFA (ex: 38 000 000 FCFA)
      dateDispo: new Date('2024-01-15'),
      agentId: agent1.id,
    },
  })

  const annonce2 = await prisma.annonce.create({
    data: {
      titre: 'Villa moderne avec piscine - Saly',
      description: 'Belle villa contemporaine de 180m² à Saly, sur un terrain clos de 800m². 6 pièces dont 4 chambres, 3 salles de bain, garage, grande terrasse et piscine. Parfait pour résidence secondaire ou location saisonnière.',
      typeBien: 'VENTE',
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE',
      prix: 75000000, // 75 000 000 FCFA
      dateDispo: new Date('2024-02-01'),
      agentId: agent1.id,
    },
  })

  const annonce3 = await prisma.annonce.create({
    data: {
      titre: 'Studio meublé proche Université Cheikh Anta Diop',
      description: 'Studio meublé de 22m² proche de l\'Université Cheikh Anta Diop (UCAD). Kitchenette, salle d\'eau, lit, bureau. Résidence sécurisée. Idéal pour étudiant ou jeune actif.',
      typeBien: 'LOCATION',
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE',
      prix: 58000, // 58 000 FCFA / mois
      dateDispo: new Date('2024-01-01'),
      agentId: agent2.id,
    },
  })

  const annonce4 = await prisma.annonce.create({
    data: {
      titre: 'Maison familiale avec jardin - Rufisque',
      description: 'Maison familiale de 120m² avec jardin clos de 400m² à Rufisque. 5 pièces : salon, cuisine ouverte, 3 chambres, bureau, 2 salles de bain. Garage et cour. Quartier calme, idéal pour une famille.',
      typeBien: 'LOCATION',
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE',
      prix: 185000, // 185 000 FCFA / mois
      dateDispo: new Date('2024-03-01'),
      agentId: agent2.id,
    },
  })

  const annonce5 = await prisma.annonce.create({
    data: {
      titre: 'Loft rénové au centre-ville - Thiès',
      description: 'Loft atypique de 85m² situé au centre de Thiès. Bel espace ouvert, mezzanine, grande luminosité. Idéal pour artistes ou couple cherchant un logement original.',
      typeBien: 'VENTE',
      statutPubli: 'BROUILLON', // Pas encore publié
      statutBien: 'DISPONIBLE',
      prix: 42000000, // 42 000 000 FCFA
      dateDispo: new Date('2024-04-01'),
      agentId: agent1.id,
    },
  })

  const annonce6 = await prisma.annonce.create({
    data: {
      titre: 'Appartement T2 avec terrasse - Dakar Yoff',
      description: 'Bel appartement T2 de 55m² avec terrasse à Yoff, Dakar. Pièce de vie lumineuse, chambre, cuisine équipée. Résidence sécurisée proche plages et axes principaux.',
      typeBien: 'VENTE',
      statutPubli: 'PUBLIE',
      statutBien: 'VENDU', // Déjà vendu
      prix: 28500000, // 28 500 000 FCFA
      dateDispo: new Date('2023-12-01'),
      agentId: agent2.id,
    },
  })

  console.log('Annonces créées:', {
    total: 6,
    ventes: 4,
    locations: 2,
    publiees: 4,
    brouillons: 1,
    vendues: 1
  })

  // Ajouter des photos aux annonces
  console.log('Ajout des photos...')

  // Photos pour l'appartement T4
  await prisma.photo.createMany({
    data: [
      { url: '/images/appart-t4-salon.jpg', annonceId: annonce1.id },
      { url: '/images/appart-t4-cuisine.jpg', annonceId: annonce1.id },
      { url: '/images/appart-t4-chambre.jpg', annonceId: annonce1.id },
      { url: '/images/appart-t4-balcon.jpg', annonceId: annonce1.id },
    ]
  })

  // Photos pour la villa
  await prisma.photo.createMany({
    data: [
      { url: '/images/villa-facade.jpg', annonceId: annonce2.id },
      { url: '/images/villa-piscine.jpg', annonceId: annonce2.id },
      { url: '/images/villa-jardin.jpg', annonceId: annonce2.id },
      { url: '/images/villa-salon.jpg', annonceId: annonce2.id },
    ]
  })

  // Photos pour le studio
  await prisma.photo.createMany({
    data: [
      { url: '/images/studio-vue-generale.jpg', annonceId: annonce3.id },
      { url: '/images/studio-kitchenette.jpg', annonceId: annonce3.id },
    ]
  })

  // Photos pour la maison familiale
  await prisma.photo.createMany({
    data: [
      { url: '/images/maison-facade.jpg', annonceId: annonce4.id },
      { url: '/images/maison-jardin.jpg', annonceId: annonce4.id },
      { url: '/images/maison-cuisine.jpg', annonceId: annonce4.id },
    ]
  })

  // Photos pour le loft
  await prisma.photo.createMany({
    data: [
      { url: '/images/loft-vue-generale.jpg', annonceId: annonce5.id },
      { url: '/images/loft-mezzanine.jpg', annonceId: annonce5.id },
    ]
  })

  console.log('15 photos ajoutées')

  // Créer des questions/réponses
  console.log('Création des questions...')

  await prisma.question.createMany({
    data: [
      {
        contenu: 'L\'appartement T4 est-il disponible pour une visite ce weekend ?',
        userId: user1.id,
        annonceId: annonce1.id,
      },
      {
        contenu: 'Y a-t-il des charges de copropriété ? Si oui, quel montant ?',
        reponse: 'Les charges de copropriété s\'élèvent à 180€/mois et comprennent l\'entretien, le chauffage collectif et l\'eau chaude.',
        userId: user2.id,
        annonceId: annonce1.id,
      },
      {
        contenu: 'La piscine de la villa est-elle chauffée toute l\'année ?',
        reponse: 'Oui, la piscine est équipée d\'une pompe à chaleur et peut être utilisée de mars à octobre.',
        userId: user1.id,
        annonceId: annonce2.id,
      },
      {
        contenu: 'Le studio est-il meublé ? Y a-t-il internet inclus ?',
        reponse: 'Oui, le studio est entièrement meublé (lit, bureau, placard, électroménager). La connexion internet fibre est incluse dans le loyer.',
        userId: user2.id,
        annonceId: annonce3.id,
      },
      {
        contenu: 'Y a-t-il une place de parking avec la maison en location ?',
        userId: user1.id,
        annonceId: annonce4.id,
      },
      {
        contenu: 'Le garage peut-il accueillir 2 voitures ?',
        reponse: 'Oui, le garage est prévu pour 2 voitures de taille standard. Il y a également une place de stationnement extérieure.',
        userId: user2.id,
        annonceId: annonce4.id,
      },
      {
        contenu: 'Quand le loft sera-t-il disponible pour les visites ?',
        userId: user1.id,
        annonceId: annonce5.id,
      },
    ]
  })

  console.log('7 questions créées (dont 4 avec réponses)')

  console.log('\n Seeding terminé avec succès!')
  console.log('\n Récapitulatif des données créées:')
  console.log('- 5 utilisateurs (1 admin, 2 agents, 2 clients)')
  console.log('- 6 annonces immobilières')
  console.log('- 15 photos d\'illustration')
  console.log('- 7 questions/réponses')
  
  console.log('\n Comptes de test disponibles:')
  console.log('Admin: admin@immobilier.com / admin123')
  console.log('Agent 1: papa.thiam@immobilier.com / tp240053')
  console.log('Agent 2: lamine.kebe@immobilier.com / km233436')
  console.log('Client 1: fatou.diallo@immobilier.com / user123')
  console.log('Client 2: mamadou.ndiaye@immobilier.com / user456')

  console.log('\n Types de biens créés:')
  console.log('- Appartements (T2, T4)')
  console.log('- Villa avec piscine')
  console.log('- Maison familiale') 
  console.log('- Studio étudiant')
  console.log('- Loft industriel')
}

main()
  .then(async () => {
    await prisma.$disconnect()
    console.log('\n Connexion à la base de données fermée')
  })
  .catch(async (e) => {
    console.error('Erreur lors du seeding:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
