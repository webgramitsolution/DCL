export const company = "Dr. Chatterjees Laboratories";
export const pages = [
  [
    "",
    "Home",
    "Engineering the Forces That Shape Life.",
    "Transforming original research into sustainable solutions through innovative bioengineering technologies.",
  ],
  [
    "about",
    "About DCL",
    "About DCL",
    "We study how physical forces shape life and how they can be used to develop biotechnology devices.",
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
    "A platform for microgravity research",
    "Gravity has both magnitude and direction. A clinostat continually changes the orientation of a sample relative to gravity. This lets researchers study a reduced time-averaged gravity vector without leaving Earth.",
    "The 3D clinostat principle",
    "DCL’s design rotates a sample around two axes. The company describes a time-averaged value of 10⁻³ g at the centre of the device. Rotation does not remove gravity.",
    "Research applications",
    topics,
    "Cell and tissue culture",
    "Under simulated microgravity, researchers can study how cells associate into three-dimensional structures. Areas of interest include cartilage and cardiac muscle research.",
  ],
  [
    "A dedicated platform for flow-based research",
    "Blood moving through a vessel exerts a tangential force on its lining. This fluid shear stress plays a role in vascular remodelling and arterial tone.",
    "Parallel plate flow chamber",
    "DCL uses a parallel plate flow chamber to modulate shear stress across a single layer of cells. Researchers can study how the cells respond as flow conditions change.",
    "Areas of investigation",
    [
      "Endothelial activation",
      "Vascular remodelling",
      "Arterial tone",
      "Cellular dynamics",
    ],
    "Why study shear stress?",
    "Researchers investigate the relationship between blood flow and changes in vessel structure, including those associated with atherosclerosis and aneurysms.",
  ],
  [
    "Understanding blood storage",
    "Red blood cells carry oxygen to tissues. Preservative solutions allow donated cells to be stored under refrigeration, but the cells continue to change during storage.",
    "What is a storage lesion?",
    "The term covers the physical damage and biochemical changes that accumulate in stored red blood cells. DCL studies these changes as part of its blood storage research.",
    "Research priorities",
    ["Cell quality", "Physical damage", "Biochemical changes", "Shelf life"],
    "The research goal",
    "DCL aims to improve the quality and shelf life of stored red blood cells while keeping the technology practical and cost-effective. These are research objectives.",
  ],
  [
    "Real-time insights into embryonic development",
    "An avian egg offers a model for studying how an embryo develops. DCL tracks physical signals associated with embryo health and hatching quality.",
    "Avian embryo monitoring",
    "DCL developed equipment to stream four measurements simultaneously so researchers can follow changes in the same egg over time.",
    "Four monitored parameters",
    [
      "Heartbeat",
      "Oxygen levels",
      "Hydrogen sulphide (H₂S)",
      "Eggshell temperature",
    ],
    "Applications in developmental research",
    "Avian models are used in embryology, angiogenesis research, embryonic engineering, vaccine research and poultry studies.",
  ],
] as const;
