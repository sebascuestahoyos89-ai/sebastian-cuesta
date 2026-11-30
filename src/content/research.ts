import type { Lang } from "./site";

export type ResearchId = "biocatalysis" | "computational" | "mechanisms" | "antimicrobial";
export const researchIds: ResearchId[] = [
  "biocatalysis",
  "computational",
  "mechanisms",
  "antimicrobial",
];
export const researchAreas = {
  en: [
    {
      id: "biocatalysis",
      icon: "FlaskConical",
      title: "Enzyme Discovery, Biocatalysis & Natural Product Biosynthesis",
      text: "Discovering, characterising and engineering enzymes to understand biosynthetic pathways and develop selective routes to biologically active molecules.",
      keywords: [
        "Enzyme discovery",
        "Biocatalysis",
        "Enzyme engineering",
        "Natural product biosynthesis",
        "Enzymatic cascades",
      ],
      question:
        "How can enzymes reveal biosynthetic pathways and enable selective routes to complex molecules?",
      finding:
        "Published work reconstructed pathways to β-lactone-containing peptides in vitro and used enzyme cascades to access analogues. This connects experimentally established enzymology with opportunities for selective synthesis.",
      collaboration:
        "Enzyme discovery, substrate-scope characterisation and the design of selective biocatalytic transformations.",
      project: 0,
    },
    {
      id: "computational",
      icon: "Cpu",
      title: "Computational Chemistry & AI-Guided Drug Discovery",
      text: "Combining molecular modelling, molecular dynamics, quantum chemistry and machine learning to investigate molecular interactions, predict chemical properties and support therapeutic discovery.",
      keywords: [
        "Molecular docking",
        "Molecular dynamics",
        "Machine learning",
        "QSAR",
        "Drug discovery",
      ],
      question:
        "How can molecular models and validated predictions guide chemical design and experimental priorities?",
      finding:
        "ElectroPredictor combines molecular descriptors and ensemble learning to predict Mayr’s electrophilicity. Related discovery studies use docking and simulations to prioritise candidates; computational predictions require experimental validation.",
      collaboration:
        "Molecular simulation, QSAR, model evaluation and compound prioritisation for early discovery.",
      project: 1,
    },
    {
      id: "mechanisms",
      icon: "Atom",
      title: "Molecular Mechanisms & Chemical Reactivity",
      text: "Investigating how molecular structure and electronic properties influence chemical reactions, molecular mechanisms, selectivity and biological function.",
      keywords: [
        "DFT",
        "Quantum chemistry",
        "Reaction mechanisms",
        "Structure–reactivity relationships",
        "Selectivity",
      ],
      question:
        "Which structural and electronic features control a reaction pathway and its selectivity?",
      finding:
        "A computational study of intramolecularly assisted amide cleavage compared possible mechanisms and analysed the favoured reaction pathway. This work offers a theoretical interpretation of reactivity rather than a new experimental demonstration.",
      collaboration:
        "Reaction-pathway analysis, transition-state calculations and interpretation of structure–reactivity relationships.",
      project: 2,
    },
    {
      id: "antimicrobial",
      icon: "Dna",
      title: "Antimicrobial & Anti-infective Discovery",
      text: "Exploring antimicrobial peptides, anti-infective compounds and biological processes relevant to infectious diseases through computational and experimental approaches.",
      keywords: [
        "Antimicrobial peptides",
        "Anti-infective discovery",
        "Antiparasitic compounds",
        "Antimicrobial drug discovery",
        "Chemical biology",
      ],
      question:
        "How can peptide chemistry and molecular modelling inform the discovery and characterisation of anti-infective leads?",
      finding:
        "The cruzioseptin study identified and synthesised frog-derived peptides and tested antimicrobial and haemolytic activity. Computational analysis supported membrane-interaction hypotheses; these findings do not establish clinical efficacy.",
      collaboration:
        "Peptide characterisation, computational assessment and collaborative experimental investigation of anti-infective leads.",
      project: -1,
    },
  ],
  es: [
    {
      id: "biocatalysis",
      icon: "FlaskConical",
      title: "Descubrimiento de Enzimas, Biocatálisis y Biosíntesis de Productos Naturales",
      text: "Descubrimiento, caracterización e ingeniería de enzimas para comprender rutas biosintéticas y desarrollar vías selectivas hacia moléculas biológicamente activas.",
      keywords: [
        "Descubrimiento de enzimas",
        "Biocatálisis",
        "Ingeniería de enzimas",
        "Biosíntesis de productos naturales",
        "Cascadas enzimáticas",
      ],
      question:
        "¿Cómo pueden las enzimas revelar rutas biosintéticas y facilitar vías selectivas hacia moléculas complejas?",
      finding:
        "El trabajo publicado reconstruyó in vitro rutas hacia péptidos con grupos β-lactona y empleó cascadas enzimáticas para obtener análogos. Conecta la enzimología demostrada experimentalmente con oportunidades de síntesis selectiva.",
      collaboration:
        "Descubrimiento de enzimas, caracterización de sustratos y diseño de transformaciones biocatalíticas selectivas.",
      project: 0,
    },
    {
      id: "computational",
      icon: "Cpu",
      title: "Química Computacional y Descubrimiento de Fármacos Guiado por IA",
      text: "Combinación de modelado molecular, dinámica molecular, química cuántica y aprendizaje automático para investigar interacciones moleculares, predecir propiedades químicas y apoyar el descubrimiento terapéutico.",
      keywords: [
        "Acoplamiento molecular",
        "Dinámica molecular",
        "Aprendizaje automático",
        "QSAR",
        "Descubrimiento de fármacos",
      ],
      question:
        "¿Cómo pueden los modelos moleculares y las predicciones validadas orientar el diseño químico y las prioridades experimentales?",
      finding:
        "ElectroPredictor combina descriptores moleculares y aprendizaje por conjuntos para predecir la electrofilicidad de Mayr. Otros estudios emplean acoplamiento y simulaciones para priorizar candidatos; las predicciones computacionales requieren validación experimental.",
      collaboration:
        "Simulación molecular, QSAR, evaluación de modelos y priorización de compuestos en etapas tempranas.",
      project: 1,
    },
    {
      id: "mechanisms",
      icon: "Atom",
      title: "Mecanismos Moleculares y Reactividad Química",
      text: "Investigación de cómo la estructura molecular y las propiedades electrónicas influyen en las reacciones químicas, los mecanismos moleculares, la selectividad y la función biológica.",
      keywords: [
        "DFT",
        "Química cuántica",
        "Mecanismos de reacción",
        "Relaciones estructura–reactividad",
        "Selectividad",
      ],
      question:
        "¿Qué características estructurales y electrónicas controlan una ruta de reacción y su selectividad?",
      finding:
        "Un estudio computacional de la ruptura de enlaces amida asistida intramolecularmente comparó posibles mecanismos y analizó la ruta más favorable. Aporta una interpretación teórica de la reactividad, sin constituir una nueva demostración experimental.",
      collaboration:
        "Análisis de rutas de reacción, cálculos de estados de transición e interpretación de relaciones estructura–reactividad.",
      project: 2,
    },
    {
      id: "antimicrobial",
      icon: "Dna",
      title: "Descubrimiento de Antimicrobianos y Antiinfecciosos",
      text: "Exploración de péptidos antimicrobianos, compuestos antiinfecciosos y procesos biológicos relevantes para enfermedades infecciosas mediante enfoques computacionales y experimentales.",
      keywords: [
        "Péptidos antimicrobianos",
        "Descubrimiento de antiinfecciosos",
        "Compuestos antiparasitarios",
        "Descubrimiento de fármacos antimicrobianos",
        "Biología química",
      ],
      question:
        "¿Cómo pueden la química de péptidos y el modelado molecular orientar el descubrimiento y la caracterización de candidatos antiinfecciosos?",
      finding:
        "El estudio de cruzioseptinas identificó y sintetizó péptidos de ranas y evaluó su actividad antimicrobiana y hemolítica. El análisis computacional respaldó hipótesis de interacción con membranas; estos resultados no demuestran eficacia clínica.",
      collaboration:
        "Caracterización de péptidos, evaluación computacional e investigación experimental colaborativa de candidatos antiinfecciosos.",
      project: -1,
    },
  ],
} as const;

export const architecture = {
  en: {
    nav: ["Home", "About", "Research", "Publications", "Collaborate"],
    selected: "Selected Publications",
    allPublications: "View All Publications",
    research: "Research & Scientific Expertise",
    researchIntro: [
      "My research combines experimental chemical biology, computational chemistry and pharmaceutical sciences to investigate molecular mechanisms, discover and characterise enzymes, and advance the discovery of biologically active molecules.",
      "By integrating experimental and computational approaches, I explore fundamental scientific questions with applications in biocatalysis, natural product biosynthesis and therapeutic discovery.",
    ],
    search: "Search title, author or keyword",
    sort: "Sort by year",
    newest: "Newest first",
    oldest: "Oldest first",
    clear: "Clear filters",
    all: "All research areas",
    count: "publications",
    empty: "No publications match these filters.",
    abstract: "Read official abstract",
    publication: "View publication",
    summary: "Research summary",
    focus: "Research focus & scientific question",
    findings: "Representative contribution",
    methods: "Methods & technical capabilities",
    related: "Related publications",
    opportunities: "Collaboration opportunities",
    current: "Current Research",
    technical: "Technical Expertise",
    catalogue: "Publication catalogue",
    catalogueIntro: "Explore scientific publications across four overlapping research areas.",
    catalogueNote:
      "Original titles are retained. Summaries explain the research in plain language; the linked official records provide abstracts and full bibliographic details.",
    any: "Selected areas are combined: papers matching any selected area are shown.",
  },
  es: {
    nav: ["Inicio", "Acerca de", "Investigación", "Publicaciones", "Colaborar"],
    selected: "Publicaciones seleccionadas",
    allPublications: "Ver todas las publicaciones",
    research: "Investigación y experiencia científica",
    researchIntro: [
      "Mi investigación combina biología química experimental, química computacional y ciencias farmacéuticas para estudiar mecanismos moleculares, descubrir y caracterizar enzimas, y contribuir al descubrimiento de moléculas biológicamente activas.",
      "Mediante la integración de enfoques experimentales y computacionales, investigo cuestiones científicas fundamentales con aplicaciones en biocatálisis, biosíntesis de productos naturales y descubrimiento de agentes terapéuticos.",
    ],
    search: "Buscar por título, autor o palabra clave",
    sort: "Ordenar por año",
    newest: "Más recientes primero",
    oldest: "Más antiguas primero",
    clear: "Borrar filtros",
    all: "Todas las áreas",
    count: "publicaciones",
    empty: "Ninguna publicación coincide con los filtros.",
    abstract: "Leer resumen oficial",
    publication: "Ver publicación",
    summary: "Síntesis de la investigación",
    focus: "Enfoque y pregunta científica",
    findings: "Contribución representativa",
    methods: "Métodos y capacidades técnicas",
    related: "Publicaciones relacionadas",
    opportunities: "Oportunidades de colaboración",
    current: "Investigación actual",
    technical: "Experiencia técnica",
    catalogue: "Catálogo de publicaciones",
    catalogueIntro:
      "Explora publicaciones científicas en cuatro áreas de investigación que se complementan.",
    catalogueNote:
      "Se conservan los títulos originales. Las síntesis explican la investigación en lenguaje accesible; los registros oficiales enlazados ofrecen los resúmenes y los datos bibliográficos completos.",
    any: "Se muestran los artículos que coinciden con cualquiera de las áreas seleccionadas.",
  },
} satisfies Record<Lang, Record<string, string | readonly string[]>>;
