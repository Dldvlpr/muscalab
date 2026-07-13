// Contenu du site — centralisé pour faciliter la maintenance.

export const projects = [
  {
    n: 'N°01',
    name: 'Morpho',
    to: { name: 'morpho' },
    desc: 'Art génératif & expérimentations visuelles algorithmiques.',
    tags: ['Canvas', 'WebGL'],
    preview: 'dots',
    area: '1 / 1 / 3 / 2',
  },
  {
    n: 'N°02',
    name: 'Synapse',
    to: { name: 'morpho' },
    desc: 'Visualisations de données interactives & tableaux de bord expérimentaux.',
    tags: ['D3.js', 'Vue.js'],
    preview: 'stream',
    area: '1 / 2 / 2 / 3',
  },
  {
    n: 'N°03',
    name: 'Vortex',
    to: { name: 'morpho' },
    desc: 'Expériences 3D & shaders en temps réel.',
    tags: ['Three.js', 'WebGPU'],
    preview: 'spin',
    area: '2 / 2 / 3 / 3',
  },
  {
    n: 'N°04',
    name: 'Filament',
    to: { name: 'morpho' },
    desc: 'Typographie variable, animations CSS & mise en page expérimentale.',
    tags: ['CSS', 'Motion'],
    preview: 'glyph',
    area: '3 / 1 / 4 / 3',
  },
]

export const stack = [
  'Symfony', 'Vue.js', 'Three.js', 'PHP', 'PostgreSQL', 'MySQL', 'Docker',
]

export const stackDetail = [
  { label: 'Front', value: 'Vue.js, Three.js' },
  { label: 'Back', value: 'Symfony, PHP' },
  { label: 'Données', value: 'PostgreSQL, MySQL' },
  { label: 'Ops', value: 'Docker' },
]

export const journal = [
  { date: '12.06.26', slug: 'sur-quoi-je-travaille', title: 'Sur quoi je travaille en ce moment' },
  { date: '28.05.26', slug: 'experiences-shaders', title: 'Nouvelles expériences avec les shaders' },
  { date: '15.05.26', slug: 'design-generatif', title: 'Réflexions sur le design génératif' },
]

export const articles = {
  'sur-quoi-je-travaille': {
    date: '12.06.26',
    readingTime: '4 min de lecture',
    title: 'Sur quoi je travaille en ce moment',
    tags: ['labo', 'webgl', 'humeur'],
    paragraphs: [
      "Le lab tourne à plein régime ces dernières semaines. Entre la réécriture du moteur de particules de Morpho et les premiers tests WebGPU pour Vortex, les nuits sont courtes — mais les résultats commencent enfin à ressembler à quelque chose.",
      "Côté Synapse, j'expérimente une nouvelle approche pour les transitions entre vues de données : plutôt que d'interpoler les positions, j'interpole les structures. C'est plus coûteux, mais le résultat est étrangement organique — comme si les graphiques respiraient.",
    ],
    quote: "Un laboratoire n'est pas un endroit où l'on réussit. C'est un endroit où l'on essaie.",
    figureCaption: 'Morpho v0.3 — 200 000 particules en temps réel',
    figureLabel: 'capture — moteur de particules',
    outro:
      "Prochaine étape : ouvrir certaines expériences aux contributions. L'idée d'un lab, après tout, c'est aussi de partager les protocoles — pas seulement les résultats. Si tout va bien, les premiers dépôts publics arrivent cet été.",
    signature: '— Musca',
  },
}
