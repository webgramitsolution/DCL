export const company = "Dr. Chatterjees Laboratories";
export const pages = [
  [
    "",
    "Home",
    "Engineering the Forces That Shape Life.",
    "We turn original research into biodevices that use physical forces to study life.",
  ],
  [
    "about",
    "About DCL",
    "About DCL",
    "Dr. Chatterjees Laboratories is a research-based biotechnology start-up exploring how gravity and flow shape life.",
  ],
  [
    "research",
    "Research & Innovation",
    "Research & Innovation",
    "Explore how gravity and flow inform our work in cell biology, tissue engineering and biotechnology.",
  ],
  [
    "technologies",
    "Our Technologies",
    "Our Technologies",
    "Explore our work in simulated microgravity, fluid dynamics, red blood cell storage and avian development.",
  ],
  [
    "gravisolutions",
    "DCL Gravisolutions",
    "Bringing Space into the Laboratory.",
    "A two-axis 3D clinostat for studying the effects of simulated microgravity on Earth.",
  ],
  [
    "fluidics",
    "DCL Fluidics",
    "Understanding Life Through the Science of Flow.",
    "A parallel plate flow chamber for studying how cells respond to fluid shear stress.",
  ],
  [
    "blood-storage",
    "DCL Blood Storage Solution",
    "Rethinking the Science of Blood Preservation.",
    "Research into storage lesions and the quality and shelf life of stored red blood cells.",
  ],
  [
    "avian",
    "DCL Avian",
    "Discovering the Science of Early Life.",
    "Monitoring four physical parameters simultaneously during avian embryonic development.",
  ],
  [
    "team",
    "Our Team",
    "Our Team",
    "Meet the people behind our research in engineering, space biology and pharmaceutical science.",
  ],
  [
    "contact",
    "Contact",
    "Contact Us",
    "Get in touch with DCL about research collaboration, technology development or a general inquiry.",
  ],
];
export const url = (i: number) => "/" + pages[i][0];
export const platforms = [4, 5, 6, 7];
export const topics = [
  "Cancer research",
  "Stem cell research",
  "Tissue engineering",
  "Drug discovery",
  "Astrobiology",
  "Cell therapy",
  "Protein structural analysis",
  "Embryology",
];
export const details = [
  [
    "What is microgravity?",
    "Microgravity describes conditions in which objects experience apparent weightlessness. Gravity still acts. DCL Gravisolutions uses a tabletop 3D clinostat to simulate aspects of this environment in an Earth-based laboratory.",
    "The 3D clinostat principle",
    "Gravity has both magnitude and direction. The clinostat rotates a sample about two axes, continually changing the direction of gravity relative to the sample. DCL reports a time-averaged gravity vector with a magnitude of approximately 10⁻³ g at the centre of the device.",
    "Research applications",
    topics,
    "Cell and tissue culture",
    "Researchers study how reduced settling affects the way cells come together to form three-dimensional tissue specimens. In tissue engineering, areas of interest include cartilage and cardiac muscle. Bioreactors provide the conditions and physiological signals that support tissue development. Researchers also study how nutrients reach the cells and how waste products move away.",
  ],
  [
    "How flow shapes blood vessels",
    "As blood flows through a vessel, it exerts a force along the surface of the cells lining the vessel. This force, called fluid shear stress, influences arterial tone and how blood vessels change their structure over time.",
    "Parallel plate flow chamber",
    "Tracking individual cells or groups of cells as flow changes can be challenging in a routine cell biology laboratory. DCL Fluidics uses a parallel plate flow chamber to vary shear stress across a single layer of cells. Researchers can use the chamber to investigate how endothelial cells, or other cells of interest, respond to changes in flow.",
    "Areas of investigation",
    [
      "Endothelial activation",
      "Vascular remodelling",
      "Arterial tone",
      "Cellular dynamics",
    ],
    "Why study shear stress?",
    "Researchers study how shear stress affects the endothelium, the lining of blood vessels. This work explores links between blood flow and conditions such as atherosclerosis, aneurysms, widening beyond a narrowed vessel and arteriovenous malformations.",
  ],
  [
    "Why red blood cell storage matters",
    "Red blood cells, also called erythrocytes, carry oxygen to tissues. Blood banks rely on volunteer donors to meet the needs of patients receiving trauma care, critical care or surgery. Preserving donated cells helps maintain that supply.",
    "What is a storage lesion?",
    "With a preservative solution such as saline–adenine–glucose–mannitol (SAG-M), some red cell preparations can be refrigerated for up to 42 days after collection. The cells can still undergo physical damage and biochemical changes. Researchers call these cumulative changes the storage lesion.",
    "Research priorities",
    ["Cell quality", "Physical damage", "Biochemical changes", "Shelf life"],
    "The research goal",
    "DCL aims to improve the quality and shelf life of stored red blood cells and reduce the impact of storage lesions. Our research focuses on approaches that are environmentally responsible, affordable and practical for blood banks.",
  ],
  [
    "The avian egg as a model for development",
    "Networks of signals guide the development of an embryo. An avian egg provides a model for studying this process at successive stages, from the perspective of both fundamental biology and poultry research. DCL Avian focuses on physical signals that help researchers assess embryo health during development and study the quality of hatching.",
    "Avian embryo monitoring",
    "DCL identified four parameters for monitoring an avian embryo. Our equipment streams heartbeat, oxygen levels, hydrogen sulphide levels and eggshell temperature simultaneously, so researchers can follow changes in all four measurements over time.",
    "Four monitored parameters",
    [
      "Heartbeat",
      "Oxygen levels",
      "Hydrogen sulphide (H₂S)",
      "Eggshell temperature",
    ],
    "Applications in developmental research",
    "Researchers use avian models in fundamental embryology, embryonic engineering, vaccine research and studies of blood vessel formation in cancer. In poultry research, monitoring the developing embryo also helps investigators study hatching quality.",
  ],
] as const;
