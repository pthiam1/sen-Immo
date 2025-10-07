"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var bcryptjs_1 = require("bcryptjs");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var adminUser, _a, _b, agent1, _c, _d, agent2, _e, _f, user1, _g, _h, user2, _j, _k, annonce1, annonce2, annonce3, annonce4, annonce5, annonce6;
        var _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
        return __generator(this, function (_w) {
            switch (_w.label) {
                case 0:
                    console.log('Début du seeding de la base de données...');
                    // Nettoyer la base de données
                    console.log('🧹 Nettoyage de la base de données...');
                    return [4 /*yield*/, prisma.question.deleteMany()];
                case 1:
                    _w.sent();
                    return [4 /*yield*/, prisma.photo.deleteMany()];
                case 2:
                    _w.sent();
                    return [4 /*yield*/, prisma.annonce.deleteMany()];
                case 3:
                    _w.sent();
                    return [4 /*yield*/, prisma.session.deleteMany()];
                case 4:
                    _w.sent();
                    return [4 /*yield*/, prisma.account.deleteMany()];
                case 5:
                    _w.sent();
                    return [4 /*yield*/, prisma.user.deleteMany()
                        // Créer des utilisateurs de test
                    ];
                case 6:
                    _w.sent();
                    // Créer des utilisateurs de test
                    console.log('👥 Création des utilisateurs...');
                    _b = (_a = prisma.user).create;
                    _l = {};
                    _m = {
                        name: 'Administrateur Système',
                        email: 'admin@immobilier.com'
                    };
                    return [4 /*yield*/, bcryptjs_1.default.hash('admin123', 12)];
                case 7: return [4 /*yield*/, _b.apply(_a, [(_l.data = (_m.password = _w.sent(),
                            _m.role = 'ADMIN',
                            _m),
                            _l)])];
                case 8:
                    adminUser = _w.sent();
                    _d = (_c = prisma.user).create;
                    _o = {};
                    _p = {
                        name: 'Papa Thiam',
                        email: 'papa.thiam@immobilier.com'
                    };
                    return [4 /*yield*/, bcryptjs_1.default.hash('tp240053', 12)];
                case 9: return [4 /*yield*/, _d.apply(_c, [(_o.data = (_p.password = _w.sent(),
                            _p.role = 'AGENT',
                            _p),
                            _o)])];
                case 10:
                    agent1 = _w.sent();
                    _f = (_e = prisma.user).create;
                    _q = {};
                    _r = {
                        name: 'Lamine Kebe',
                        email: 'lamine.kebe@immobilier.com'
                    };
                    return [4 /*yield*/, bcryptjs_1.default.hash('km233436', 12)];
                case 11: return [4 /*yield*/, _f.apply(_e, [(_q.data = (_r.password = _w.sent(),
                            _r.role = 'AGENT',
                            _r),
                            _q)])];
                case 12:
                    agent2 = _w.sent();
                    _h = (_g = prisma.user).create;
                    _s = {};
                    _t = {
                        name: 'Fatou Diallo',
                        email: 'fatou.diallo@immobilier.com'
                    };
                    return [4 /*yield*/, bcryptjs_1.default.hash('user123', 12)];
                case 13: return [4 /*yield*/, _h.apply(_g, [(_s.data = (_t.password = _w.sent(),
                            _t.role = 'USER',
                            _t),
                            _s)])];
                case 14:
                    user1 = _w.sent();
                    _k = (_j = prisma.user).create;
                    _u = {};
                    _v = {
                        name: 'Mamadou Ndiaye',
                        email: 'mamadou.ndiaye@immobilier.com'
                    };
                    return [4 /*yield*/, bcryptjs_1.default.hash('user456', 12)];
                case 15: return [4 /*yield*/, _k.apply(_j, [(_u.data = (_v.password = _w.sent(),
                            _v.role = 'USER',
                            _v),
                            _u)])];
                case 16:
                    user2 = _w.sent();
                    console.log(' Utilisateurs créés:', {
                        admin: adminUser.email,
                        agents: [agent1.email, agent2.email],
                        users: [user1.email, user2.email]
                    });
                    // Créer des annonces de test
                    console.log('Création des annonces...');
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Magnifique appartement T4 centre-ville Lyon',
                                description: 'Superbe appartement de 95m² entièrement rénové, située au 3ème étage avec ascenseur. Comprend 4 pièces lumineuses : salon/séjour de 35m², 3 chambres, cuisine équipée, 2 salles de bain. Balcon avec vue dégagée. Parking sécurisé inclus. Proche métro et commerces.',
                                typeBien: 'VENTE',
                                statutPubli: 'PUBLIE',
                                statutBien: 'DISPONIBLE',
                                prix: 380000,
                                dateDispo: new Date('2024-01-15'),
                                agentId: agent1.id,
                            },
                        })];
                case 17:
                    annonce1 = _w.sent();
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Villa contemporaine avec piscine - Caluire',
                                description: 'Villa moderne de 180m² sur terrain de 800m². 6 pièces dont 4 chambres, 3 salles de bain, garage double. Piscine chauffée, terrasse, jardin paysagé. Quartier résidentiel calme, proche écoles et transports.',
                                typeBien: 'VENTE',
                                statutPubli: 'PUBLIE',
                                statutBien: 'DISPONIBLE',
                                prix: 750000,
                                dateDispo: new Date('2024-02-01'),
                                agentId: agent1.id,
                            },
                        })];
                case 18:
                    annonce2 = _w.sent();
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Studio étudiant meublé - Université Lyon 3',
                                description: 'Studio de 22m² entièrement meublé et équipé. Kitchenette, salle de bain avec douche, espace de travail. Résidence sécurisée avec gardien. À 5 minutes à pied de l\'université Lyon 3. Idéal étudiant.',
                                typeBien: 'LOCATION',
                                statutPubli: 'PUBLIE',
                                statutBien: 'DISPONIBLE',
                                prix: 580,
                                dateDispo: new Date('2024-01-01'),
                                agentId: agent2.id,
                            },
                        })];
                case 19:
                    annonce3 = _w.sent();
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Maison familiale avec jardin - Villeurbanne',
                                description: 'Belle maison de 120m² avec jardin de 400m². 5 pièces : salon, cuisine ouverte, 3 chambres, bureau, 2 salles de bain. Cave, garage. Quartier familial, proche parcs et écoles. Tramway à 10 minutes.',
                                typeBien: 'LOCATION',
                                statutPubli: 'PUBLIE',
                                statutBien: 'DISPONIBLE',
                                prix: 1850,
                                dateDispo: new Date('2024-03-01'),
                                agentId: agent2.id,
                            },
                        })];
                case 20:
                    annonce4 = _w.sent();
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Loft industriel rénové - Confluence',
                                description: 'Loft atypique de 85m² dans ancienne usine rénovée. Volumes exceptionnels, poutres apparentes, grande verrière. Cuisine américaine, mezzanine, salle de bain design. Quartier branché de la Confluence.',
                                typeBien: 'VENTE',
                                statutPubli: 'BROUILLON', // Pas encore publié
                                statutBien: 'DISPONIBLE',
                                prix: 420000,
                                dateDispo: new Date('2024-04-01'),
                                agentId: agent1.id,
                            },
                        })];
                case 21:
                    annonce5 = _w.sent();
                    return [4 /*yield*/, prisma.annonce.create({
                            data: {
                                titre: 'Appartement T2 avec terrasse - Part-Dieu',
                                description: 'Appartement moderne de 55m² avec terrasse de 15m². Salon lumineux, chambre, cuisine équipée, salle de bain. Résidence récente avec services. Proche gare Part-Dieu et centre commercial.',
                                typeBien: 'VENTE',
                                statutPubli: 'PUBLIE',
                                statutBien: 'VENDU', // Déjà vendu
                                prix: 285000,
                                dateDispo: new Date('2023-12-01'),
                                agentId: agent2.id,
                            },
                        })];
                case 22:
                    annonce6 = _w.sent();
                    console.log('Annonces créées:', {
                        total: 6,
                        ventes: 4,
                        locations: 2,
                        publiees: 4,
                        brouillons: 1,
                        vendues: 1
                    });
                    // Ajouter des photos aux annonces
                    console.log('Ajout des photos...');
                    // Photos pour l'appartement T4
                    return [4 /*yield*/, prisma.photo.createMany({
                            data: [
                                { url: '/images/appart-t4-salon.jpg', annonceId: annonce1.id },
                                { url: '/images/appart-t4-cuisine.jpg', annonceId: annonce1.id },
                                { url: '/images/appart-t4-chambre.jpg', annonceId: annonce1.id },
                                { url: '/images/appart-t4-balcon.jpg', annonceId: annonce1.id },
                            ]
                        })
                        // Photos pour la villa
                    ];
                case 23:
                    // Photos pour l'appartement T4
                    _w.sent();
                    // Photos pour la villa
                    return [4 /*yield*/, prisma.photo.createMany({
                            data: [
                                { url: '/images/villa-facade.jpg', annonceId: annonce2.id },
                                { url: '/images/villa-piscine.jpg', annonceId: annonce2.id },
                                { url: '/images/villa-jardin.jpg', annonceId: annonce2.id },
                                { url: '/images/villa-salon.jpg', annonceId: annonce2.id },
                            ]
                        })
                        // Photos pour le studio
                    ];
                case 24:
                    // Photos pour la villa
                    _w.sent();
                    // Photos pour le studio
                    return [4 /*yield*/, prisma.photo.createMany({
                            data: [
                                { url: '/images/studio-vue-generale.jpg', annonceId: annonce3.id },
                                { url: '/images/studio-kitchenette.jpg', annonceId: annonce3.id },
                            ]
                        })
                        // Photos pour la maison familiale
                    ];
                case 25:
                    // Photos pour le studio
                    _w.sent();
                    // Photos pour la maison familiale
                    return [4 /*yield*/, prisma.photo.createMany({
                            data: [
                                { url: '/images/maison-facade.jpg', annonceId: annonce4.id },
                                { url: '/images/maison-jardin.jpg', annonceId: annonce4.id },
                                { url: '/images/maison-cuisine.jpg', annonceId: annonce4.id },
                            ]
                        })
                        // Photos pour le loft
                    ];
                case 26:
                    // Photos pour la maison familiale
                    _w.sent();
                    // Photos pour le loft
                    return [4 /*yield*/, prisma.photo.createMany({
                            data: [
                                { url: '/images/loft-vue-generale.jpg', annonceId: annonce5.id },
                                { url: '/images/loft-mezzanine.jpg', annonceId: annonce5.id },
                            ]
                        })];
                case 27:
                    // Photos pour le loft
                    _w.sent();
                    console.log('15 photos ajoutées');
                    // Créer des questions/réponses
                    console.log('❓ Création des questions...');
                    return [4 /*yield*/, prisma.question.createMany({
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
                        })];
                case 28:
                    _w.sent();
                    console.log('7 questions créées (dont 4 avec réponses)');
                    console.log('\n Seeding terminé avec succès!');
                    console.log('\n Récapitulatif des données créées:');
                    console.log('- 5 utilisateurs (1 admin, 2 agents, 2 clients)');
                    console.log('- 6 annonces immobilières');
                    console.log('- 15 photos d\'illustration');
                    console.log('- 7 questions/réponses');
                    console.log('\n Comptes de test disponibles:');
                    console.log('Admin: admin@immobilier.com / admin123');
                    console.log('Agent 1: marie.dupont@immobilier.com / agent123');
                    console.log('Agent 2: pierre.martin@immobilier.com / agent456');
                    console.log('Client 1: jean@email.com / user123');
                    console.log('Client 2: sophie@email.com / user456');
                    console.log('\n Types de biens créés:');
                    console.log('- Appartements (T2, T4)');
                    console.log('- Villa avec piscine');
                    console.log('- Maison familiale');
                    console.log('- Studio étudiant');
                    console.log('- Loft industriel');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .then(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                console.log('\n Connexion à la base de données fermée');
                return [2 /*return*/];
        }
    });
}); })
    .catch(function (e) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                console.error('Erreur lors du seeding:', e);
                return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                process.exit(1);
                return [2 /*return*/];
        }
    });
}); });
