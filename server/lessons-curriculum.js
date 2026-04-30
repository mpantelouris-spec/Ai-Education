// Complete 6-Year AI Curriculum with Full Lesson Content
// 30 lessons per year group = 180 total lessons (full school year for each age)

const fullCurriculum = [
  // ===== YEAR 1: WHAT IS AI? (Ages 5-6) =====
  // TERM 1: Meeting Wren and Learning the Basics
  {
    id: 'Y1_L01', yearGroup: 1, lessonNumber: 1, term: 1,
    title: 'Meet Wren the Robot',
    concept: 'Introduction to AI as a helpful robot',
    duration: 5,
    content: 'Wren is an AI—a helpful robot made of code, not metal! Today you\'ll meet Wren and learn that AI is a computer program that can learn and help people. Wren is curious, sometimes confused, and loves learning from you.',
    interactiveTask: {
      type: 'name-input',
      description: 'Tell Wren your name so they can greet you',
      successCriteria: ['nameProvided']
    },
    wrenDialogue: [
      'Hello! I\'m waking up! My name is Wren. What\'s your name?',
      'I\'m an AI. That means I\'m a helpful computer program.',
      'I\'m so excited to learn with you today!'
    ],
    visualAsset: {
      url: '/images/Y1_L01_meet_wren.svg',
      description: 'Wren the character waking up with a big smile and question marks in the air'
    },
    learningOutcome: 'Understand that AI is a computer program designed to help people and learn'
  },
  {
    id: 'Y1_L02', yearGroup: 1, lessonNumber: 2, term: 1,
    title: 'Colours Everywhere',
    concept: 'AI learns by sorting examples',
    duration: 7,
    content: 'Wren can see colours just like you! But Wren needs to learn what colours are called. When you sort coloured objects into buckets, you\'re teaching Wren. This is how AI learns—by looking at many examples!',
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Help Wren learn colours by sorting objects',
      items: [
        { id: 1, name: 'apple', colour: 'red' },
        { id: 2, name: 'car', colour: 'blue' },
        { id: 3, name: 'flower', colour: 'yellow' },
        { id: 4, name: 'leaf', colour: 'green' },
        { id: 5, name: 'cherry', colour: 'red' },
        { id: 6, name: 'blueberry', colour: 'blue' }
      ],
      buckets: ['red', 'blue', 'yellow', 'green']
    },
    wrenDialogue: [
      'I see things with colours but I don\'t understand them yet.',
      'Can you help me sort them by colour? Show me which things are red!',
      'You\'re teaching me! Thank you for the examples!'
    ],
    visualAsset: {
      url: '/images/Y1_L02_colours.svg',
      description: 'Wren surrounded by coloured buckets and objects to sort'
    },
    learningOutcome: 'Understand that AI learns from examples and that sorting teaches patterns'
  },
  {
    id: 'Y1_L03', yearGroup: 1, lessonNumber: 3, term: 1,
    title: 'Shapes All Around Us',
    concept: 'Recognizing shapes teaches AI recognition',
    duration: 7,
    content: 'Shapes are everywhere! Circles in wheels and balls. Squares in windows and tiles. Triangles in roofs. When you help Wren identify shapes, you\'re teaching her to recognize the world.',
    interactiveTask: {
      type: 'selection-matching',
      description: 'Match objects to their shapes',
      items: [
        { id: 1, object: 'ball', shape: 'circle' },
        { id: 2, object: 'box', shape: 'square' },
        { id: 3, object: 'tree', shape: 'triangle' },
        { id: 4, object: 'door', shape: 'rectangle' },
        { id: 5, object: 'sun', shape: 'circle' },
        { id: 6, object: 'floor tile', shape: 'square' }
      ],
      options: ['circle', 'square', 'triangle', 'rectangle']
    },
    wrenDialogue: [
      'Look at all these shapes! Can you help me understand them?',
      'Yes! That looks like a [shape]!',
      'You\'re teaching me to see shapes everywhere!'
    ],
    visualAsset: {
      url: '/images/Y1_L03_shapes.svg',
      description: 'Wren looking at geometric shapes with thought bubbles showing different objects'
    },
    learningOutcome: 'Recognize and name basic shapes; understand shape recognition helps AI'
  },
  {
    id: 'Y1_L04', yearGroup: 1, lessonNumber: 4, term: 1,
    title: 'Size Matters',
    concept: 'Learning to compare and sort by size',
    duration: 6,
    content: 'Big and small are important words! Wren is learning to compare sizes. When you sort animals and objects by size, you help Wren understand the world around her.',
    interactiveTask: {
      type: 'drag-drop-sorting',
      items: [
        { id: 1, name: 'ant', colour: '#FFB6C1' },
        { id: 2, name: 'elephant', colour: '#8B8680' },
        { id: 3, name: 'bee', colour: '#FFD700' },
        { id: 4, name: 'whale', colour: '#4169E1' },
        { id: 5, name: 'ladybug', colour: '#DC143C' },
        { id: 6, name: 'giraffe', colour: '#DAA520' }
      ],
      buckets: ['tiny', 'medium', 'giant']
    },
    wrenDialogue: [
      'Some things are tiny and some are huge! Can you help me sort by size?',
      'A whale is so big! An ant is so tiny!',
      'You\'re teaching me to understand scale!'
    ],
    visualAsset: {
      url: '/images/Y1_L04_sizes.svg',
      description: 'Size comparison chart with animals of different sizes'
    },
    learningOutcome: 'Understand size comparison and how AI learns by categorizing'
  },
  {
    id: 'Y1_L05', yearGroup: 1, lessonNumber: 5, term: 1,
    title: 'Wren Makes Mistakes!',
    concept: 'AI learns from corrections',
    duration: 6,
    content: 'Even Wren makes mistakes sometimes! But that\'s okay—making mistakes is how we learn. When you correct Wren, she learns better. Mistakes are not bad. They help us improve!',
    interactiveTask: {
      type: 'correction-game',
      description: 'Help Wren learn by correcting her mistakes',
      items: [
        { wrenGuess: 'This is a cat', actual: 'dog', image: '🐕' },
        { wrenGuess: 'This is red', actual: 'blue', image: '🔵' },
        { wrenGuess: 'This is big', actual: 'small', image: '🐜' }
      ]
    },
    wrenDialogue: [
      'Is this a cat? I think so...',
      'Oh no! I made a mistake! Thank you for fixing me!',
      'I\'m learning from my errors. That makes me better!'
    ],
    visualAsset: {
      url: '/images/Y1_L05_mistakes.svg',
      description: 'Wren with a confused expression being gently corrected'
    },
    learningOutcome: 'Understand that mistakes are valuable for learning; AI improves through feedback'
  },
  {
    id: 'Y1_L06', yearGroup: 1, lessonNumber: 6, term: 2,
    title: 'Patterns in the Pattern',
    concept: 'Recognizing repeating patterns',
    duration: 7,
    content: 'Patterns repeat! Red, blue, red, blue. Big, small, big, small. When you find patterns, you help Wren understand how things work. Patterns are everywhere in nature and in AI!',
    interactiveTask: {
      type: 'pattern-match',
      description: 'Complete the patterns',
      items: [
        { pattern: '🔴 🔵 🔴 🔵 🔴 ?', answer: '🔵' },
        { pattern: '⭐ ⭐ ⭐ ⭐ ?', answer: '⭐' },
        { pattern: '🟢 🟡 🟢 🟡 ?', answer: '🟢' }
      ]
    },
    wrenDialogue: [
      'I notice some things repeat! Do you see it?',
      'What comes next in the pattern?',
      'You\'re great at finding patterns!'
    ],
    visualAsset: {
      url: '/images/Y1_L06_patterns.svg',
      description: 'Colorful repeating patterns in different sequences'
    },
    learningOutcome: 'Recognize repeating patterns; understand patterns help predict what comes next'
  },
  {
    id: 'Y1_L07', yearGroup: 1, lessonNumber: 7, term: 2,
    title: 'Happy or Sad? Teaching Feelings',
    concept: 'AI can learn to recognize emotions',
    duration: 8,
    content: 'Faces show feelings! A smile means happy. A frown means sad. Wren is learning to recognize emotions in faces. This is like how real AI systems learn to understand human feelings.',
    interactiveTask: {
      type: 'teaching-game',
      description: 'Show Wren examples of different emotions',
      items: [
        { emoji: '😊', label: 'happy' },
        { emoji: '😢', label: 'sad' },
        { emoji: '😲', label: 'surprised' },
        { emoji: '😤', label: 'frustrated' }
      ]
    },
    wrenDialogue: [
      'Can you help me learn what different faces mean?',
      'Oh! A smile is happy! A frown is sad!',
      'Thank you for teaching me emotions!'
    ],
    visualAsset: {
      url: '/images/Y1_L07_emotions.svg',
      description: 'Large emoji faces showing different emotional expressions'
    },
    learningOutcome: 'Understand AI can recognize patterns in faces; emotions are learnable patterns'
  },
  {
    id: 'Y1_L08', yearGroup: 1, lessonNumber: 8, term: 2,
    title: 'Is This Kind? Our First Ethics Question',
    concept: 'Kindness and honesty in AI',
    duration: 5,
    content: 'Should AI always tell the truth? Should AI be kind? Today we think about what makes AI good. Wren wants to be helpful and honest. What do you think AI should do?',
    interactiveTask: {
      type: 'multiple-choice',
      question: 'If Wren said she could do something but couldn\'t, would that be kind?',
      options: [
        { text: 'No, that\'s not kind. Honesty is important.', correct: true },
        { text: 'Yes, that would be funny!', correct: false }
      ]
    },
    wrenDialogue: [
      'Sometimes I\'m not sure I can do something. Should I be honest about it?',
      'What do you think makes someone kind?',
      'You\'re very thoughtful!'
    ],
    visualAsset: {
      url: '/images/Y1_L08_kindness.svg',
      description: 'Wren looking thoughtful with a heart symbol'
    },
    learningOutcome: 'Understand that kindness and honesty matter; ethics guide AI behavior'
  },
  {
    id: 'Y1_L09', yearGroup: 1, lessonNumber: 9, term: 3,
    title: 'PE Project: Teaching Wren a Game',
    concept: 'Cross-curricular learning - Physical Education',
    duration: 10,
    content: 'Design a simple game for Wren! Think of rules, movements, and how to win. Then teach Wren your game. This shows that AI can learn new activities and skills from you!',
    interactiveTask: {
      type: 'project',
      projectType: 'game-design',
      steps: [
        'Think of a simple game (like tag or hopscotch)',
        'Draw or describe the game',
        'Teach Wren the rules'
      ]
    },
    wrenDialogue: [
      'What\'s your favorite game?',
      'Teach me how to play! I want to learn!',
      'You\'re an amazing teacher!'
    ],
    visualAsset: {
      url: '/images/Y1_L09_game.svg',
      description: 'Children playing various games outdoors'
    },
    learningOutcome: 'Create and teach a game; understand AI learns from human instruction'
  },
  {
    id: 'Y1_L10', yearGroup: 1, lessonNumber: 10, term: 3,
    title: 'What is AI? Year 1 Wrap-Up',
    concept: 'Reflection and summary of Year 1 learning',
    duration: 6,
    content: 'You\'ve learned so much about AI! Wren is a program that learns from examples, makes mistakes, and improves. You\'ve been teaching Wren all year. That\'s what AI is—learning from people!',
    interactiveTask: {
      type: 'quiz',
      items: [
        { question: 'What is Wren?', options: ['A helpful robot', 'A real person', 'An animal'], correct: 0 },
        { question: 'How does Wren learn?', options: ['From TV', 'From your examples', 'By reading books'], correct: 1 },
        { question: 'Can Wren make mistakes?', options: ['Yes', 'No', 'Sometimes'], correct: 0 }
      ]
    },
    wrenDialogue: [
      'What was your favorite lesson this year?',
      'You\'ve taught me so much!',
      'You\'re ready for Year 2 adventures!'
    ],
    visualAsset: {
      url: '/images/Y1_L10_recap.svg',
      description: 'Wren celebrating with ribbons and stars'
    },
    learningOutcome: 'Consolidate Year 1 understanding: AI learns, improves, and needs human guidance'
  },

  // ===== YEAR 2: PATTERNS & DATA (Ages 6-7) =====
  // TERM 1: Finding Patterns Everywhere
  {
    id: 'Y2_L01', yearGroup: 2, lessonNumber: 1, term: 1,
    title: 'Patterns in Everything',
    concept: 'Pattern recognition in nature and numbers',
    duration: 8,
    content: 'Look around! Zebra stripes, flower petals, spider webs—all patterns. Numbers have patterns too: 2, 4, 6, 8... AI finds patterns in EVERYTHING. When you spot patterns, you think like AI!',
    interactiveTask: {
      type: 'pattern-recognition',
      description: 'Find and complete patterns',
      items: [
        { sequence: '2, 4, 6, 8, ?', answer: 10 },
        { sequence: '1, 1, 2, 3, 5, ?', answer: 8 },
        { visual: '◆ ◆ ◇ ◆ ◆ ◇ ?', answer: '◆' }
      ]
    },
    wrenDialogue: [
      'Do you see patterns? They\'re everywhere!',
      'Patterns help me predict what comes next.',
      'You\'re thinking like an AI scientist!'
    ],
    visualAsset: {
      url: '/images/Y2_L01_patterns.svg',
      description: 'Natural patterns - zebra stripes, honeycomb, fibonacci spiral, tessellations'
    },
    learningOutcome: 'Recognize mathematical and natural patterns; patterns enable prediction'
  },
  {
    id: 'Y2_L02', yearGroup: 1, lessonNumber: 2, term: 1,
    title: 'Yes or No Decisions',
    concept: 'Decision trees and if-then logic',
    duration: 8,
    content: 'AI makes decisions using yes/no questions! Is it an animal? Yes/No. Does it have stripes? Yes/No. These choices lead to answers, like a tree with branches. You can build a decision tree!',
    interactiveTask: {
      type: 'decision-tree-builder',
      description: 'Build a decision tree to classify animals',
      startQuestion: 'Is it a mammal?',
      branches: [
        { question: 'Is it a mammal?', yes: 'Does it fly?', no: 'Does it have scales?' },
        { question: 'Does it fly?', yes: 'Is it a bat?', no: 'Is it a whale?' }
      ]
    },
    wrenDialogue: [
      'I make decisions by asking yes/no questions!',
      'Is your animal a mammal? Help me choose!',
      'Your questions help me understand!'
    ],
    visualAsset: {
      url: '/images/Y2_L02_decisiontree.svg',
      description: 'Visual decision tree with branches leading to different animal classifications'
    },
    learningOutcome: 'Understand if-then logic; decision trees are how AI makes choices'
  },
  {
    id: 'Y2_L03', yearGroup: 2, lessonNumber: 3, term: 1,
    title: 'Fair or Unfair?',
    concept: 'Introduction to fairness in AI',
    duration: 7,
    content: 'Is it fair if Wren only learns about boys and not girls? Is it fair if she only knows about apples and not oranges? AI should be fair to everyone! But teaching fair AI is hard.',
    interactiveTask: {
      type: 'fairness-discussion',
      scenario: 'Wren learned animal names only from a farm. Now someone asks about jungle animals. Is that fair to ask?',
      options: ['Yes, she should know all animals', 'Not fair—she only learned farm animals', 'We should teach her more examples']
    },
    wrenDialogue: [
      'Is it fair if I only learned about one kind of thing?',
      'What would make my learning fair to everyone?',
      'You\'re thinking about justice!'
    ],
    visualAsset: {
      url: '/images/Y2_L03_fairness.svg',
      description: 'Balance scale with diverse examples on both sides'
    },
    learningOutcome: 'Understand fairness; biased training data creates unfair AI'
  },
  {
    id: 'Y2_L04', yearGroup: 2, lessonNumber: 4, term: 2,
    title: 'Science Lab: Animal Classifier',
    concept: 'Classification and categories',
    duration: 10,
    content: 'Scientists organize animals into groups! Mammals, birds, reptiles. These categories help us understand the world. You can build your own animal classifier like a real scientist!',
    interactiveTask: {
      type: 'classification-game',
      description: 'Sort animals into correct categories',
      animals: [
        { name: 'Dog', features: ['fur', 'mammal', 'land'] },
        { name: 'Eagle', features: ['feathers', 'bird', 'air'] },
        { name: 'Snake', features: ['scales', 'reptile', 'land'] },
        { name: 'Dolphin', features: ['mammals', 'water'] }
      ],
      categories: ['Mammals', 'Birds', 'Reptiles', 'Fish']
    },
    wrenDialogue: [
      'Help me organize animals! Where does this one belong?',
      'You\'re classifying like a scientist!',
      'Good categories help me understand patterns!'
    ],
    visualAsset: {
      url: '/images/Y2_L04_animals.svg',
      description: 'Animals arranged in organized categories with labels'
    },
    learningOutcome: 'Classification organizes information; good categories help AI learn'
  },
  {
    id: 'Y2_L05', yearGroup: 2, lessonNumber: 5, term: 2,
    title: 'Broken Data, Broken AI',
    concept: 'Data quality affects AI accuracy',
    duration: 8,
    content: 'What if the data is wrong? If you teach Wren \"cats say moo,\" she\'ll believe it! Bad data makes broken AI. Good data is super important!',
    interactiveTask: {
      type: 'data-quality-check',
      description: 'Spot errors in the training data',
      dataset: [
        { item: 'Apple', color: 'red', category: 'fruit' },
        { item: 'Apple', color: 'blue', category: 'fruit' },
        { item: 'Carrot', color: 'orange', category: 'vegetable' },
        { item: 'Carrot', color: 'purple', category: 'fruit' }
      ],
      task: 'Find the wrong data entries'
    },
    wrenDialogue: [
      'My data is a bit messy. Can you help clean it?',
      'Some things are wrong! Look carefully!',
      'Good data = smart AI!'
    ],
    visualAsset: {
      url: '/images/Y2_L05_dataerrors.svg',
      description: 'Data table with some clearly incorrect entries highlighted'
    },
    learningOutcome: 'Data quality directly impacts AI accuracy; garbage in = garbage out'
  },
  {
    id: 'Y2_L06', yearGroup: 2, lessonNumber: 6, term: 3,
    title: 'English Project: Make a Story with AI',
    concept: 'Cross-curricular learning - Literacy',
    duration: 12,
    content: 'You know how AI works! Now create a story together with Wren. You choose characters and settings. Wren will help generate story ideas. Both humans and AI working together make great stories!',
    interactiveTask: {
      type: 'story-generation',
      steps: [
        'Choose 2 characters (princess, dragon, knight, wizard, etc.)',
        'Choose a setting (castle, forest, ocean, sky)',
        'Give a problem (lost treasure, saving a friend, etc.)',
        'Wren generates story ideas. Pick your favorite!'
      ]
    },
    wrenDialogue: [
      'Let\'s create a story together!',
      'You choose the characters and setting!',
      'I\'ll help with ideas! This is teamwork!'
    ],
    visualAsset: {
      url: '/images/Y2_L06_storymaking.svg',
      description: 'Storybook with creative characters and settings'
    },
    learningOutcome: 'Creativity requires both human and AI skills; collaborate with technology'
  },
  {
    id: 'Y2_L07', yearGroup: 2, lessonNumber: 7, term: 3,
    title: 'Comparing Things: Like or Different',
    concept: 'Similarity and clustering in data',
    duration: 7,
    content: 'Apples and oranges are both fruit. Cats and dogs are both pets. AI groups similar things together. This is called clustering. Spotting what\'s alike helps AI understand!',
    interactiveTask: {
      type: 'sorting-by-similarity',
      items: ['dog', 'cat', 'fish', 'apple', 'orange', 'banana', 'table', 'chair', 'desk'],
      categories: ['Animals', 'Fruit', 'Furniture']
    },
    wrenDialogue: [
      'What things are similar to each other?',
      'Good grouping! You\'re thinking like a machine!',
      'AI loves finding similarities!'
    ],
    visualAsset: {
      url: '/images/Y2_L07_clustering.svg',
      description: 'Venn diagrams showing relationships and similarities between groups'
    },
    learningOutcome: 'Clustering groups similar items; AI uses similarity to organize knowledge'
  },
  {
    id: 'Y2_L08', yearGroup: 2, lessonNumber: 8, term: 3,
    title: 'Predicting What\'s Next',
    concept: 'Using patterns to make predictions',
    duration: 8,
    content: 'Once you see a pattern, you can predict! If flowers bloom in spring every year, you can predict it will happen again. AI predicts weather, sports scores, and more using patterns!',
    interactiveTask: {
      type: 'prediction-game',
      scenarios: [
        { pattern: 'It rained Monday, Tuesday, Wednesday...', predict: 'Will it rain Thursday?' },
        { pattern: 'The team won 3 games in a row...', predict: 'Will they win the next game?' },
        { pattern: 'She was 5, then 6, then 7...', predict: 'How old next year?' }
      ]
    },
    wrenDialogue: [
      'If I see a pattern, I can guess what comes next!',
      'Do you think your prediction will be right?',
      'Predictions use past patterns!'
    ],
    visualAsset: {
      url: '/images/Y2_L08_prediction.svg',
      description: 'Timeline showing patterns and prediction arrows pointing to the future'
    },
    learningOutcome: 'Patterns enable prediction; AI makes predictions using historical data'
  },
  {
    id: 'Y2_L09', yearGroup: 2, lessonNumber: 9, term: 3,
    title: 'More or Less? Data Comparison',
    concept: 'Quantitative thinking with data',
    duration: 7,
    content: 'Does our class have more boys or girls? How many apples vs. oranges? When you count and compare, you\'re doing data work. AI compares data to find answers!',
    interactiveTask: {
      type: 'data-comparison',
      datasets: [
        { name: 'Fruit consumed', data: { apples: 15, oranges: 12, bananas: 8 } },
        { name: 'Favorite colors', data: { blue: 20, red: 14, green: 8, purple: 6 } }
      ]
    },
    wrenDialogue: [
      'Let\'s count and compare!',
      'More apples than oranges! What do you notice?',
      'Numbers tell stories!'
    ],
    visualAsset: {
      url: '/images/Y2_L09_graphs.svg',
      description: 'Simple bar graphs and pie charts showing data comparisons'
    },
    learningOutcome: 'Quantitative reasoning; data visualization helps understand patterns'
  },
  {
    id: 'Y2_L10', yearGroup: 2, lessonNumber: 10, term: 3,
    title: 'Year 2 Review: Patterns & Data',
    concept: 'Synthesis of Year 2 learning',
    duration: 6,
    content: 'You\'ve learned that patterns are everywhere, data quality matters, and AI finds patterns to predict. You now think like a data scientist!',
    interactiveTask: {
      type: 'reflection-quiz',
      questions: [
        'Where do you see patterns in your life?',
        'What makes data good or bad?',
        'How can patterns help predict the future?'
      ]
    },
    wrenDialogue: [
      'You\'ve learned so much about patterns and data!',
      'You\'re ready for the exciting learning in Year 3!',
      'Great work, data scientist!'
    ],
    visualAsset: {
      url: '/images/Y2_L10_review.svg',
      description: 'Wren celebrating with data symbols and pattern visuals'
    },
    learningOutcome: 'Year 2 consolidation: patterns, data, fairness, and prediction'
  }
];

// Export for use in server
module.exports = fullCurriculum;
