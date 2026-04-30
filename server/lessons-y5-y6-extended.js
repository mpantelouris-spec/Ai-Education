// Extended Year 5 and Year 6 lessons for comprehensive coverage

const extendedLessons = [
  // ===== YEAR 5 EXTENDED (Ages 9-10) =====
  { id: 'Y5_L07', yearGroup: 5, lessonNumber: 7, term: 3, title: 'Climate Change & AI',
    concept: 'Using AI to fight climate change', duration: 10,
    content: 'AI helps scientists understand climate by analyzing weather patterns. Satellites with AI watch ice melting and forest loss. Drones with AI plant trees and detect wildfires. Climate scientists use AI to predict future scenarios.',
    interactiveTask: { type: 'text-input', description: 'How could AI help the environment?' },
    wrenDialogue: ['AI can save our planet!', 'Let\'s think about the future!', 'You can make a difference!'],
    visualAsset: { url: '/images/Y5_L07_climate.svg', alt: 'Climate solutions' },
    learningOutcome: 'AI addresses real-world challenges like climate change'
  },
  { id: 'Y5_L08', yearGroup: 5, lessonNumber: 8, term: 3, title: 'Medical AI Saves Lives',
    concept: 'How AI helps doctors save lives', duration: 10,
    content: 'Doctors use AI to detect cancer, heart disease, and eye problems early. AI analyzes X-rays, MRIs, and blood tests faster than humans alone. This saves lives by catching disease early. AI doesn\'t replace doctors - it helps them work smarter.',
    interactiveTask: { type: 'multiple-choice', question: 'How does medical AI help?', options: ['Replaces doctors', 'Helps doctors work faster and smarter', 'Only works in hospitals'] },
    wrenDialogue: ['AI helps doctors!', 'Early detection saves lives!', 'Technology + humans = best care!'],
    visualAsset: { url: '/images/Y5_L08_medical.svg', alt: 'Medical technology' },
    learningOutcome: 'AI in healthcare saves lives and improves care'
  },
  { id: 'Y5_L09', yearGroup: 5, lessonNumber: 9, term: 3, title: 'AI Ethics in Business',
    concept: 'How companies decide to use AI responsibly', duration: 10,
    content: 'Companies face ethical choices: Should we collect user data? How do we protect privacy? What if our AI is biased? Good companies think about ethics BEFORE building AI. Bad companies ignore ethics and cause harm.',
    interactiveTask: { type: 'ethics-discussion', scenario: 'A company wants AI to hire people. Is that fair? What could go wrong?', options: ['Could discriminate against groups', 'Could be fairer than humans', 'Needs careful ethical design'] },
    wrenDialogue: ['Companies must think ethically!', 'Bias can hide in code!', 'Good design prevents harm!'],
    visualAsset: { url: '/images/Y5_L09_business.svg', alt: 'Business ethics' },
    learningOutcome: 'Companies must design AI ethically from the start'
  },
  { id: 'Y5_L10', yearGroup: 5, lessonNumber: 10, term: 3, title: 'Jobs in the AI Age',
    concept: 'Careers and opportunities with AI', duration: 10,
    content: 'AI creates NEW jobs: AI trainers, ethicists, bias auditors, robot teachers. Traditional jobs change - plumbers use AI tools, teachers use AI for personalized learning, doctors have AI assistants. The future isn\'t "AI vs humans" - it\'s "humans + AI." You\'ll work WITH AI, not against it.',
    interactiveTask: { type: 'project', description: 'Design a job combining humans and AI that doesn\'t exist yet' },
    wrenDialogue: ['What will YOU do with AI?', 'The future needs your creativity!', 'Build something amazing!'],
    visualAsset: { url: '/images/Y5_L10_future.svg', alt: 'Future careers' },
    learningOutcome: 'AI creates new opportunities; humans and AI work together'
  },

  // ===== YEAR 6 EXTENDED (Ages 10-11) =====
  { id: 'Y6_L07', yearGroup: 6, lessonNumber: 7, term: 3, title: 'Finding & Fixing Bias',
    concept: 'Identifying and correcting AI bias', duration: 10,
    content: 'AI inherits human bias from training data. Hiring AI trained on past hiring discriminates because past hiring was biased. To fix it: audit data for bias, include diverse examples, test AI decisions regularly, monitor real-world impact. Bias fixing is ongoing work.',
    interactiveTask: { type: 'ethics-discussion', scenario: 'An AI rejecting women for engineering. Why? How to fix?' },
    wrenDialogue: ['Bias hides in data!', 'We must find and fix it!', 'Diverse data = fair AI!'],
    visualAsset: { url: '/images/Y6_L07_bias.svg', alt: 'Bias detection' },
    learningOutcome: 'Bias comes from data; ongoing detection and correction prevent discrimination'
  },
  { id: 'Y6_L08', yearGroup: 6, lessonNumber: 8, term: 3, title: 'Transparent AI Decisions',
    concept: 'Making AI decisions understandable', duration: 10,
    content: 'Some AI is a "black box" - makes decisions but we don\'t know why. Modern AI must be explainable (XAI). If AI rejects your loan, you have the right to know WHY. This is becoming a legal requirement in many countries. Trust requires transparency.',
    interactiveTask: { type: 'text-input', description: 'Why should AI decisions be explainable?' },
    wrenDialogue: ['Transparency builds trust!', 'You deserve to understand my decisions!', 'No secrets in good AI!'],
    visualAsset: { url: '/images/Y6_L08_transparency.svg', alt: 'Explainable AI' },
    learningOutcome: 'Explainable AI is essential for trust and fairness'
  },
  { id: 'Y6_L09', yearGroup: 6, lessonNumber: 9, term: 3, title: 'Global AI Governance',
    concept: 'How countries regulate AI differently', duration: 10,
    content: 'EU has strictest AI rules (GDPR, AI Act). China focuses on AI leadership. USA prioritizes innovation. UN wants global ethics standards. Different countries choose different rules based on values. This affects what AI companies can build globally.',
    interactiveTask: { type: 'multiple-choice', question: 'Should governments regulate AI?', options: ['Let companies decide', 'Strict safety rules', 'Different rules per country'] },
    wrenDialogue: ['Different countries, different values!', 'Global cooperation needed!', 'Policy shapes AI future!'],
    visualAsset: { url: '/images/Y6_L09_policy.svg', alt: 'Global regulation' },
    learningOutcome: 'AI policy varies globally; international cooperation is essential'
  },
  { id: 'Y6_L10', yearGroup: 6, lessonNumber: 10, term: 3, title: 'You Shape AI\'s Future',
    concept: 'Your responsibility in creating ethical AI', duration: 10,
    content: 'YOU will shape AI\'s future. Whether engineer, ethicist, policy maker, teacher, artist - you matter. Ask hard questions. Demand fairness. Build ethically. Refuse harmful AI. Your choices today determine if AI helps everyone or just the powerful. The stakes are real. The future is yours.',
    interactiveTask: { type: 'project', description: 'Write your AI ethics manifesto - your values and principles' },
    wrenDialogue: ['You\'re ready to lead!', 'The future is in your hands!', 'Make AI that helps everyone!'],
    visualAsset: { url: '/images/Y6_L10_legacy.svg', alt: 'Future leaders' },
    learningOutcome: 'Your ethical choices shape whether AI benefits all of humanity'
  }
];

module.exports = extendedLessons;
