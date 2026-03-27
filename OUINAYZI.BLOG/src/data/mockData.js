export const initialArticles = [
  {
    id: 1,
    title: "The Birth of a Star: Understanding Nebulae",
    excerpt: "Deep within the vast clouds of dust and gas, the magic of stellar creation begins. Learn about the forces that ignite a new star.",
    content: "Full content here...",
    author: "Dr. Stella Horizon",
    date: "March 20, 2026",
    type: "article",
    likes: 142,
    dislikes: 3,
    comments: [
      { id: 101, user: "AstroFan99", text: "Fascinating read! I always wondered how protostars form.", date: "March 21, 2026" }
    ]
  },
  {
    id: 2,
    title: "Navigating the Night Sky: A Beginner's Guide",
    excerpt: "You don't need an expensive telescope to enjoy astronomy. Here is how to navigate the constellations using just your eyes.",
    content: "Full content here...",
    author: "Orion Gazer",
    date: "March 22, 2026",
    type: "article",
    likes: 89,
    dislikes: 1,
    comments: []
  }
];

export const initialAstrophotos = [
  {
    id: 3,
    title: "The Orion Nebula (M42)",
    description: "Equipment: Sky-Watcher HEQ5, ZWO ASI533MC Pro, Redcat 51.\nExposure: 4 hours total integration (120x120s).\nProcessing: Stacked in DeepSkyStacker, processed in PixInsight (DBE, Color Calibration, NoiseXTerminator, Histogram Transformation). My best shot of M42 so far!",
    author: "CosmicCapture",
    date: "March 24, 2026",
    type: "astrophoto",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1000",
    likes: 304,
    dislikes: 2,
    comments: [
      { id: 102, user: "NebulaNut", text: "Stunning colors! The dust lanes are so clear.", date: "March 25, 2026" }
    ]
  },
  {
    id: 4,
    title: "Andromeda Galaxy (M31)",
    description: "Equipment: Star Adventurer GTi, Canon EOS 60D (modified), Rokinon 135mm f/2.\nExposure: 2 hours total (60x120s at f/2.8).\nProcessing: SiriL and Photoshop. Captured from a Bortle 4 zone.",
    author: "GalacticLens",
    date: "March 25, 2026",
    type: "astrophoto",
    imageUrl: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=1000",
    likes: 215,
    dislikes: 0,
    comments: []
  }
];
