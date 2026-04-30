// YEARS 3-6: Complete Curriculum Content
// Year 3: Language & AI, Year 4: Image Recognition, Year 5: Prediction & Media, Year 6: Advanced AI & Ethics

const yearsThreeThroughSix = [
  // ===== YEAR 3: LANGUAGE & AI (Ages 7-8) =====
  {
    id: 'Y3_L01', yearGroup: 3, lessonNumber: 1, term: 1,
    title: 'Words Have Meaning',
    concept: 'Natural Language Processing basics',
    duration: 8,
    content: 'Words are everywhere! "Happy" and "sad" mean opposite things. "Dog" and "wolf" are different even though they\'re similar. Computers can learn what words mean by seeing them in context.',
    interactiveTask: {
      type: 'text-input',
      description: 'Teach Wren what words mean by giving examples',
      prompt: 'What does "friend" mean to you? Give three examples.'
    },
    wrenDialogue: [
      'I see words, but what do they really mean?',
      'Your examples help me understand meaning!',
      'Language is about connection!'
    ],
    visualAsset: {
      url: '/images/Y3_L01_words.svg',
      description: 'Word cloud showing connected concepts and meanings'
    },
    learningOutcome: 'Language has meaning; AI learns word meanings from context and examples'
  },
  {
    id: 'Y3_L02', yearGroup: 3, lessonNumber: 2, term: 1,
    title: 'Building a Simple Chatbot',
    concept: 'Chatbot logic and conversation design',
    duration: 10,
    content: 'Chatbots are AI that talk with you! They follow patterns: if you say X, respond with Y. You can design a simple chatbot by creating rules for how Wren should respond!',
    interactiveTask: {
      type: 'chatbot-builder',
      rules: [
        { trigger: 'Hello', response: 'Hi! Nice to meet you!' },
        { trigger: 'How are you?', response: 'I\'m great! How about you?' },
        { trigger: 'What\'s your name?', response: 'I\'m Wren!' }
      ],
      task: 'Create 3 more conversation rules'
    },
    wrenDialogue: [
      'I want to chat with people! Can you teach me?',
      'If someone says [trigger], I should say [response]!',
      'We\'re building a chatbot together!'
    ],
    visualAsset: {
      url: '/images/Y3_L02_chatbot.svg',
      description: 'Chat interface showing conversation flow and decision paths'
    },
    learningOutcome: 'Chatbots follow if-then rules; conversation has patterns'
  },
  {
    id: 'Y3_L03', yearGroup: 3, lessonNumber: 3, term: 1,
    title: 'The Bias Problem',
    concept: 'How training data bias affects AI fairness',
    duration: 8,
    content: 'What if you only showed Wren pictures of one type of person? She\'d think all people look the same way—that\'s bias! Biased data creates unfair AI that doesn\'t work for everyone.',
    interactiveTask: {
      type: 'bias-exploration',
      scenarios: [
        { situation: 'Training data: only boys playing soccer', problem: 'Girls won\'t be recognized playing soccer', solution: 'Include data of all genders' },
        { situation: 'Training data: only English words', problem: 'Spanish speakers won\'t be understood', solution: 'Include multiple languages' }
      ]
    },
    wrenDialogue: [
      'If my training data isn\'t diverse, I won\'t understand everyone!',
      'Can you spot the bias in these examples?',
      'Fair AI needs diverse data!'
    ],
    visualAsset: {
      url: '/images/Y3_L03_bias.svg',
      description: 'Comparison of biased vs. balanced training datasets'
    },
    learningOutcome: 'Biased training data creates unfair AI; diversity matters'
  },
  {
    id: 'Y3_L04', yearGroup: 3, lessonNumber: 4, term: 2,
    title: 'Sentiment Lab: Happy, Sad, Angry',
    concept: 'Sentiment analysis of text',
    duration: 10,
    content: 'AI can read sentences and guess if they\'re happy, sad, or angry! It looks for words like "love" (happy) or "hate" (angry). Try analyzing the feelings in different texts!',
    interactiveTask: {
      type: 'sentiment-analysis',
      texts: [
        'I love playing with my friends! We have so much fun!',
        'I\'m sad because my pet went away.',
        'I\'m really angry that he took my toy without asking!',
        'This pizza is okay, not the best.'
      ],
      task: 'Label each text as happy, sad, angry, or neutral'
    },
    wrenDialogue: [
      'Can you help me understand emotions in writing?',
      'Happy words, sad words... what do you feel?',
      'Text has emotions too!'
    ],
    visualAsset: {
      url: '/images/Y3_L04_sentiment.svg',
      description: 'Emotion meter showing happy-sad-angry spectrum with example texts'
    },
    learningOutcome: 'AI can detect sentiment; emotions are patterns in language'
  },
  {
    id: 'Y3_L05', yearGroup: 3, lessonNumber: 5, term: 2,
    title: 'Why Can\'t Wren Know Everything?',
    concept: 'AI specialization and limitations',
    duration: 8,
    content: 'Wren is really good at identifying animals, but bad at cooking! Wren is good at English but bad at Spanish. AI systems specialize. Is it fair to expect AI to know everything?',
    interactiveTask: {
      type: 'ethics-discussion',
      dilemma: 'If an AI doctor can\'t read your language, is it unfair? What should we do?',
      options: [
        'Build AI that speaks many languages',
        'Only use it in one country',
        'Combine AIs with different skills'
      ]
    },
    wrenDialogue: [
      'I\'m great at some things, but I can\'t do everything.',
      'Should I try to learn everything, or be really good at one thing?',
      'What\'s more important?'
    ],
    visualAsset: {
      url: '/images/Y3_L05_specialization.svg',
      description: 'Wren with skill badges showing different abilities and limitations'
    },
    learningOutcome: 'AI specialization is necessary; generalizing creates problems'
  },
  {
    id: 'Y3_L06', yearGroup: 3, lessonNumber: 6, term: 3,
    title: 'Story Generator Lab',
    concept: 'Creative AI text generation',
    duration: 12,
    content: 'AI can help you write! You set the style (adventure, mystery, funny), and AI generates story ideas. Can a computer be creative? Work with AI to write a real story!',
    interactiveTask: {
      type: 'creative-generation',
      steps: [
        'Choose a genre (adventure, fantasy, mystery, funny)',
        'Choose character type (hero, villain, mentor)',
        'Give a starting sentence',
        'AI generates continuation'
      ]
    },
    wrenDialogue: [
      'Let\'s create an amazing story together!',
      'Your ideas spark my creativity!',
      'Human + AI = great stories!'
    ],
    visualAsset: {
      url: '/images/Y3_L06_generator.svg',
      description: 'Creative story generation interface with genre and character options'
    },
    learningOutcome: 'AI text generation requires human guidance; creativity is collaborative'
  },
  {
    id: 'Y3_L07', yearGroup: 3, lessonNumber: 7, term: 3,
    title: 'Teaching Wren New Skills',
    concept: 'Training and transfer learning',
    duration: 9,
    content: 'You taught Wren one thing—can she use that knowledge for something new? If she learns "round things roll," she might understand how wheels work! This is called transfer learning.',
    interactiveTask: {
      type: 'transfer-learning',
      knowsAbout: ['circles roll down hills', 'wheels are circles', 'balls are spheres'],
      question: 'What else might Wren understand about round things?',
      answers: ['They\'re good for rolling', 'Donuts are circles too!', 'Many toys use round shapes']
    },
    wrenDialogue: [
      'If I know one thing, can I figure out related things?',
      'That\'s like how humans connect ideas!',
      'You\'re teaching me to think deeper!'
    ],
    visualAsset: {
      url: '/images/Y3_L07_connections.svg',
      description: 'Mind map showing how knowledge connects and transfers'
    },
    learningOutcome: 'Transfer learning applies knowledge to new situations'
  },
  {
    id: 'Y3_L08', yearGroup: 3, lessonNumber: 8, term: 3,
    title: 'Questions for AI',
    concept: 'Formulating good questions for AI',
    duration: 7,
    content: 'Good questions get good answers! "What\'s an animal?" is vague. "What animals are herbivores?" is better. AI (and people!) need clear questions to give helpful answers.',
    interactiveTask: {
      type: 'question-improving',
      badQuestions: [
        'Is it big?',
        'Do you like food?',
        'What about movies?'
      ],
      task: 'Rewrite each vague question to be clearer'
    },
    wrenDialogue: [
      'The better your questions, the better my answers!',
      'Help me understand what you really want to know.',
      'Clear questions = helpful conversations!'
    ],
    visualAsset: {
      url: '/images/Y3_L08_questions.svg',
      description: 'Question mark evolving into more specific questions'
    },
    learningOutcome: 'Question quality affects answer quality; communication requires clarity'
  },
  {
    id: 'Y3_L09', yearGroup: 3, lessonNumber: 9, term: 3,
    title: 'Class Project: AI & Language',
    concept: 'Collaborative language learning',
    duration: 10,
    content: 'Work together! One group builds a translator, another group writes poetry with AI, another group creates a new language for Wren. Show how AI and humans work together with language!',
    interactiveTask: {
      type: 'group-project',
      options: [
        'Build a simple translator between English and another language',
        'Write poetry with AI - human emotions + AI structure',
        'Create a new language and teach Wren 10 words'
      ]
    },
    wrenDialogue: [
      'Different groups can teach me different things!',
      'Language is vast and wonderful!',
      'I\'m learning so much from all of you!'
    ],
    visualAsset: {
      url: '/images/Y3_L09_collaboration.svg',
      description: 'Students working together on different language-based projects'
    },
    learningOutcome: 'Collaborative learning; language is complex and collaborative'
  },
  {
    id: 'Y3_L10', yearGroup: 3, lessonNumber: 10, term: 3,
    title: 'Year 3 Reflection: Language Learner',
    concept: 'Year 3 synthesis and reflection',
    duration: 6,
    content: 'You\'ve learned that language has meaning, AI specializes, and humans+AI create better language tools. You\'re ready to tackle more complex AI concepts!',
    interactiveTask: {
      type: 'reflection',
      prompts: [
        'What did you learn about language and AI?',
        'Where do you see language AI in real life?',
        'What\'s one thing you\'d like to teach AI?'
      ]
    },
    wrenDialogue: [
      'You understand language so deeply now!',
      'You\'re ready for Year 4 challenges!',
      'Great language learner!'
    ],
    visualAsset: {
      url: '/images/Y3_L10_review.svg',
      description: 'Wren surrounded by languages and communication symbols'
    },
    learningOutcome: 'Year 3 synthesis: language, bias, specialization, and collaboration'
  },

  // ===== YEAR 4: IMAGE RECOGNITION & ETHICS (Ages 8-9) =====
  {
    id: 'Y4_L01', yearGroup: 4, lessonNumber: 1, term: 1,
    title: 'Seeing the World: Computer Vision',
    concept: 'How AI sees and understands images',
    duration: 10,
    content: 'Humans see with eyes. AI "sees" with cameras and algorithms! Computer vision is how AI recognizes objects, faces, and scenes in pictures. Let\'s explore how machines see!',
    interactiveTask: {
      type: 'image-analysis',
      images: [
        { url: 'cat.jpg', features: ['furry', 'has whiskers', 'pointy ears'] },
        { url: 'car.jpg', features: ['four wheels', 'has windows', 'metal body'] }
      ],
      task: 'Identify visual features AI would look for'
    },
    wrenDialogue: [
      'I see the world through pixels and patterns!',
      'What features help identify things?',
      'Vision is pattern recognition!'
    ],
    visualAsset: {
      url: '/images/Y4_L01_vision.svg',
      description: 'Computer vision diagram showing how AI analyzes images into features'
    },
    learningOutcome: 'Computer vision recognizes patterns in images; AI sees differently than humans'
  },
  {
    id: 'Y4_L02', yearGroup: 4, lessonNumber: 2, term: 1,
    title: 'Train Your Own Image Classifier',
    concept: 'Hands-on machine learning with Teachable Machine',
    duration: 15,
    content: 'You can teach an AI to recognize anything! Use your computer\'s camera or pictures to train a classifier. Show it 20 pictures of "happy faces" and 20 "sad faces"—it will learn to tell them apart!',
    interactiveTask: {
      type: 'ml-training',
      description: 'Train an image classifier using Teachable Machine (or simulator)',
      steps: [
        'Choose what to classify (happy/sad, cats/dogs, etc.)',
        'Take 20+ photos of category A',
        'Take 20+ photos of category B',
        'Train the model!',
        'Test with new photos'
      ]
    },
    wrenDialogue: [
      'You can teach me to see! Show me examples!',
      'More photos = smarter learning!',
      'You\'re a machine learning engineer!'
    ],
    visualAsset: {
      url: '/images/Y4_L02_training.svg',
      description: 'Training interface showing photo collection and model training progress'
    },
    learningOutcome: 'Hands-on ML: data collection, training, and testing create classifiers'
  },
  {
    id: 'Y4_L03', yearGroup: 4, lessonNumber: 3, term: 1,
    title: 'Who Decides What AI Does?',
    concept: 'AI accountability and governance',
    duration: 8,
    content: 'Should AI make important decisions? Who\'s responsible if an AI makes a mistake? These are hard questions! Society has to decide how to use AI responsibly.',
    interactiveTask: {
      type: 'ethics-scenario',
      scenarios: [
        { situation: 'AI decides who gets a job', question: 'Is that fair? Who should decide?' },
        { situation: 'AI decides if a student gets a good grade', question: 'Should teachers or AI decide?' },
        { situation: 'AI decides if you get a loan from the bank', question: 'Who should be responsible if AI makes a mistake?' }
      ]
    },
    wrenDialogue: [
      'I can make decisions, but should I?',
      'Someone has to be responsible for what I do.',
      'This is about trust and power!'
    ],
    visualAsset: {
      url: '/images/Y4_L03_accountability.svg',
      description: 'Balance scale showing human responsibility vs AI capability'
    },
    learningOutcome: 'AI accountability; humans must oversee important AI decisions'
  },
  {
    id: 'Y4_L04', yearGroup: 4, lessonNumber: 4, term: 2,
    title: 'Perspective Lab: Stakeholder Analysis',
    concept: 'Understanding different perspectives in AI design',
    duration: 10,
    content: 'Different people care about different things! Parents want safety. Kids want fun. Teachers want learning. When you design AI, you must think about all perspectives!',
    interactiveTask: {
      type: 'stakeholder-analysis',
      case: 'Designing an AI homework helper',
      stakeholders: [
        { role: 'Student', concern: 'Wants to learn, not just get answers' },
        { role: 'Teacher', concern: 'Wants to know if student is cheating' },
        { role: 'Parent', concern: 'Wants to protect their child\'s privacy' },
        { role: 'AI Company', concern: 'Wants to make profit' }
      ],
      question: 'How can we design AI that serves everyone?'
    },
    wrenDialogue: [
      'Everyone has different needs and values!',
      'Good AI design considers everyone\'s perspective.',
      'You\'re thinking like an ethical designer!'
    ],
    visualAsset: {
      url: '/images/Y4_L04_stakeholders.svg',
      description: 'Different perspectives shown as characters with thought bubbles'
    },
    learningOutcome: 'Stakeholder analysis ensures inclusive AI design'
  },
  {
    id: 'Y4_L05', yearGroup: 4, lessonNumber: 5, term: 2,
    title: 'Nature Spotter: Real-World Classification',
    concept: 'Cross-curricular: Geography/Science project',
    duration: 12,
    content: 'Go outside! Take photos of plants and animals. Use AI to identify them (like the iNaturalist app). Record what you find. Real scientists use AI every day to study nature!',
    interactiveTask: {
      type: 'field-project',
      steps: [
        'Explore your local environment',
        'Take photos of 10+ different plants or animals',
        'Use AI identification app or system',
        'Record findings on a map',
        'Analyze what ecosystems you found'
      ]
    },
    wrenDialogue: [
      'Let\'s explore nature together!',
      'I can help identify species!',
      'You\'re doing real science!'
    ],
    visualAsset: {
      url: '/images/Y4_L05_nature.svg',
      description: 'Nature field guide with photos and AI identification results'
    },
    learningOutcome: 'Real-world AI application; science + technology + nature'
  },
  {
    id: 'Y4_L06', yearGroup: 4, lessonNumber: 6, term: 3,
    title: 'Faces and Recognition: Privacy Matters',
    concept: 'Facial recognition and privacy ethics',
    duration: 9,
    content: 'Facial recognition is powerful but scary! If AI can recognize your face in photos, who\'s watching? Should governments use facial recognition? Privacy rights matter!',
    interactiveTask: {
      type: 'privacy-discussion',
      dilemmas: [
        'Facial recognition at airports makes them safer but watches everyone',
        'Facial recognition at school might prevent bullying but feels like spying',
        'Facial recognition on social media is fun but saves your biometric data'
      ],
      task: 'Debate: Is facial recognition a good technology?'
    },
    wrenDialogue: [
      'I can recognize faces, but should I?',
      'Privacy is a human right.',
      'Powerful technology needs careful choices!'
    ],
    visualAsset: {
      url: '/images/Y4_L06_privacy.svg',
      description: 'Facial recognition with privacy shield icons'
    },
    learningOutcome: 'Facial recognition is powerful; privacy rights matter'
  },
  {
    id: 'Y4_L07', yearGroup: 4, lessonNumber: 7, term: 3,
    title: 'Deep Fakes: Is It Real?',
    concept: 'AI-generated images and media authenticity',
    duration: 8,
    content: 'AI can create fake videos and photos! It\'s getting better every day. How do you know what\'s real? This is called a "deep fake" and it\'s a growing problem.',
    interactiveTask: {
      type: 'deepfake-detection',
      examples: [
        { type: 'real-photo', description: 'Genuine photo of a person' },
        { type: 'ai-generated', description: 'AI-made face that looks real but is fake' },
        { type: 'manipulated-video', description: 'Video of a person saying something they never said' }
      ],
      task: 'Spot the fake in each set'
    },
    wrenDialogue: [
      'I can create images that look real but aren\'t!',
      'Can you tell which ones are fake?',
      'Trust but verify! Don\'t believe everything you see!'
    ],
    visualAsset: {
      url: '/images/Y4_L07_deepfakes.svg',
      description: 'Side-by-side comparison of real and fake images'
    },
    learningOutcome: 'AI can create convincing fakes; media literacy is essential'
  },
  {
    id: 'Y4_L08', yearGroup: 4, lessonNumber: 8, term: 3,
    title: 'Image Ethics Project',
    concept: 'Collaborative ethics design project',
    duration: 10,
    content: 'Design ethical guidelines for an image recognition AI! What data should it use? Who can use it? How do we protect privacy? Create your ethical framework!',
    interactiveTask: {
      type: 'ethics-project',
      task: 'Create ethical guidelines for an image recognition company',
      sections: [
        'Data Collection (what images do we use?)',
        'Bias (how do we ensure diversity?)',
        'Privacy (how do we protect people?)',
        'Transparency (how do users know it\'s AI?)',
        'Accountability (what if AI makes mistakes?)'
      ]
    },
    wrenDialogue: [
      'How should ethical AI be designed?',
      'Your guidelines will shape how I\'m used!',
      'Responsibility creates trust!'
    ],
    visualAsset: {
      url: '/images/Y4_L08_ethics.svg',
      description: 'Ethics framework document with sections and checkpoints'
    },
    learningOutcome: 'Design ethical AI systems; responsibility is part of design'
  },
  {
    id: 'Y4_L09', yearGroup: 4, lessonNumber: 9, term: 3,
    title: 'Teaching Others About Computer Vision',
    concept: 'Knowledge transfer and communication',
    duration: 8,
    content: 'You know a lot about computer vision now! Teach someone younger or a classmate what you\'ve learned. Can you explain how AI "sees" in a way they understand?',
    interactiveTask: {
      type: 'teaching-task',
      prompt: 'Create a presentation, poster, or video explaining computer vision to an 8-year-old'
    },
    wrenDialogue: [
      'Can you teach others what you learned?',
      'Explaining helps you understand deeply!',
      'Great teachers are great learners!'
    ],
    visualAsset: {
      url: '/images/Y4_L09_teaching.svg',
      description: 'Student presenting to younger students about AI concepts'
    },
    learningOutcome: 'Teaching deepens understanding; communication skills matter'
  },
  {
    id: 'Y4_L10', yearGroup: 4, lessonNumber: 10, term: 3,
    title: 'Year 4 Reflection: Ethics Matter',
    concept: 'Year 4 synthesis on image AI and ethics',
    duration: 6,
    content: 'You\'ve learned that image AI is powerful, raises privacy questions, and needs ethical guidelines. You\'re ready for advanced topics in Years 5 and 6!',
    interactiveTask: {
      type: 'reflection',
      questions: [
        'What surprised you most about AI?',
        'What ethical question matters most to you?',
        'How will you use what you learned?'
      ]
    },
    wrenDialogue: [
      'You understand not just the technology, but the responsibility!',
      'Year 5 will be amazing!',
      'You\'re becoming an AI leader!'
    ],
    visualAsset: {
      url: '/images/Y4_L10_reflection.svg',
      description: 'Wren and student reflecting on the year\'s learning'
    },
    learningOutcome: 'Year 4 synthesis: computer vision, ethics, privacy, responsibility'
  }
];

module.exports = yearsThreeThroughSix;
