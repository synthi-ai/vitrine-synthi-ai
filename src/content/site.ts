// Contenu du site vitrine SYNTHI-AI (porté depuis synthi-ai-site/index.html).
// Source de vérité bilingue EN/FR + constantes de présentation.

export type Lang = 'en' | 'fr';

// Palettes utilisées par l'art génératif (canvas data-art). [couleur1, couleur2, fond]
export const PAL: readonly (readonly [string, string, string])[] = [
  ['#1556F0', '#12C7F0', '#000000'],
  ['#12C7F0', '#7AE7FF', '#1D1D1F'],
  ['#1556F0', '#6E8BFF', '#000000'],
  ['#0B3BC9', '#12C7F0', '#02061C'],
  ['#2A6BFF', '#A9F0FF', '#1D1D1F'],
  ['#1556F0', '#12C7F0', '#02061C'],
  ['#00A3FF', '#1556F0', '#000000'],
  ['#12C7F0', '#1556F0', '#1D1D1F'],
];

// [url produit, index d'art] — aligné sur prod.items. url null : pas encore de site en ligne, la ligne s'affiche sans lien.
export const PRODUCT_META: readonly (readonly [string | null, number])[] = [
  ['https://health.synthi-ai.com', 4],
  ['https://heavenbnb.co', 3],
  ['https://ubora-ai.synthi-ai.com', 7],
  ['https://kiliwa.synthi-ai.com', 0],
  ['https://saferide.synthi-ai.com', 2],
  [null, 1],
  [null, 6],
];

// Position des boîtes de détection (démo Vision). [left, top, width, height]
export const BOX_POS: readonly (readonly [string, string, string, string])[] = [
  ['14%', '30%', '22%', '34%'],
  ['46%', '18%', '18%', '28%'],
  ['64%', '48%', '24%', '30%'],
  ['30%', '66%', '16%', '22%'],
];

// Photos d'équipe (null = initiales affichées). À remplir quand les visuels sont prêts.
export const TEAM_PHOTO: readonly (string | null)[] = [null, null, null, null, null];

// hex -> [r,g,b]
export const hexToRgb = (h: string): [number, number, number] =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];

export interface Dict {
  langSwitch: string;
  cta: string;
  nav: [string, string][];
  hero: { eyebrow: string; l1: string; l2: string; lead: string; a: string; b: string; newTag: string; newText: string; newCta: string };
  studio: { eyebrow: string; title: string; lead: string; steps: [string, string, string][] };
  film: { caption: string };
  why: { eyebrow: string; title: string; lead: string; items: [string, string, string, number][] };
  latest: { title: string; all: string; items: [string, string, string, string][] };
  lab: {
    visit: string; pubs2: string; title: string; lead: string;
    pillars: { n: string; t: string; d: string }[];
    areasTitle: string; areas: [string, string, string][];
    pubTitle: string; all: string; pubs: [string, string, string, string][];
  };
  tech: {
    eyebrow: string; title: string; lead: string;
    caps: [string, string, string][]; boxes: string[]; langs: [string, string][];
    langNote: string; obs: string; fc: string; predNote: string;
  };
  prod: {
    eyebrow: string; title: string; lead: string; visit: string; more: string;
    flagship: { sector: string; name: string; d: string; tags: string[] };
    items: [string, string, string][];
  };
  ent: {
    eyebrow: string; title: string; lead: string; cta: string; cta2: string;
    items: [string, string, string, string[], string, string, string, number][];
    howTitle: string; howLead: string; sectors: string[]; steps: [string, string][];
  };
  resp: { eyebrow: string; title: string; items: { t: string; d: string }[] };
  co: {
    eyebrow: string; title: string; lead: string; careersK: string; careersT: string; careersCta: string;
    people: [string, string, string][];
    offices: [string, string, string, string, string, string][];
  };
  contact: { title: string; b: string };
  news: { title: string; note: string; ph: string; btn: string; ok: string; fail: string };
  foot: { tagline: string; entities: string; cols: [string, [string, string][]][] };
}

export const T: Record<Lang, Dict> = {
  en: {
    langSwitch: 'FR', cta: 'Contact us',
    nav: [['Studio', '#studio'], ['Products', '#products'], ['Technology', '#technology'], ['Enterprise', '#enterprise'], ['SAAR Lab', '#research'], ['Company', '#company']],
    hero: { eyebrow: 'SYNTHI-AI, Inc.', l1: 'Building intelligence', l2: 'for the next billion.', lead: 'SYNTHI-AI is an artificial intelligence company. We research, build and deploy AI that sees, understands and predicts, designed from Africa for the world.', a: 'Explore SAAR Lab', b: 'Our products', newTag: 'New', newText: 'Introducing SAAR Lab, the SYNTHI-AI Advanced Research Lab.', newCta: 'Learn more' },
    studio: { eyebrow: 'SYNTHI-AI Studio', title: 'From idea to production, in weeks.', lead: 'A small, senior team of engineers, researchers and designers that takes a problem from first conversation to a model running in production. It is how we build our own products, and yours.',
      steps: [['01', 'Discover', 'We map the problem, the data and the people who will use the product.'], ['02', 'Prototype', 'A working model and interface in front of real users, fast.'], ['03', 'Deploy', 'Optimised for the edge, low bandwidth and mobile-first users.'], ['04', 'Scale', 'MLOps, monitoring and iteration as usage grows.']] },
    film: { caption: 'Practical AI and computer vision, from research to production.' },
    why: { eyebrow: 'Why SYNTHI-AI', title: 'The AI company built for the world’s fastest-growing markets.', lead: 'Most of tomorrow’s users live where today’s AI was never designed to work. We build for them first: our own research, our own models, our own products.',
      items: [['Local by design', 'Trained where the data lives.', 'Models built and evaluated on the languages, crops, clinics and cities they serve.', 2], ['Runs anywhere', 'Intelligence that works offline.', 'Edge-optimised models for low-power phones and low-bandwidth networks.', 5], ['Research to market', 'From the lab to millions of hands.', 'SAAR Lab research ships directly into the products we operate.', 4]] },
    latest: { title: 'Latest', all: 'All publications',
      items: [['Research · SAAR Lab', 'Introducing SAAR Lab: advancing intelligence through research', 'SAAR Lab', '#research'], ['Research', 'Building NLP models for low-resource African languages', 'Language', '#publications'], ['Product', "Farm'sToMarket: an AI platform for the entire agricultural value chain", "Farm'sToMarket", '#products']] },
    lab: { visit: 'Visit SAAR Lab', pubs2: 'Latest research', title: 'Advancing intelligence through research.', lead: 'SAAR Lab is the research arm of SYNTHI-AI. We publish our work, release datasets and models, and partner with universities to push the frontier of AI where it is needed most.',
      pillars: [{ n: '01', t: 'Scientific research', d: 'Fundamental and applied research in machine learning, language and computer vision.' }, { n: '02', t: 'AI & innovation', d: 'Turning research into models, tools and products that run in the real world.' }, { n: '03', t: 'Global impact', d: 'Work that answers African challenges first, and scales to the rest of the world.' }],
      areasTitle: 'Research areas',
      areas: [['Language', 'African language models', 'Translation, understanding and generation across languages like Swahili, Yoruba, Hausa, Wolof and Lingala.'], ['Vision', 'Computer vision', 'Detection, segmentation and recognition for agriculture, health and cities.'], ['Efficiency', 'Edge AI', 'Pruning, quantisation and distillation so models run offline on low-power devices.'], ['Data', 'Synthetic data', 'Generative methods that address data scarcity and bias while preserving privacy.'], ['Privacy', 'Federated learning', 'Training across institutions without sharing sensitive data.'], ['Health', 'Medical AI', 'Imaging assistance and contactless vital-sign monitoring for underserved regions.']],
      pubTitle: 'Publications & notes', all: 'All',
      pubs: [['Feb 2025', 'Agriculture', 'How AI is transforming agriculture across Africa', 'Article'], ['Jan 2025', 'Language', 'Building NLP models for low-resource African languages', 'Article'], ['Jan 2025', 'Efficiency', 'Edge AI: deploying models in low-connectivity environments', 'Article'], ['Dec 2024', 'Ethics', 'Ethics in AI: an African perspective', 'Article'], ['Dec 2024', 'Health', 'Computer vision for healthcare in Sub-Saharan Africa', 'Article'], ['Nov 2024', 'Cities', 'The future of smart cities on the African continent', 'Article']] },
    tech: { eyebrow: 'Technology', title: 'Models that see, understand and predict.', lead: 'Three families of models power everything we build, engineered to run on the devices and networks people actually have.',
      caps: [['Vision', 'See', 'Detection and recognition, from crop disease to quality inspection.'], ['Language', 'Understand', 'Models for the languages of the continent.'], ['Prediction', 'Predict', 'Forecasting and anomaly detection for yields, demand and risk.']],
      boxes: ['leaf · healthy', 'cassava mosaic', 'leaf · healthy', 'leaf blight'],
      langs: [['EN', 'Where can I sell my harvest today?'], ['SW', 'Ninaweza kuuza mavuno yangu wapi leo?'], ['FR', 'Où puis-je vendre ma récolte aujourd’hui ?'], ['YO', 'Níbo ni mo ti lè ta ìkórè mi lónìí?']],
      langNote: 'Illustration · multilingual understanding', obs: 'Observed', fc: 'Forecast', predNote: 'Illustration · yield forecasting' },
    prod: { eyebrow: 'Products', title: 'Research, shipped as products.', lead: 'Our models reach people through products we build and operate ourselves, designed for all of Africa and for markets beyond it.', visit: 'Visit', more: 'More from SYNTHI-AI',
      flagship: { sector: 'Agriculture · Flagship', name: "Farm'sToMarket", d: 'A digital platform for agriculture: AI yield prediction, computer vision for crops and livestock, smart logistics, an intelligent marketplace, integrated banking and a real-time commodity exchange.', tags: ['Marketplace', 'AgroBank', 'Faroya'] },
      items: [['Digital health', 'NHDB', 'National Health Digital Backbone: one health record across hospitals, laboratories, pharmacies, insurers and citizens, on sovereign infrastructure.'], ['Travel & housing', 'Heaven', 'Verified furnished rentals for short or long stays. Starting in Cameroon, designed for Africa and beyond. Formerly KamerHeaven.'], ['Document intelligence', 'Ubora-AI', 'Captures, reads and archives the documents of institutions, then writes their data to the databases they choose.'], ['Voice & language', 'Kiliwa AI', 'Speech to text, text to speech, translation and voice agents for African languages.'], ['Transport safety · In development', 'SafeRide', 'An in-cabin evidence unit for taxis, designed for Africa and beyond, with a first pilot planned in Cameroon. Opening a recording takes two keys, held by two organisations.'], ['Education', 'EduGrow AI', 'Personalised curriculums and real-time performance analytics for students and educators.'], ['Food & logistics', 'Ndinga Eats', 'Food delivery connecting urban consumers with restaurants, supermarkets and local vendors.']] },
    ent: { eyebrow: 'SYNTHI-AI for Enterprise', title: 'From pilot to production.', lead: 'Our models, our engineers and our training programmes, working inside your organisation until AI runs in production and delivers results.', cta: 'Talk to our team', cta2: 'How we deploy',
      items: [['Platform', 'SYNTHI-AI Platform', 'Build custom vision, language and prediction models on your own data, deployed in your cloud, on-premise or at the edge.', ['Custom models trained on your data', 'Cloud, on-premise or edge deployment', 'Models that run offline', 'Your data stays under your control'], 'Build with the Platform', 'SYNTHI-AI Platform', '', 2], ['Deployment', 'SYNTHI-AI Deploy', 'Forward-deployed engineers embedded with your teams, from discovery and technical scoping to production rollout.', ['Embedded engineering teams', 'Discovery and technical scoping', 'System design and build', 'Production rollout and monitoring'], 'Deploy with us', 'SYNTHI-AI Deploy', 'New', 5], ['Education', 'SYNTHI-AI Academy', 'Training programmes that make your people fluent in AI, from executives to engineers.', ['AI, robotics and computer vision', 'Executive and team programmes', 'Hands-on workshops and projects', 'Mentoring and certifications'], 'Train your teams', 'SYNTHI-AI Academy', '', 0], ['Advisory', 'NeuroLynx Advisory', 'Strategy for leaders: where AI creates value, what to build first and how to govern it.', ['AI strategy and roadmaps', 'Data architecture and governance', 'Technology stack review', 'Change management'], 'Plan your strategy', 'NeuroLynx Advisory', '', 7]],
      howTitle: 'How we deploy.', howLead: 'A small team of SYNTHI-AI engineers joins yours. We stay until the system runs in production, then hand over what we built.',
      sectors: ['Agriculture', 'Health', 'Financial services', 'Government', 'Telecom', 'Manufacturing', 'Retail & logistics', 'Education'],
      steps: [['Discover', 'We map your processes, your data and the decisions AI should improve.'], ['Design', 'Technical scoping, system design and success metrics agreed with your teams.'], ['Build', 'Models and applications built with your data, inside your environment.'], ['Operate', 'Production rollout, monitoring and handover, with your teams trained to run it.']] },
    resp: { eyebrow: 'Responsibility', title: 'AI that serves the people it touches.',
      items: [{ t: 'Built on local data', d: 'Models trained and evaluated on the contexts where they are used.' }, { t: 'Privacy by design', d: 'Privacy-preserving methods such as federated learning and synthetic data.' }, { t: 'Data sovereignty', d: 'Data stays under the control of the institutions and people who own it.' }, { t: 'Ethics, from an African perspective', d: 'We study and publish on the ethical questions AI raises across diverse cultures and economies.' }] },
    co: { eyebrow: 'Company', title: 'A global AI company, born in Africa.', lead: 'SYNTHI-AI, Inc. is incorporated in Delaware, United States, with its engineering and research team in Douala, Cameroon. Our solutions are meant for the whole African continent, and for countries beyond it.', careersK: 'Careers', careersT: 'Help build what comes next.', careersCta: 'Join us',
      people: [['Vincess Dongmo', 'Founder & CTO', 'Leads AI innovation with 5+ years in machine learning and robotics, across healthcare, agriculture and smart cities.'], ['Fokam Melvin', 'Chief Operating Officer', "Master's in Machine Learning, expert in neural networks and NLP. Oversees operations and delivery."], ['Gaëlle Tamho', 'UI/UX Designer', 'Designs interfaces that bridge complex AI and everyday users.'], ['Kemi Steve Christian', 'Head of Design & Founding Engineer', 'UX/UI and graphic designer.'], ['Michael Johnson', 'Robotics Engineer', 'Autonomous systems, embedded systems and real-time computer vision.']],
      offices: [['United States · HQ', 'Delaware', 'SYNTHI-AI, Inc.', '+1 (202) 555-0100', 'tel:+12025550100', 'America/New_York'], ['Africa · Research & Engineering', 'Douala', 'Douala, Cameroon', '+237 620 207 980', 'tel:+237620207980', 'Africa/Douala']] },
    contact: { title: 'Let’s build the future of intelligence.', b: 'Read our research' },
    news: { title: 'SYNTHI-AI updates', note: 'Research, products and announcements.', ph: 'Email address', btn: 'Subscribe', ok: 'Thank you. Your request has been sent.', fail: 'Your address was not sent. Please write to us:' },
    foot: { tagline: 'An artificial intelligence company. Research, products and enterprise AI, for all of Africa and beyond.', entities: 'Delaware, USA · Douala, Cameroon',
      cols: [['Research', [['SAAR Lab', '#research'], ['Publications', '#publications'], ['Responsibility', '#responsibility']]], ['Products', [["Farm'sToMarket", 'https://www.farmstomarket.io'], ['NHDB', 'https://health.synthi-ai.com'], ['Heaven', 'https://heavenbnb.co'], ['Ubora-AI', 'https://ubora-ai.synthi-ai.com'], ['Kiliwa AI', 'https://kiliwa.synthi-ai.com'], ['SafeRide', 'https://saferide.synthi-ai.com'], ['All products', '#products']]], ['Company', [['About', '#company'], ['Careers', 'mailto:contact@synthi-ai.com?subject=Careers'], ['Enterprise', '#enterprise'], ['Contact', '#contact']]], ['Legal', [['Privacy policy', 'https://synthi-ai.org/privacy/'], ['Terms', 'https://synthi-ai.org/terms/']]]] },
  },
  fr: {
    langSwitch: 'EN', cta: 'Nous contacter',
    nav: [['Studio', '#studio'], ['Produits', '#products'], ['Technologie', '#technology'], ['Entreprises', '#enterprise'], ['SAAR Lab', '#research'], ['Société', '#company']],
    hero: { eyebrow: 'SYNTHI-AI, Inc.', l1: 'Construire l’intelligence', l2: 'du prochain milliard.', lead: 'SYNTHI-AI est une entreprise d’intelligence artificielle. Nous concevons, développons et déployons des IA qui voient, comprennent et prédisent, pensées depuis l’Afrique pour le monde.', a: 'Découvrir SAAR Lab', b: 'Nos produits', newTag: 'Nouveau', newText: 'Voici SAAR Lab, le laboratoire de recherche avancée de SYNTHI-AI.', newCta: 'En savoir plus' },
    studio: { eyebrow: 'SYNTHI-AI Studio', title: 'De l’idée à la production, en quelques semaines.', lead: 'Une équipe resserrée et expérimentée d’ingénieurs, de chercheurs et de designers qui mène un problème de la première discussion jusqu’au modèle en production. C’est ainsi que nous construisons nos produits, et les vôtres.',
      steps: [['01', 'Comprendre', 'Nous cartographions le problème, les données et les personnes qui utiliseront le produit.'], ['02', 'Prototyper', 'Un modèle et une interface fonctionnels devant de vrais utilisateurs, rapidement.'], ['03', 'Déployer', 'Optimisé pour l’edge, la faible bande passante et le mobile.'], ['04', 'Passer à l’échelle', 'MLOps, supervision et itérations à mesure que l’usage grandit.']] },
    film: { caption: 'IA appliquée et vision par ordinateur, de la recherche à la production.' },
    why: { eyebrow: 'Pourquoi SYNTHI-AI', title: 'L’entreprise d’IA conçue pour les marchés à plus forte croissance du monde.', lead: 'La plupart des utilisateurs de demain vivent là où l’IA d’aujourd’hui n’a jamais été pensée pour fonctionner. Nous construisons d’abord pour eux : notre recherche, nos modèles, nos produits.',
      items: [['Local par conception', 'Entraînée là où vivent les données.', 'Des modèles conçus et évalués sur les langues, cultures, cliniques et villes qu’ils servent.', 2], ['Fonctionne partout', 'Une intelligence qui marche hors ligne.', 'Des modèles optimisés pour les téléphones modestes et les réseaux à faible débit.', 5], ['De la recherche au marché', 'Du laboratoire à des millions de mains.', 'La recherche de SAAR Lab est livrée directement dans les produits que nous exploitons.', 4]] },
    latest: { title: 'À la une', all: 'Toutes les publications',
      items: [['Recherche · SAAR Lab', 'Lancement de SAAR Lab : faire progresser l’intelligence par la recherche', 'SAAR Lab', '#research'], ['Recherche', 'Construire des modèles NLP pour les langues africaines peu dotées', 'Langage', '#publications'], ['Produit', "Farm'sToMarket : une plateforme d'IA pour toute la chaîne agricole", "Farm'sToMarket", '#products']] },
    lab: { visit: 'Visiter SAAR Lab', pubs2: 'Dernières recherches', title: 'Faire progresser l’intelligence par la recherche.', lead: 'SAAR Lab est le pôle recherche de SYNTHI-AI. Nous publions nos travaux, partageons jeux de données et modèles, et collaborons avec les universités pour repousser les limites de l’IA là où elle est le plus utile.',
      pillars: [{ n: '01', t: 'Recherche scientifique', d: 'Recherche fondamentale et appliquée en apprentissage automatique, langage et vision.' }, { n: '02', t: 'IA & innovation', d: 'Transformer la recherche en modèles, outils et produits qui fonctionnent dans le monde réel.' }, { n: '03', t: 'Impact global', d: 'Des travaux qui répondent d’abord aux défis africains, puis s’étendent au reste du monde.' }],
      areasTitle: 'Domaines de recherche',
      areas: [['Langage', 'Modèles de langues africaines', 'Traduction, compréhension et génération en swahili, yoruba, haoussa, wolof, lingala et plus.'], ['Vision', 'Vision par ordinateur', 'Détection, segmentation et reconnaissance pour l’agriculture, la santé et les villes.'], ['Efficacité', 'Edge AI', 'Élagage, quantification et distillation pour des modèles hors ligne sur appareils modestes.'], ['Données', 'Données synthétiques', 'Des méthodes génératives contre la rareté des données et les biais, en préservant la vie privée.'], ['Confidentialité', 'Apprentissage fédéré', 'Entraîner entre institutions sans partager de données sensibles.'], ['Santé', 'IA médicale', 'Aide à l’imagerie et mesure sans contact des signes vitaux.']],
      pubTitle: 'Publications & notes', all: 'Tout',
      pubs: [['Févr. 2025', 'Agriculture', 'Comment l’IA transforme l’agriculture en Afrique', 'Article'], ['Janv. 2025', 'Langage', 'Construire des modèles NLP pour les langues africaines peu dotées', 'Article'], ['Janv. 2025', 'Efficacité', 'Edge AI : déployer des modèles avec une faible connectivité', 'Article'], ['Déc. 2024', 'Éthique', 'L’éthique de l’IA : une perspective africaine', 'Article'], ['Déc. 2024', 'Santé', 'Vision par ordinateur pour la santé en Afrique subsaharienne', 'Article'], ['Nov. 2024', 'Villes', 'L’avenir des villes intelligentes sur le continent', 'Article']] },
    tech: { eyebrow: 'Technologie', title: 'Des modèles qui voient, comprennent et prédisent.', lead: 'Trois familles de modèles alimentent tout ce que nous construisons, conçues pour les appareils et réseaux dont les gens disposent.',
      caps: [['Vision', 'Voir', 'Détection et reconnaissance, des maladies des cultures au contrôle qualité.'], ['Langage', 'Comprendre', 'Des modèles pour les langues du continent.'], ['Prédiction', 'Prédire', 'Prévisions et détection d’anomalies : rendements, demande, risque.']],
      boxes: ['feuille · saine', 'mosaïque du manioc', 'feuille · saine', 'brûlure foliaire'],
      langs: [['FR', 'Où puis-je vendre ma récolte aujourd’hui ?'], ['SW', 'Ninaweza kuuza mavuno yangu wapi leo?'], ['EN', 'Where can I sell my harvest today?'], ['YO', 'Níbo ni mo ti lè ta ìkórè mi lónìí?']],
      langNote: 'Illustration · compréhension multilingue', obs: 'Observé', fc: 'Prévision', predNote: 'Illustration · prévision des rendements' },
    prod: { eyebrow: 'Produits', title: 'La recherche, livrée en produits.', lead: 'Nos modèles atteignent les gens à travers des produits que nous concevons et exploitons nous-mêmes, pensés pour toute l’Afrique et pour les marchés au-delà.', visit: 'Visiter', more: 'Aussi chez SYNTHI-AI',
      flagship: { sector: 'Agriculture · Produit phare', name: "Farm'sToMarket", d: 'Une plateforme numérique pour l’agriculture : prédiction des rendements, vision pour les cultures et le bétail, logistique intelligente, marketplace, banque intégrée et bourse en temps réel.', tags: ['Marketplace', 'AgroBank', 'Faroya'] },
      items: [['Santé numérique', 'NHDB', 'National Health Digital Backbone : un seul dossier de santé entre hôpitaux, laboratoires, pharmacies, assureurs et citoyens, sur une infrastructure souveraine.'], ['Voyage & logement', 'Heaven', 'Des logements meublés vérifiés, pour courts ou longs séjours. D’abord au Cameroun, pensé pour l’Afrique et au-delà. Anciennement KamerHeaven.'], ['Intelligence documentaire', 'Ubora-AI', 'Capture, lit et archive les documents des institutions, puis écrit leurs données dans les bases de leur choix.'], ['Voix & langage', 'Kiliwa AI', 'Transcription, synthèse vocale, traduction et agents vocaux pour les langues d’Afrique.'], ['Sécurité des transports · En développement', 'SafeRide', 'Un boîtier de preuve pour les taxis, pensé pour l’Afrique et au-delà, avec un premier pilote prévu au Cameroun. Ouvrir un enregistrement demande deux clés, tenues par deux organisations.'], ['Éducation', 'EduGrow AI', 'Parcours personnalisés et analyse des performances pour élèves et enseignants.'], ['Alimentation & logistique', 'Ndinga Eats', 'La livraison qui relie consommateurs urbains, restaurants, supermarchés et commerçants.']] },
    ent: { eyebrow: 'SYNTHI-AI pour les entreprises', title: 'Du pilote à la production.', lead: 'Nos modèles, nos ingénieurs et nos programmes de formation, au cœur de votre organisation jusqu’à ce que l’IA tourne en production et produise des résultats.', cta: 'Parler à notre équipe', cta2: 'Notre méthode de déploiement',
      items: [['Plateforme', 'SYNTHI-AI Platform', 'Construisez des modèles de vision, de langage et de prédiction sur vos propres données, déployés dans votre cloud, sur site ou en edge.', ['Modèles entraînés sur vos données', 'Cloud, sur site ou edge', 'Des modèles qui fonctionnent hors ligne', 'Vos données restent sous votre contrôle'], 'Construire avec la Platform', 'SYNTHI-AI Platform', '', 2], ['Déploiement', 'SYNTHI-AI Deploy', 'Des ingénieurs déployés au sein de vos équipes, du cadrage technique jusqu’à la mise en production.', ['Équipes d’ingénieurs intégrées', 'Découverte et cadrage technique', 'Conception et développement', 'Mise en production et supervision'], 'Déployer avec nous', 'SYNTHI-AI Deploy', 'Nouveau', 5], ['Formation', 'SYNTHI-AI Academy', 'Des programmes qui rendent vos équipes à l’aise avec l’IA, des dirigeants aux ingénieurs.', ['IA, robotique et vision', 'Programmes dirigeants et équipes', 'Ateliers et projets pratiques', 'Mentorat et certifications'], 'Former vos équipes', 'SYNTHI-AI Academy', '', 0], ['Conseil', 'NeuroLynx Advisory', 'La stratégie pour les dirigeants : où l’IA crée de la valeur, quoi construire d’abord, comment la gouverner.', ['Stratégie et feuilles de route IA', 'Architecture et gouvernance des données', 'Revue de la stack technique', 'Conduite du changement'], 'Bâtir votre stratégie', 'NeuroLynx Advisory', '', 7]],
      howTitle: 'Notre méthode de déploiement.', howLead: 'Une petite équipe d’ingénieurs SYNTHI-AI rejoint la vôtre. Nous restons jusqu’à la mise en production, puis nous vous transmettons tout ce que nous avons construit.',
      sectors: ['Agriculture', 'Santé', 'Services financiers', 'Secteur public', 'Télécoms', 'Industrie', 'Commerce & logistique', 'Éducation'],
      steps: [['Comprendre', 'Nous cartographions vos processus, vos données et les décisions que l’IA doit améliorer.'], ['Concevoir', 'Cadrage technique, architecture et indicateurs de succès validés avec vos équipes.'], ['Construire', 'Modèles et applications développés avec vos données, dans votre environnement.'], ['Opérer', 'Mise en production, supervision et transmission, avec des équipes formées pour l’exploiter.']] },
    resp: { eyebrow: 'Responsabilité', title: 'Une IA au service des personnes qu’elle touche.',
      items: [{ t: 'Fondée sur des données locales', d: 'Des modèles entraînés et évalués dans les contextes où ils sont utilisés.' }, { t: 'Confidentialité dès la conception', d: 'Apprentissage fédéré et données synthétiques pour protéger la vie privée.' }, { t: 'Souveraineté des données', d: 'Les données restent sous le contrôle des institutions et des personnes qui les possèdent.' }, { t: 'L’éthique, d’un point de vue africain', d: 'Nous étudions et publions sur les questions éthiques que pose l’IA.' }] },
    co: { eyebrow: 'Société', title: 'Une entreprise d’IA mondiale, née en Afrique.', lead: 'SYNTHI-AI, Inc. est immatriculée dans le Delaware, aux États-Unis, avec son équipe de recherche et d’ingénierie à Douala, au Cameroun. Nos solutions s’adressent à toute l’Afrique, et aux pays au-delà.', careersK: 'Carrières', careersT: 'Construisez avec nous la suite.', careersCta: 'Nous rejoindre',
      people: [['Vincess Dongmo', 'Fondateur & CTO', 'Pilote l’innovation en IA, plus de 5 ans en machine learning et robotique, en santé, agriculture et villes intelligentes.'], ['Fokam Melvin', 'Directeur des opérations', 'Master en machine learning, expert en réseaux de neurones et NLP. Supervise les opérations.'], ['Gaëlle Tamho', 'Designer UI/UX', 'Conçoit des interfaces qui rapprochent l’IA des utilisateurs.'], ['Kemi Steve Christian', 'Head of Design & ingénieur fondateur', 'Designer UX/UI et graphique.'], ['Michael Johnson', 'Ingénieur robotique', 'Systèmes autonomes, embarqués et vision temps réel.']],
      offices: [['États-Unis · Siège', 'Delaware', 'SYNTHI-AI, Inc.', '+1 (202) 555-0100', 'tel:+12025550100', 'America/New_York'], ['Afrique · Recherche & ingénierie', 'Douala', 'Douala, Cameroun', '+237 620 207 980', 'tel:+237620207980', 'Africa/Douala']] },
    contact: { title: 'Construisons l’avenir de l’intelligence.', b: 'Lire nos recherches' },
    news: { title: 'Les actualités SYNTHI-AI', note: 'Recherche, produits et annonces.', ph: 'Adresse e-mail', btn: 'S’abonner', ok: 'Merci, votre demande est envoyée.', fail: 'Votre adresse n’est pas partie. Écrivez-nous :' },
    foot: { tagline: 'Une entreprise d’intelligence artificielle. Recherche, produits et IA pour les entreprises, pour toute l’Afrique et au-delà.', entities: 'Delaware, USA · Douala, Cameroun',
      cols: [['Recherche', [['SAAR Lab', '#research'], ['Publications', '#publications'], ['Responsabilité', '#responsibility']]], ['Produits', [["Farm'sToMarket", 'https://www.farmstomarket.io'], ['NHDB', 'https://health.synthi-ai.com'], ['Heaven', 'https://heavenbnb.co'], ['Ubora-AI', 'https://ubora-ai.synthi-ai.com'], ['Kiliwa AI', 'https://kiliwa.synthi-ai.com'], ['SafeRide', 'https://saferide.synthi-ai.com'], ['Tous les produits', '#products']]], ['Société', [['À propos', '#company'], ['Carrières', 'mailto:contact@synthi-ai.com?subject=Carrieres'], ['Entreprises', '#enterprise'], ['Contact', '#contact']]], ['Légal', [['Confidentialité', 'https://synthi-ai.org/privacy/'], ['Conditions', 'https://synthi-ai.org/terms/']]]] },
  },
};
