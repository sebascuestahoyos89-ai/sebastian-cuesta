import type { ResearchId } from "./research";
import type { Lang } from "./site";
type ResearchPageCopy = {
  methods: string;
  related: string;
  applied: string;
  industrialTitle: string;
  industrialDescription: string;
  industrialMethods: string[];
  currentTitle: string;
  currentDescription: string;
  areas: { id: ResearchId; description: string; methods: string[] }[];
};
export const researchPage: Record<Lang, ResearchPageCopy> = {
  en: {
    methods: "Methods & Technical Expertise",
    related: "Explore Related Publications",
    applied: "Applied & Industrial Expertise",
    industrialTitle: "Analytical & Pharmaceutical R&D",
    industrialDescription:
      "Combine analytical chemistry and pharmaceutical R&D expertise to support drug formulation development, analytical method validation, process optimisation, and technology transfer from laboratory development to pharmaceutical manufacturing.",
    industrialMethods: [
      "Pharmaceutical formulation development and optimisation",
      "Analytical method development and validation",
      "Pharmaceutical process development, scale-up and technology transfer",
      "Quality control, GxP practices and ICH/USP regulatory guidelines",
    ],
    currentTitle: "Mycobacterial Nutrient Acquisition",
    currentDescription:
      "My current research at the University of Manchester combines chemical biology and biochemical approaches to investigate how Mycobacterium tuberculosis acquires and utilises essential nutrients. I aim to understand which nutrients the bacterium relies on and how membrane proteins recognise and transport them at the molecular level. Understanding these processes could provide valuable insights into its biology and reveal potential vulnerabilities for future anti-tuberculosis strategies.",
    areas: [
      {
        id: "biocatalysis",
        description:
          "Explore how enzymes assemble complex natural products and how their catalytic properties can be harnessed to develop selective routes to biologically active molecules.",
        methods: [
          "Protein expression and purification",
          "Enzyme characterisation, mutagenesis, and activity assays",
          "Substrate specificity and scope profiling",
          "Biosynthetic pathway analysis",
          "Structural analysis and molecular modelling",
        ],
      },
      {
        id: "computational",
        description:
          "Combine computational approaches to investigate molecular interactions, predict chemical properties, and prioritise promising compounds, helping guide experimental research and early-stage drug discovery.",
        methods: [
          "Molecular docking and virtual screening",
          "Molecular dynamics simulations",
          "QSAR modelling and molecular descriptor analysis",
          "Machine learning and ensemble modelling",
          "Predictive model development and validation",
        ],
      },
      {
        id: "mechanisms",
        description:
          "Investigate how molecular structure and electronic properties influence reaction mechanisms, chemical reactivity and selectivity to understand chemical transformations at a molecular level.",
        methods: [
          "Density Functional Theory (DFT)",
          "Quantum chemical calculations",
          "Reaction pathway and energy barrier analysis",
          "Transition-state calculations and characterisation",
          "Electronic structure and reactivity descriptors",
          "Structure–reactivity relationships",
        ],
      },
      {
        id: "antimicrobial",
        description:
          "Explore anti-infective compounds and biological processes relevant to infectious diseases through computational and experimental approaches.",
        methods: [
          "Antimicrobial peptide characterisation",
          "Membrane protein expression, purification and biochemical characterisation",
          "Membrane transporter function and substrate recognition",
          "Structure–activity relationship analysis",
          "Molecular docking and molecular dynamics simulations",
        ],
      },
    ],
  },
  es: {
    methods: "Métodos y experiencia técnica",
    related: "Explorar publicaciones relacionadas",
    applied: "Experiencia aplicada e industrial",
    industrialTitle: "Química analítica e I+D farmacéutica",
    industrialDescription:
      "Combino experiencia en química analítica e I+D farmacéutica para apoyar el desarrollo de formulaciones, la validación de métodos analíticos, la optimización de procesos y la transferencia tecnológica desde el desarrollo en laboratorio hasta la fabricación farmacéutica.",
    industrialMethods: [
      "Desarrollo y optimización de formulaciones farmacéuticas",
      "Desarrollo y validación de métodos analíticos",
      "Desarrollo de procesos farmacéuticos, escalado y transferencia tecnológica",
      "Control de calidad, prácticas GxP y directrices regulatorias ICH/USP",
    ],
    currentTitle: "Adquisición de nutrientes en micobacterias",
    currentDescription:
      "Mi investigación actual en la Universidad de Manchester combina biología química y enfoques bioquímicos para estudiar cómo Mycobacterium tuberculosis adquiere y utiliza nutrientes esenciales. Mi objetivo es comprender de qué nutrientes depende la bacteria y cómo las proteínas de membrana los reconocen y transportan a nivel molecular. Comprender estos procesos podría aportar información valiosa sobre su biología y revelar posibles vulnerabilidades para futuras estrategias contra la tuberculosis.",
    areas: [
      {
        id: "biocatalysis",
        description:
          "Exploro cómo las enzimas ensamblan productos naturales complejos y cómo sus propiedades catalíticas pueden aprovecharse para desarrollar rutas selectivas hacia moléculas biológicamente activas.",
        methods: [
          "Expresión y purificación de proteínas",
          "Caracterización de enzimas, mutagénesis y ensayos de actividad",
          "Análisis de especificidad y alcance de sustratos",
          "Análisis de rutas biosintéticas",
          "Análisis estructural y modelado molecular",
        ],
      },
      {
        id: "computational",
        description:
          "Combino enfoques computacionales para investigar interacciones moleculares, predecir propiedades químicas y priorizar compuestos prometedores, contribuyendo a orientar la investigación experimental y las etapas iniciales del descubrimiento de fármacos.",
        methods: [
          "Acoplamiento molecular y cribado virtual",
          "Simulaciones de dinámica molecular",
          "Modelado QSAR y análisis de descriptores moleculares",
          "Aprendizaje automático y modelos de conjunto",
          "Desarrollo y validación de modelos predictivos",
        ],
      },
      {
        id: "mechanisms",
        description:
          "Investigo cómo la estructura molecular y las propiedades electrónicas influyen en los mecanismos de reacción, la reactividad química y la selectividad para comprender las transformaciones químicas a nivel molecular.",
        methods: [
          "Teoría del funcional de la densidad (DFT)",
          "Cálculos de química cuántica",
          "Análisis de rutas de reacción y barreras energéticas",
          "Cálculos y caracterización de estados de transición",
          "Descriptores de estructura electrónica y reactividad",
          "Relaciones estructura–reactividad",
        ],
      },
      {
        id: "antimicrobial",
        description:
          "Exploro compuestos antiinfecciosos y procesos biológicos relevantes para las enfermedades infecciosas mediante enfoques computacionales y experimentales.",
        methods: [
          "Caracterización de péptidos antimicrobianos",
          "Expresión, purificación y caracterización bioquímica de proteínas de membrana",
          "Función de transportadores de membrana y reconocimiento de sustratos",
          "Análisis de relaciones estructura–actividad",
          "Acoplamiento molecular y simulaciones de dinámica molecular",
        ],
      },
    ],
  },
};
