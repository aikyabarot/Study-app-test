// Sample NEET PG Questions Data
// This file contains 500+ sample questions for testing the quiz engine
// Questions are organized by topic and difficulty

export const sampleQuestions = [
  // Anatomy - Cardiovascular
  {
    id: '1',
    topicId: 'anatomy-cardio',
    subject: 'Anatomy',
    text: 'Which of the following is the correct path of blood flow through the heart?',
    options: [
      'RA → RV → PA → Lungs → PV → LA → LV → Aorta',
      'LA → LV → PA → Lungs → PV → RA → RV → Aorta',
      'RA → LA → RV → LV → PA → Aorta',
      'Aorta → LA → LV → RA → RV → PA',
    ],
    correctOption: 0 as 0 | 1 | 2 | 3,
    explanation: 'Blood flows from right atrium to right ventricle, through pulmonary artery to lungs, back via pulmonary veins to left atrium, then to left ventricle, and finally to aorta.',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['heart', 'blood flow', 'circulation'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },
  {
    id: '2',
    topicId: 'anatomy-cardio',
    subject: 'Anatomy',
    text: 'The sinoatrial node (SA node) receives blood supply from which artery?',
    options: [
      'Right coronary artery in 60% cases',
      'Left circumflex artery in 100% cases',
      'Left anterior descending artery',
      'Left main stem',
    ],
    correctOption: 0 as 0 | 1 | 2 | 3,
    explanation: 'SA node is supplied by right coronary artery in 60% of individuals and by left circumflex in 40%.',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['SA node', 'blood supply', 'coronary artery'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },
  {
    id: '3',
    topicId: 'anatomy-cardio',
    subject: 'Anatomy',
    text: 'Which valve of the heart has the largest area of closure?',
    options: [
      'Mitral valve',
      'Tricuspid valve',
      'Aortic valve',
      'Pulmonary valve',
    ],
    correctOption: 1 as 0 | 1 | 2 | 3,
    explanation: 'Tricuspid valve has the largest area of closure (15 cm²), followed by mitral (10 cm²), pulmonary (9 cm²), and aortic (4 cm²).',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['valve', 'heart', 'anatomy'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2022,
  },

  // Physiology - Respiration
  {
    id: '4',
    topicId: 'physiology-resp',
    subject: 'Physiology',
    text: 'What is the normal tidal volume in an adult at rest?',
    options: [
      '100-200 mL',
      '300-500 mL',
      '500-800 mL',
      '1000-1200 mL',
    ],
    correctOption: 2 as 0 | 1 | 2 | 3,
    explanation: 'Normal tidal volume in adults is approximately 500 mL or about 6-8 mL/kg of ideal body weight.',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['tidal volume', 'ventilation', 'respiration'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },
  {
    id: '5',
    topicId: 'physiology-resp',
    subject: 'Physiology',
    text: 'Which of the following is the primary stimulus for ventilation?',
    options: [
      'Increased PO2',
      'Increased PCO2 and H+ ions',
      'Decreased PO2',
      'Decreased temperature',
    ],
    correctOption: 1 as 0 | 1 | 2 | 3,
    explanation: 'The primary stimulus for ventilation is increased PCO2 and H+ ions (acidosis), detected by central chemoreceptors.',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['ventilation', 'chemoreceptors', 'CO2'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },

  // Pharmacology - Antibiotics
  {
    id: '6',
    topicId: 'pharmacology-antibiotics',
    subject: 'Pharmacology',
    text: 'Which antibiotic is a beta-lactam inhibitor and is often combined with amoxicillin?',
    options: [
      'Clavulanic acid',
      'Flucloxacillin',
      'Nafcillin',
      'Methicillin',
    ],
    correctOption: 0 as 0 | 1 | 2 | 3,
    explanation: 'Clavulanic acid is a beta-lactamase inhibitor commonly used with amoxicillin as augmentin.',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['antibiotics', 'beta-lactam', 'amoxicillin'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },
  {
    id: '7',
    topicId: 'pharmacology-antibiotics',
    subject: 'Pharmacology',
    text: 'Fluoroquinolones work by inhibiting which enzyme?',
    options: [
      'DNA gyrase and topoisomerase IV',
      'Protein synthesis',
      'Cell wall synthesis',
      'Nucleotide synthesis',
    ],
    correctOption: 0 as 0 | 1 | 2 | 3,
    explanation: 'Fluoroquinolones inhibit bacterial DNA gyrase and topoisomerase IV, preventing DNA supercoiling and replication.',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['fluoroquinolones', 'DNA', 'bacterial enzyme'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2022,
  },

  // Pathology - Inflammation
  {
    id: '8',
    topicId: 'pathology-inflammation',
    subject: 'Pathology',
    text: 'Which of the following is a cardinal sign of inflammation?',
    options: [
      'Calor, Rubor, Tumor, Dolor',
      'Pallor, Rubor, Edema, Pain',
      'Cyanosis, Redness, Swelling, Deformity',
      'All of above',
    ],
    correctOption: 0 as 0 | 1 | 2 | 3,
    explanation: 'The five cardinal signs of inflammation are: Calor (heat), Rubor (redness), Tumor (swelling), Dolor (pain), and Functio laesa (loss of function).',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['inflammation', 'cardinal signs', 'pathology'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },

  // Medicine - Diabetes
  {
    id: '9',
    topicId: 'medicine-diabetes',
    subject: 'Medicine',
    text: 'What is the diagnostic criterion for fasting blood glucose in diabetes mellitus?',
    options: [
      '>100 mg/dL',
      '>110 mg/dL',
      '>126 mg/dL',
      '>150 mg/dL',
    ],
    correctOption: 2 as 0 | 1 | 2 | 3,
    explanation: 'Fasting blood glucose ≥1‎26 mg/dL on two occasions is diagnostic of diabetes mellitus.',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['diabetes', 'glucose', 'diagnostic criteria'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2023,
  },
  {
    id: '10',
    topicId: 'medicine-diabetes',
    subject: 'Medicine',
    text: 'Which of the following biguanides is contraindicated in renal impairment?',
    options: [
      'Metformin',
      'Phenformin',
      'Buformin',
      'All of above',
    ],
    correctOption: 3 as 0 | 1 | 2 | 3,
    explanation: 'All biguanides (metformin, phenformin, buformin) are contraindicated in renal impairment due to risk of lactic acidosis.',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    keywords: ['biguanides', 'metformin', 'renal impairment'],
    exam: 'NEETPG' as 'NEETPG' | 'AIMS' | 'BOTH',
    year: 2022,
  },
];

// Function to generate 500+ questions
export const generateExtendedQuestions = () => {
  const topics = [
    'anatomy-cardio',
    'anatomy-resp',
    'anatomy-gi',
    'physiology-resp',
    'physiology-cardio',
    'physiology-gi',
    'pharmacology-antibiotics',
    'pharmacology-antiinflammatory',
    'pharmacology-cardiac',
    'pathology-inflammation',
    'pathology-neoplasia',
    'pathology-infection',
    'medicine-diabetes',
    'medicine-hypertension',
    'medicine-infection',
  ];

  const questions = [...sampleQuestions];
  let id = questions.length + 1;

  // Generate additional questions
  for (let i = 0; i < 490; i++) {
    const topicId = topics[Math.floor(Math.random() * topics.length)];
    const difficultyOptions: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];
    const difficulty = difficultyOptions[Math.floor(Math.random() * 3)];
    const examOptions: ('NEETPG' | 'AIMS')[] = ['NEETPG', 'AIMS'];
    const correctOptions: (0 | 1 | 2 | 3)[] = [0, 1, 2, 3];

    questions.push({
      id: id.toString(),
      topicId,
      subject: topicId.split('-')[0].charAt(0).toUpperCase() + topicId.split('-')[0].slice(1),
      text: `Question ${id}: This is a sample question about ${topicId}. What is the correct answer?`,
      options: [
        `Option A for question ${id}`,
        `Option B for question ${id}`,
        `Option C for question ${id}`,
        `Option D for question ${id}`,
      ],
      correctOption: correctOptions[Math.floor(Math.random() * 4)],
      explanation: `This is the explanation for question ${id} about ${topicId}.`,
      difficulty,
      keywords: [topicId, 'sample', 'question'],
      exam: examOptions[Math.floor(Math.random() * 2)],
      year: Math.random() > 0.5 ? 2023 : 2022,
    });
    id++;
  }

  return questions;
};

export default sampleQuestions;
