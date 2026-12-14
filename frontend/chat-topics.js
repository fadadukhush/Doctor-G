const nhs = "https://www.nhs.uk/";

export const topics = [
  {
    example: "Headache",
    match: /\b(headaches?|migraines?|(?:head|brain) (?:pain|ache)|(?:pain|paint|ache) in (?:my |the )?(?:head|brain))\b/i,
    warning: "Did it start suddenly and become extremely painful, or do you have new weakness, trouble speaking, loss of vision, or fever with a stiff neck?",
    questions: [
      "Does the pain come in separate attacks lasting hours or days?",
      "During the attacks, do you feel nauseated or unusually sensitive to light or sound?",
      "Is the pain throbbing, on one side, or worse with ordinary activity?",
    ],
    condition: "Migraine",
    explanation: "Recurring headache attacks with those features can occur with migraine. If the pain is constant, new, or worsening, contact a clinician for an assessment.",
    general: ["NHS headache information", nhs + "symptoms/headaches/"],
    guide: nhs + "conditions/migraine/",
  },
  {
    example: "Acne",
    match: /\b(acne|pimples?|blackheads?|whiteheads?|zits?|(?:face|facial) spots|spots on my face)\b/i,
    questions: [
      "Do you have blackheads, whiteheads, or pimple-like spots?",
      "Are the spots mainly on your face, chest, or back?",
    ],
    condition: "Acne",
    explanation: "Those types of spots in those areas can occur with acne. A clinician can assess deep, painful, or scarring spots.",
    guide: nhs + "conditions/acne/",
  },
  {
    example: "Thirst and frequent urination",
    match: /\b(diabet\w*|thirst\w*|(?:pee|peeing|urinat\w+) (?:more|frequent\w*|a lot)|frequent urination|high blood sugar)\b/i,
    warning: "Along with these symptoms, are you vomiting, breathing unusually deeply, very sleepy or confused, or noticing fruity-smelling breath?",
    questions: [
      "Have you been much thirstier than usual?",
      "Have you been urinating more often than usual, including at night?",
    ],
    condition: "Diabetes",
    explanation: "Increased thirst and urination can occur with high blood sugar. Contact a clinician promptly about getting a blood sugar test.",
    guide: nhs + "conditions/diabetes/",
  },
  {
    example: "Sneezing and itchy eyes",
    match: /\b(allerg\w*|sneez\w*|runny nose|itchy eyes|watery eyes|hay fever)\b/i,
    warning: "Are you struggling to breathe or swallow, or have your lips, tongue, mouth, or throat suddenly swollen?",
    questions: [
      "Do you have sneezing, a runny or blocked nose, or itchy, watery eyes?",
      "Do the symptoms tend to start or flare around pollen, dust, or animals?",
    ],
    condition: "Allergic rhinitis",
    explanation: "Nose or eye symptoms around those triggers can occur with allergic rhinitis.",
    guide: nhs + "conditions/allergic-rhinitis/",
  },
  {
    example: "Dry, itchy skin",
    match: /\b(eczema|itchy skin|dry skin|itchy (?:rash|patches)|rash|dry.{0,20}skin)\b/i,
    questions: [
      "Are the patches dry and itchy, with rough or scaly skin?",
      "Do the patches persist or come back over time?",
    ],
    condition: "Atopic eczema",
    explanation: "Persistent or recurring dry, itchy patches can occur with eczema. Several skin conditions look similar.",
    guide: nhs + "conditions/atopic-eczema/",
  },
  {
    example: "Heartburn",
    match: /\b(heartburn|reflux|acid taste|sour taste|chest burn\w*|burning.{0,18}chest)\b/i,
    warning: "Is there sudden chest discomfort that will not go away, pain spreading to an arm, jaw, or back, or chest discomfort with sweating, lightheadedness, or shortness of breath?",
    questions: [
      "Do you feel a burning sensation behind the breastbone or notice a sour taste in your mouth?",
      "Is it worse after eating or when you lie down?",
    ],
    condition: "Acid reflux",
    explanation: "Burning or a sour taste after meals or when lying down can occur with acid reflux. A clinician can assess recurring symptoms.",
    guide: nhs + "conditions/heartburn-and-acid-reflux/",
  },
];
