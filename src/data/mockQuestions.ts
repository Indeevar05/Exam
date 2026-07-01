export type Question = {
  id: string;
  domain: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
};

export const mockQuestions: Question[] = [
  ...Array.from({ length: 50 }).map((_, i) => {
    const domains = [
      "Hazard Recognition",
      "Risk Management",
      "Safety Mathematics",
      "Emergency Response",
      "Ergonomics",
      "Environmental Management",
      "Occupational Health"
    ];
    
    // Generate some varied mock questions to simulate a real exam bank
    const domain = domains[i % domains.length];
    
    return {
      id: `q-${i + 1}`,
      domain,
      text: `Mock Question ${i + 1} for ${domain}: Which of the following is the most appropriate action when identifying a new hazard in the workplace?`,
      options: [
        "Ignore it if no one has been injured yet.",
        "Immediately implement a temporary control and report it to management.",
        "Wait for the annual safety audit to document it.",
        "Tell employees to simply be more careful around it."
      ],
      correctAnswer: 1, // 0-indexed
      explanation: `The hierarchy of controls dictates that hazards should be controlled as quickly as possible. Implementing a temporary control mitigates immediate risk while a permanent solution is developed.`,
      difficulty: i % 3 === 0 ? "Hard" : i % 2 === 0 ? "Medium" : "Easy",
    } as Question;
  })
];

// Let's customize the first 5 questions to be more realistic for the demo
mockQuestions[0] = {
  id: "q-1",
  domain: "Risk Management",
  text: "According to the hierarchy of controls, which of the following is the most effective method for controlling hazards?",
  options: [
    "Personal Protective Equipment (PPE)",
    "Administrative Controls",
    "Engineering Controls",
    "Elimination"
  ],
  correctAnswer: 3,
  explanation: "Elimination is the most effective hazard control method because it physically removes the hazard entirely from the workplace.",
  difficulty: "Easy"
};

mockQuestions[1] = {
  id: "q-2",
  domain: "Safety Mathematics",
  text: "If a company has 500 employees working 40 hours a week for 50 weeks a year, and they experience 4 recordable incidents, what is their Total Recordable Incident Rate (TRIR)?",
  options: [
    "0.8",
    "1.6",
    "4.0",
    "8.0"
  ],
  correctAnswer: 0,
  explanation: "TRIR = (Number of Incidents x 200,000) / Total Hours Worked. (4 x 200,000) / (500 x 40 x 50) = 800,000 / 1,000,000 = 0.8.",
  difficulty: "Hard"
};

mockQuestions[2] = {
  id: "q-3",
  domain: "Occupational Health",
  text: "What is the primary purpose of a Hearing Conservation Program (HCP)?",
  options: [
    "To provide earplugs to all employees",
    "To prevent noise-induced hearing loss",
    "To comply with local noise ordinances",
    "To measure the decibel levels of factory equipment"
  ],
  correctAnswer: 1,
  explanation: "The primary purpose of an HCP is to protect workers with significant occupational noise exposures from suffering noise-induced hearing loss.",
  difficulty: "Medium"
};

mockQuestions[3] = {
  id: "q-4",
  domain: "Ergonomics",
  text: "Which of the following is considered a primary ergonomic risk factor?",
  options: [
    "Inadequate lighting",
    "High frequency repetition",
    "Exposure to chemical vapors",
    "Lack of safety training"
  ],
  correctAnswer: 1,
  explanation: "High frequency repetition, awkward postures, and high force are the three primary ergonomic risk factors that can lead to musculoskeletal disorders (MSDs).",
  difficulty: "Medium"
};

mockQuestions[4] = {
  id: "q-5",
  domain: "Emergency Response",
  text: "During a chemical spill, what is the first priority of the emergency response team?",
  options: [
    "Identifying the chemical",
    "Containing the spill",
    "Protecting human life and health",
    "Notifying environmental authorities"
  ],
  correctAnswer: 2,
  explanation: "In any emergency response scenario, the absolute first priority is the protection of human life and health, including the safety of the responders themselves.",
  difficulty: "Easy"
};
