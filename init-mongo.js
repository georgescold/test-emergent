// MongoDB initialization script for FlashIA Portfolio

// Switch to the portfolio database
db = db.getSiblingDB('flashia_portfolio');

// Create collections and indexes
db.createCollection('portfolio_items');
db.createCollection('contact_messages');
db.createCollection('testimonials');
db.createCollection('services');

// Create indexes for better performance
db.portfolio_items.createIndex({ "category": 1 });
db.portfolio_items.createIndex({ "created_at": -1 });
db.contact_messages.createIndex({ "created_at": -1 });
db.contact_messages.createIndex({ "email": 1 });

// Insert initial portfolio data
db.portfolio_items.insertMany([
  {
    title: "Coucher de soleil côtier",
    description: "Paysage maritime avec phare au coucher du soleil, technique mixte traditionnelle et numérique",
    image_url: "https://customer-assets.emergentagent.com/job_mes-creations/artifacts/n6gq1hmj_Gemini_Generated_Image_953yj953yj953yj9.png",
    category: "Paysages",
    technique: "Dessin à la main + Retouche Nano Banana",
    price: 60,
    created_at: new Date(),
    featured: true
  },
  {
    title: "Vallée dorée",
    description: "Coucher de soleil en montagne avec rivière serpentine, jeu de lumières naturelles",
    image_url: "https://customer-assets.emergentagent.com/job_mes-creations/artifacts/2o0sed5g_Gemini_Generated_Image_fc45rafc45rafc45.png",
    category: "Paysages",
    technique: "Dessin à la main + Retouche Nano Banana",
    price: 60,
    created_at: new Date(),
    featured: true
  },
  {
    title: "Forêt mystique",
    description: "Sentier forestier baigné de lumière dorée, ambiance féerique et contemplative",
    image_url: "https://customer-assets.emergentagent.com/job_mes-creations/artifacts/hktnxkw6_Gemini_Generated_Image_srjnjnsrjnjnsrjn.png",
    category: "Paysages",
    technique: "Dessin à la main + Retouche Nano Banana",
    price: 60,
    created_at: new Date(),
    featured: false
  },
  {
    title: "Canyon flamboyant",
    description: "Canyon au coucher du soleil avec rivière, maîtrise des roches et reflets",
    image_url: "https://customer-assets.emergentagent.com/job_mes-creations/artifacts/sjeffuzy_Gemini_Generated_Image_xe435pxe43.png",
    category: "Paysages",
    technique: "Dessin à la main + Retouche Nano Banana",
    price: 60,
    created_at: new Date(),
    featured: false
  },
  {
    title: "Portrait nature",
    description: "Portrait d'homme dans un cadre naturel chaleureux, technique de portrait réaliste",
    image_url: "https://customer-assets.emergentagent.com/job_mes-creations/artifacts/cxu8k4oa_portrait.png",
    category: "Portraits",
    technique: "Dessin à la main + Retouche Nano Banana",
    price: 60,
    created_at: new Date(),
    featured: true
  }
]);

// Insert testimonials
db.testimonials.insertMany([
  {
    name: "Cécile",
    text: "J'adore les dessins que FlashIA m'a réalisés ! Je les ai tous affichés dans ma chambre, ils apportent une ambiance si chaleureuse et apaisante.",
    rating: 5,
    featured: true,
    created_at: new Date()
  },
  {
    name: "Luc",
    text: "J'ai commandé un dessin pour décorer les murs de mon bureau. La qualité est exceptionnelle, c'est exactement ce que je recherchais pour créer une atmosphère inspirante.",
    rating: 5,
    featured: true,
    created_at: new Date()
  }
]);

// Insert services
db.services.insertMany([
  {
    title: "Portraits personnalisés",
    description: "Créations de portraits uniques réalisés entièrement à la main avec finitions numériques",
    price: 60,
    features: ["Dessin à la main", "Retouches Nano Banana", "Format haute qualité", "Délai 7-10 jours"],
    active: true,
    created_at: new Date()
  },
  {
    title: "Illustrations sur mesure",
    description: "Illustrations personnalisées pour tous vos projets créatifs et décoratifs",
    price: 60,
    features: ["Technique artisanale", "Style unique", "Couleurs vibrantes", "Support durable"],
    active: true,
    created_at: new Date()
  }
]);

print('FlashIA Portfolio database initialized successfully!');