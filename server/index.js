const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

// Import complete curriculum with detailed content
const comprehensiveLessons = require('./lessons-comprehensive');
const year3Year6Comprehensive = require('./lessons-comprehensive-years3-6');
const fullContent = require('./lessons-full-content');
const year1Year2 = require('./lessons-curriculum');
const year3Year6 = require('./lessons-curriculum-y3-y6');
const extendedY5Y6 = require('./lessons-y5-y6-extended');

// Merge and enrich all lessons including extended Y5/Y6
const enrichLessons = (lessons) => {
  return lessons.map(lesson => ({
    ...lesson,
    content: lesson.content || `**Learn About ${lesson.concept}**\n\nThis is an important AI concept. Complete the activities below to master it!\n\n**Why This Matters:**\nUnderstanding ${lesson.concept} helps you learn how AI works in the real world.`,
    activities: lesson.activities || [
      { type: 'exploration', title: 'Explore', description: 'Think about ' + lesson.concept, duration: 5 },
      { type: 'interactive', title: 'Learn', description: 'Complete the task', duration: 15 },
      { type: 'project', title: 'Apply', description: 'Find a real-world example', duration: 7 },
      { type: 'quiz', title: 'Check', description: 'Answer reflection questions', duration: 3 }
    ]
  }));
};

// Combine all lessons: Comprehensive lessons (highest priority) + full content + curriculum + extended Y5/Y6
let allLessons = [
  ...comprehensiveLessons,        // Y1 comprehensive lessons (10 lessons with full detailed content)
  ...year3Year6Comprehensive,     // Y3-Y6 comprehensive lessons (where available)
  ...year1Year2,                  // Y1-Y2 base curriculum (as fallback)
  ...year3Year6,                  // Y3-Y6 base curriculum (as fallback)
  ...extendedY5Y6                 // Extended Y5 & Y6 lessons
];

// Remove duplicates - if same lesson ID appears multiple times, keep the first (comprehensive) version
const seenIds = new Set();
allLessons = allLessons.filter(lesson => {
  if (seenIds.has(lesson.id)) {
    return false;
  }
  seenIds.add(lesson.id);
  return true;
});

const enrichedLessons = enrichLessons(allLessons);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ensure db directory exists
const dbDir = path.join(__dirname, 'db');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Database setup
const db = new sqlite3.Database(path.join(__dirname, 'db/platform.db'), (err) => {
  if (err) console.error('Database error:', err);
  else console.log('✅ Connected to SQLite database');
});

const initDB = () => {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT,
      name TEXT,
      yearGroup INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      yearGroup INTEGER,
      lessonNumber INTEGER,
      term INTEGER,
      title TEXT,
      concept TEXT,
      duration INTEGER,
      content TEXT,
      activities JSON
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      lessonId TEXT,
      status TEXT DEFAULT 'started',
      score INTEGER,
      completedAt DATETIME,
      taskResponse JSON,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`);

    db.run(`INSERT OR IGNORE INTO users (email, password, name, yearGroup)
            VALUES (?, ?, ?, ?)`,
      ['student@example.com', 'password123', 'Demo Student', 1]
    );
  });
};

initDB();

// Use enriched lessons with full content
const lessonsData = enrichedLessons;

// Original test lessons (keeping first few for compatibility)
const originalLessons = [
  // YEAR 1 (Ages 5-6): What is AI? - KEPT FOR REFERENCE
  {
    id: 'Y1_L01',
    yearGroup: 1,
    lessonNumber: 1,
    term: 1,
    title: 'Meet Wren',
    concept: 'Introduction to Wren as helpful AI',
    duration: 5,
    interactiveTask: {
      type: 'name-input',
      description: 'Child enters name, Wren greets them',
      inputs: ['name'],
      successCriteria: ['nameProvided']
    },
    wrenDialogue: [
      'Hi! I just woke up! Can you help me learn?',
      'What\'s your name?',
      'Nice to meet you! I\'m Wren. I\'m an AI. That means I\'m a helpful robot.'
    ],
    visualAsset: {
      url: '/images/Y1_L01_meet_wren.svg',
      alt: 'Wren waking up with question marks around its head'
    },
    learningOutcome: 'Understand that Wren is an AI (helpful robot)'
  },
  {
    id: 'Y1_L02',
    yearGroup: 1,
    lessonNumber: 2,
    term: 1,
    title: 'Wren\'s First Colours',
    concept: 'Colour recognition and sorting',
    duration: 7,
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Drag coloured objects into matching buckets',
      items: [
        { id: 1, name: 'ball', colour: 'red' },
        { id: 2, name: 'car', colour: 'blue' },
        { id: 3, name: 'flower', colour: 'yellow' },
        { id: 4, name: 'book', colour: 'green' },
        { id: 5, name: 'star', colour: 'yellow' },
        { id: 6, name: 'cup', colour: 'red' }
      ],
      buckets: ['red', 'blue', 'yellow', 'green'],
      successCriteria: ['8+ correct']
    },
    wrenDialogue: [
      'I see colours everywhere! Can you help me sort them?',
      'Great job! You\'re teaching me!',
      'Oh! I made a mistake! Thank you for fixing it!'
    ],
    visualAsset: {
      url: '/images/Y1_L02_colours.svg',
      alt: 'Wren with coloured buckets and objects'
    },
    learningOutcome: 'Recognize and name colours; understand Wren learns from correction'
  },
  {
    id: 'Y1_L03',
    yearGroup: 1,
    lessonNumber: 3,
    term: 1,
    title: 'Wren\'s First Shapes',
    concept: 'Shape recognition (circle, square, triangle, rectangle)',
    duration: 7,
    interactiveTask: {
      type: 'selection-matching',
      description: 'Identify shapes in objects',
      items: [
        { id: 1, shape: 'circle', object: 'ball' },
        { id: 2, shape: 'square', object: 'box' },
        { id: 3, shape: 'triangle', object: 'tree' },
        { id: 4, shape: 'rectangle', object: 'door' },
        { id: 5, shape: 'circle', object: 'sun' },
        { id: 6, shape: 'square', object: 'tile' }
      ],
      options: ['circle', 'square', 'triangle', 'rectangle'],
      successCriteria: ['10+ correct']
    },
    wrenDialogue: [
      'What shape is this? I\'m learning!',
      'Yes! That\'s a [shape]!',
      'You\'re a great teacher!'
    ],
    visualAsset: {
      url: '/images/Y1_L03_shapes.svg',
      alt: 'Wren looking at shapes with thought bubbles'
    },
    learningOutcome: 'Recognize and name 4 basic shapes'
  },
  { id: 'Y1_L04', yearGroup: 1, lessonNumber: 4, term: 1, title: 'Sorting Games', concept: 'Pattern recognition through play', duration: 6, interactiveTask: { type: 'drag-drop-sorting', description: 'Sort animals by size', items: [{ id: 1, name: 'ant', colour: '#FF6B6B' }, { id: 2, name: 'elephant', colour: '#4ECDC4' }, { id: 3, name: 'bee', colour: '#FFE66D' }, { id: 4, name: 'whale', colour: '#95E1D3' }], buckets: ['small', 'big'], successCriteria: ['correct'] }, wrenDialogue: ['Which animals are big? Which are small?', 'You\'re sorting like a pro!', 'Great patterns!'], visualAsset: { url: '/images/Y1_L04_sorting.svg', alt: 'Various sized animals' }, learningOutcome: 'Understand size comparison and sorting' },
  { id: 'Y1_L05', yearGroup: 1, lessonNumber: 5, term: 2, title: 'Kindness Quiz', concept: 'Ethics - Is it kind to trick someone?', duration: 5, interactiveTask: { type: 'multiple-choice', description: 'Is this kind?', question: 'If Wren said she could do something but couldn\'t, would that be kind?', options: ['Yes, that\'s funny!', 'No, that\'s not kind'], successCriteria: ['answer selected'] }, wrenDialogue: ['Sometimes I make mistakes. Is that kind?', 'Let\'s talk about honesty!', 'You\'re very thoughtful!'], visualAsset: { url: '/images/Y1_L05_kindness.svg', alt: 'Wren looking uncertain' }, learningOutcome: 'Understand honesty and kindness' },
  { id: 'Y1_L06', yearGroup: 1, lessonNumber: 6, term: 2, title: 'Simple Rules', concept: 'How AI follows instructions', duration: 7, interactiveTask: { type: 'drag-drop-sorting', description: 'Help Wren follow the rule', items: [{ id: 1, name: 'apple', colour: '#FF6B6B' }, { id: 2, name: 'carrot', colour: '#FFA500' }, { id: 3, name: 'banana', colour: '#FFE66D' }, { id: 4, name: 'tomato', colour: '#FF6B6B' }], buckets: ['red things', 'other things'], successCriteria: ['correct'] }, wrenDialogue: ['I have a rule: put red things here!', 'Does this match my rule?', 'You understand rules!'], visualAsset: { url: '/images/Y1_L06_rules.svg', alt: 'Wren with rule cards' }, learningOutcome: 'Understand simple rule-following' },
  { id: 'Y1_L07', yearGroup: 1, lessonNumber: 7, term: 3, title: 'Teaching Wren', concept: 'Learning from examples', duration: 8, interactiveTask: { type: 'teaching-game', description: 'Show Wren examples of "happy" and "sad" faces', items: [{ id: 1, emoji: '😊', label: 'happy' }, { id: 2, emoji: '😢', label: 'sad' }, { id: 3, emoji: '😲', label: 'surprised' }], successCriteria: ['3+ examples'] }, wrenDialogue: ['Can you teach me what happy looks like?', 'Oh! I see the pattern!', 'Thank you for the examples!'], visualAsset: { url: '/images/Y1_L07_teaching.svg', alt: 'Wren learning from examples' }, learningOutcome: 'Understand that AI learns from examples' },
  { id: 'Y1_L08', yearGroup: 1, lessonNumber: 8, term: 3, title: 'Wren Makes Mistakes', concept: 'AI errors and how to fix them', duration: 6, interactiveTask: { type: 'correction-game', description: 'Help Wren when she makes mistakes', items: [{ id: 1, wrenGuess: 'This is red', actual: 'blue', image: '🔵' }], successCriteria: ['corrected'] }, wrenDialogue: ['Is this red?', 'Oh no! Thank you for fixing me!', 'I learn from mistakes!'], visualAsset: { url: '/images/Y1_L08_mistakes.svg', alt: 'Wren looking confused' }, learningOutcome: 'Understand AI can make mistakes and learn from them' },
  { id: 'Y1_L09', yearGroup: 1, lessonNumber: 9, term: 3, title: 'PE Project: Teaching Wren a Game', concept: 'Cross-curricular: Physical Education', duration: 10, interactiveTask: { type: 'project', description: 'Design a simple game for Wren', projectType: 'game-design', steps: ['Think of a simple game', 'Draw it', 'Teach Wren the rules'] }, wrenDialogue: ['What game should we play?', 'That sounds fun!', 'I love learning new games from you!'], visualAsset: { url: '/images/Y1_L09_game.svg', alt: 'Wren playing' }, learningOutcome: 'Design and teach a game; understand AI can learn new skills' },
  { id: 'Y1_L10', yearGroup: 1, lessonNumber: 10, term: 3, title: 'Review: What is AI?', concept: 'Summary of Year 1 learning', duration: 5, interactiveTask: { type: 'quiz', description: 'What have you learned about Wren?', items: [{ id: 1, question: 'What is Wren?', options: ['A helpful robot', 'A real person', 'A pet'] }, { id: 2, question: 'Can Wren learn?', options: ['Yes', 'No'] }], successCriteria: ['answered'] }, wrenDialogue: ['You\'ve taught me so much!', 'What was your favorite lesson?', 'You\'re an amazing AI teacher!'], visualAsset: { url: '/images/Y1_L10_review.svg', alt: 'Wren celebrating' }, learningOutcome: 'Review and consolidate Year 1 concepts' }
];

// Add Year 2-6 lessons
const addYear2Lessons = () => lessonsData.push(
  { id: 'Y2_L01', yearGroup: 2, lessonNumber: 1, term: 1, title: 'Patterns Everywhere', concept: 'Pattern recognition in the world', duration: 8, interactiveTask: { type: 'pattern-match', description: 'Find patterns in sequences', items: [], successCriteria: ['3+ patterns'] }, wrenDialogue: ['I see patterns everywhere!', 'Can you find patterns too?', 'Patterns help me understand the world!'], visualAsset: { url: '/images/Y2_L01_patterns.svg', alt: 'Colorful patterns' }, learningOutcome: 'Recognize patterns in data and nature' },
  { id: 'Y2_L02', yearGroup: 2, lessonNumber: 2, term: 1, title: 'Yes or No Decisions', concept: 'Decision trees and logic', duration: 8, interactiveTask: { type: 'decision-tree', description: 'Build a simple decision tree', items: [], successCriteria: ['tree created'] }, wrenDialogue: ['I make decisions with yes and no!', 'Can you help me decide?', 'Decisions are like a tree!'], visualAsset: { url: '/images/Y2_L02_decisions.svg', alt: 'Decision tree diagram' }, learningOutcome: 'Understand if-then logic' },
  { id: 'Y2_L03', yearGroup: 2, lessonNumber: 3, term: 1, title: 'Is Wren Being Fair?', concept: 'Introduction to fairness', duration: 7, interactiveTask: { type: 'ethics-discussion', description: 'Discuss fairness scenarios', items: [], successCriteria: ['answer'] }, wrenDialogue: ['Am I being fair?', 'Should AI be fair to everyone?', 'Let\'s think about this together!'], visualAsset: { url: '/images/Y2_L03_fair.svg', alt: 'Wren with scale' }, learningOutcome: 'Introduction to fairness in AI' },
  { id: 'Y2_L04', yearGroup: 2, lessonNumber: 4, term: 2, title: 'Animal Sorter Lab', concept: 'Classification task - science lab', duration: 10, interactiveTask: { type: 'classification', description: 'Sort animals by traits', items: [], successCriteria: ['8+ correct'] }, wrenDialogue: ['Let\'s organize animals!', 'What traits can you see?', 'You\'re a great classifier!'], visualAsset: { url: '/images/Y2_L04_animals.svg', alt: 'Different animals' }, learningOutcome: 'Understand classification and categories' },
  { id: 'Y2_L05', yearGroup: 2, lessonNumber: 5, term: 2, title: 'Data and Mistakes', concept: 'Bad data affects AI', duration: 8, interactiveTask: { type: 'data-quality', description: 'Find errors in data', items: [], successCriteria: ['errors found'] }, wrenDialogue: ['What if my data is wrong?', 'I might make mistakes!', 'Good data helps me learn well!'], visualAsset: { url: '/images/Y2_L05_data.svg', alt: 'Data with errors' }, learningOutcome: 'Data quality affects AI accuracy' },
  { id: 'Y2_L06', yearGroup: 2, lessonNumber: 6, term: 3, title: 'Story Generator Project', concept: 'Cross-curricular: English/Literacy', duration: 12, interactiveTask: { type: 'creative-project', description: 'Generate and create stories', projectType: 'story-writing', steps: ['Choose characters', 'Choose a setting', 'Create a story'] }, wrenDialogue: ['Let\'s tell a story!', 'What happens next?', 'You\'re a great storyteller!'], visualAsset: { url: '/images/Y2_L06_story.svg', alt: 'Story book' }, learningOutcome: 'AI can help create stories; explore creativity' }
);

const addYear3Lessons = () => lessonsData.push(
  { id: 'Y3_L01', yearGroup: 3, lessonNumber: 1, term: 1, title: 'Words and Meaning', concept: 'Natural Language Processing basics', duration: 8, interactiveTask: { type: 'text-input', description: 'Teach Wren word meanings', items: [], successCriteria: ['words entered'] }, wrenDialogue: ['What do words mean?', 'I\'m learning language!', 'Words help me understand!'], visualAsset: { url: '/images/Y3_L01_words.svg', alt: 'Words and meanings' }, learningOutcome: 'Introduction to how AI understands language' },
  { id: 'Y3_L02', yearGroup: 3, lessonNumber: 2, term: 1, title: 'Building a Chatbot', concept: 'Simple chatbot design', duration: 10, interactiveTask: { type: 'chatbot-builder', description: 'Create rules for a simple chatbot', items: [], successCriteria: ['responses created'] }, wrenDialogue: ['I can be a chatbot!', 'What should I say?', 'Let\'s build responses together!'], visualAsset: { url: '/images/Y3_L02_chatbot.svg', alt: 'Chat bubbles' }, learningOutcome: 'Understand basic chatbot logic' },
  { id: 'Y3_L03', yearGroup: 3, lessonNumber: 3, term: 1, title: 'Biased Data', concept: 'How data bias affects AI', duration: 8, interactiveTask: { type: 'bias-exploration', description: 'Explore biased training data', items: [], successCriteria: ['bias identified'] }, wrenDialogue: ['What if I only learn from some examples?', 'That could be unfair!', 'Balanced data is important!'], visualAsset: { url: '/images/Y3_L03_bias.svg', alt: 'Unbalanced data' }, learningOutcome: 'Understand data bias and its impact' },
  { id: 'Y3_L04', yearGroup: 3, lessonNumber: 4, term: 2, title: 'Text Analysis Lab', concept: 'Analyzing sentiment in text', duration: 10, interactiveTask: { type: 'sentiment-analysis', description: 'Analyze happy/sad words', items: [], successCriteria: ['analyzed'] }, wrenDialogue: ['Is this text happy or sad?', 'I\'m learning emotions!', 'Words carry feelings!'], visualAsset: { url: '/images/Y3_L04_sentiment.svg', alt: 'Emotion meter' }, learningOutcome: 'AI can analyze text sentiment' },
  { id: 'Y3_L05', yearGroup: 3, lessonNumber: 5, term: 2, title: 'Why Does Wren Know Only One Thing?', concept: 'Specialization in AI', duration: 8, interactiveTask: { type: 'ethics-discussion', description: 'Discuss AI limitations and specialization', items: [], successCriteria: ['answer'] }, wrenDialogue: ['I\'m good at some things, but not everything!', 'Is that fair?', 'Should I know everything?'], visualAsset: { url: '/images/Y3_L05_specialization.svg', alt: 'Wren with skill badges' }, learningOutcome: 'Understand AI specialization and limitations' },
  { id: 'Y3_L06', yearGroup: 3, lessonNumber: 6, term: 3, title: 'Story Generator Lab', concept: 'AI creative text generation', duration: 12, interactiveTask: { type: 'creative-ai', description: 'Generate stories with AI', projectType: 'story-generation', steps: ['Choose style', 'Enter prompt', 'Generate story'] }, wrenDialogue: ['Let\'s create stories together!', 'What should the story be about?', 'AI can help with creativity!'], visualAsset: { url: '/images/Y3_L06_generator.svg', alt: 'Story generator interface' }, learningOutcome: 'Understand AI text generation' }
);

const addYear4Lessons = () => lessonsData.push(
  { id: 'Y4_L01', yearGroup: 4, lessonNumber: 1, term: 1, title: 'Image Recognition', concept: 'Computer vision and image classification', duration: 10, interactiveTask: { type: 'image-classifier', description: 'Train image classifier', items: [], successCriteria: ['trained'] }, wrenDialogue: ['I can see pictures!', 'What do you see?', 'Let\'s recognize images together!'], visualAsset: { url: '/images/Y4_L01_vision.svg', alt: 'Computer vision' }, learningOutcome: 'Introduction to image recognition' },
  { id: 'Y4_L02', yearGroup: 4, lessonNumber: 2, term: 1, title: 'Train Your Own Classifier', concept: 'Machine learning lab - Teachable Machine', duration: 15, interactiveTask: { type: 'ml-training', description: 'Train a classifier with Teachable Machine', items: [], successCriteria: ['model trained'] }, wrenDialogue: ['Teach me to recognize things!', 'Show me examples!', 'I\'m learning your patterns!'], visualAsset: { url: '/images/Y4_L02_training.svg', alt: 'Training interface' }, learningOutcome: 'Hands-on ML - train an image classifier' },
  { id: 'Y4_L03', yearGroup: 4, lessonNumber: 3, term: 1, title: 'Who Decides?', concept: 'AI decision-making ethics', duration: 8, interactiveTask: { type: 'ethics-discussion', description: 'Discuss who makes AI decisions', items: [], successCriteria: ['answer'] }, wrenDialogue: ['Who should decide what I do?', 'Should humans or AI decide?', 'Ethics are important!'], visualAsset: { url: '/images/Y4_L03_decides.svg', alt: 'Person and AI' }, learningOutcome: 'Understand accountability in AI' },
  { id: 'Y4_L04', yearGroup: 4, lessonNumber: 4, term: 2, title: 'Stakeholder Ethics Lab', concept: 'Perspective-taking in AI ethics', duration: 10, interactiveTask: { type: 'stakeholder-analysis', description: 'Analyze different perspectives', items: [], successCriteria: ['analyzed'] }, wrenDialogue: ['Different people have different needs!', 'What does each person need?', 'AI should help everyone!'], visualAsset: { url: '/images/Y4_L04_stakeholders.svg', alt: 'Different people' }, learningOutcome: 'Understand stakeholder analysis' },
  { id: 'Y4_L05', yearGroup: 4, lessonNumber: 5, term: 2, title: 'Nature Spotter Project', concept: 'Cross-curricular: Geography/Nature', duration: 12, interactiveTask: { type: 'field-project', description: 'Identify plants and animals with AI', projectType: 'nature-spotting', steps: ['Take photos', 'Classify', 'Record findings'] }, wrenDialogue: ['Let\'s explore nature!', 'What creatures can you find?', 'I can help identify them!'], visualAsset: { url: '/images/Y4_L05_nature.svg', alt: 'Nature scenes' }, learningOutcome: 'Apply image recognition to real nature' },
  { id: 'Y4_L06', yearGroup: 4, lessonNumber: 6, term: 3, title: 'AI Decision Review', concept: 'Examining real AI decisions', duration: 10, interactiveTask: { type: 'case-study', description: 'Analyze how AI makes real decisions', items: [], successCriteria: ['analysis'] }, wrenDialogue: ['How do real AI systems decide?', 'Let\'s look at examples!', 'Critical thinking matters!'], visualAsset: { url: '/images/Y4_L06_realworld.svg', alt: 'Real-world AI' }, learningOutcome: 'Analyze real-world AI applications' }
);

const addYear5Lessons = () => lessonsData.push(
  { id: 'Y5_L01', yearGroup: 5, lessonNumber: 1, term: 1, title: 'Prediction Algorithms', concept: 'How AI predicts outcomes', duration: 10, interactiveTask: { type: 'prediction-lab', description: 'Explore predictive models', items: [], successCriteria: ['predictions'] }, wrenDialogue: ['I can predict things!', 'What do you think will happen?', 'Let\'s test predictions!'], visualAsset: { url: '/images/Y5_L01_predict.svg', alt: 'Prediction charts' }, learningOutcome: 'Understand predictive analytics' },
  { id: 'Y5_L02', yearGroup: 5, lessonNumber: 2, term: 1, title: 'Language Models Explained', concept: 'How large language models work', duration: 10, interactiveTask: { type: 'text-generation', description: 'Experiment with text prediction', items: [], successCriteria: ['generated'] }, wrenDialogue: ['I predict the next word!', 'How do I know what comes next?', 'Language patterns!'], visualAsset: { url: '/images/Y5_L02_llm.svg', alt: 'Text prediction' }, learningOutcome: 'Introduction to language models' },
  { id: 'Y5_L03', yearGroup: 5, lessonNumber: 3, term: 1, title: 'Deepfakes and Trust', concept: 'AI-generated content and authenticity', duration: 9, interactiveTask: { type: 'deepfake-detection', description: 'Identify real vs AI-generated', items: [], successCriteria: ['identified'] }, wrenDialogue: ['Is this real or made by AI?', 'Trust and truth matter!', 'Be critical of what you see!'], visualAsset: { url: '/images/Y5_L03_deepfakes.svg', alt: 'Fake detection' }, learningOutcome: 'Understand deepfakes and media literacy' },
  { id: 'Y5_L04', yearGroup: 5, lessonNumber: 4, term: 2, title: 'Data-Driven Lab', concept: 'Working with real datasets', duration: 12, interactiveTask: { type: 'data-analysis', description: 'Analyze real data', items: [], successCriteria: ['analysis'] }, wrenDialogue: ['Data tells stories!', 'What does this data show?', 'Let\'s discover patterns!'], visualAsset: { url: '/images/Y5_L04_data.svg', alt: 'Data visualization' }, learningOutcome: 'Data interpretation and analysis' },
  { id: 'Y5_L05', yearGroup: 5, lessonNumber: 5, term: 2, title: 'AI Newspaper Project', concept: 'Cross-curricular: Media Literacy', duration: 12, interactiveTask: { type: 'media-project', description: 'Create AI-generated news story', projectType: 'newspaper', steps: ['Research', 'Generate content', 'Fact-check'] }, wrenDialogue: ['Let\'s create a news story!', 'What should we report on?', 'Facts are important!'], visualAsset: { url: '/images/Y5_L05_news.svg', alt: 'Newspaper' }, learningOutcome: 'Apply AI to journalism; media literacy' },
  { id: 'Y5_L06', yearGroup: 5, lessonNumber: 6, term: 3, title: 'Responsible Innovation', concept: 'Responsible AI design', duration: 10, interactiveTask: { type: 'design-thinking', description: 'Design responsible AI', items: [], successCriteria: ['design'] }, wrenDialogue: ['How should AI be designed?', 'What makes AI responsible?', 'Let\'s design together!'], visualAsset: { url: '/images/Y5_L06_responsible.svg', alt: 'Design thinking' }, learningOutcome: 'Design thinking for responsible AI' }
);

const addYear6Lessons = () => lessonsData.push(
  { id: 'Y6_L01', yearGroup: 6, lessonNumber: 1, term: 1, title: 'Neural Networks', concept: 'How AI brains work', duration: 10, interactiveTask: { type: 'neural-network', description: 'Explore neural network concepts', items: [], successCriteria: ['explored'] }, wrenDialogue: ['I have a brain like humans!', 'Neurons connect ideas!', 'Learning is connection!'], visualAsset: { url: '/images/Y6_L01_neural.svg', alt: 'Neural network diagram' }, learningOutcome: 'Introduction to deep learning' },
  { id: 'Y6_L02', yearGroup: 6, lessonNumber: 2, term: 1, title: 'Recommendation Engines', concept: 'How algorithms recommend', duration: 10, interactiveTask: { type: 'recommendation-lab', description: 'Build a recommendation system', items: [], successCriteria: ['recommendations'] }, wrenDialogue: ['I can recommend things you\'ll like!', 'How do I know your taste?', 'Learning from patterns!'], visualAsset: { url: '/images/Y6_L02_recommend.svg', alt: 'Recommendation interface' }, learningOutcome: 'Understand algorithmic recommendations' },
  { id: 'Y6_L03', yearGroup: 6, lessonNumber: 3, term: 1, title: 'Regulation and Governance', concept: 'AI laws and ethics frameworks', duration: 10, interactiveTask: { type: 'governance-debate', description: 'Discuss AI regulation', items: [], successCriteria: ['debated'] }, wrenDialogue: ['Should AI be regulated?', 'What rules should there be?', 'Society decides!'], visualAsset: { url: '/images/Y6_L03_regulation.svg', alt: 'Legal framework' }, learningOutcome: 'Understand AI policy and governance' },
  { id: 'Y6_L04', yearGroup: 6, lessonNumber: 4, term: 2, title: 'AI and Employment', concept: 'How AI affects jobs and society', duration: 10, interactiveTask: { type: 'structured-debate', description: 'Debate AI and employment', items: [], successCriteria: ['argument'] }, wrenDialogue: ['Will AI change jobs?', 'What new jobs will emerge?', 'Let\'s think about the future!'], visualAsset: { url: '/images/Y6_L04_jobs.svg', alt: 'Future of work' }, learningOutcome: 'Socioeconomic implications of AI' },
  { id: 'Y6_L05', yearGroup: 6, lessonNumber: 5, term: 2, title: 'AI Ethics Capstone Project', concept: 'Cross-curricular: Citizenship', duration: 15, interactiveTask: { type: 'capstone-project', description: 'Design a responsible AI ethics policy', projectType: 'ethics-policy', steps: ['Identify issue', 'Research', 'Propose solution', 'Create policy document'] }, wrenDialogue: ['What ethical issues matter to you?', 'Let\'s design responsible AI!', 'Your ideas can shape the future!'], visualAsset: { url: '/images/Y6_L05_capstone.svg', alt: 'Policy document' }, learningOutcome: 'Synthesize learning into real-world ethics policy' },
  { id: 'Y6_L06', yearGroup: 6, lessonNumber: 6, term: 3, title: 'Future of AI Reflection', concept: 'Year 6 synthesis and reflection', duration: 8, interactiveTask: { type: 'reflection', description: 'Reflect on AI learning journey', items: [], successCriteria: ['reflected'] }, wrenDialogue: ['You\'ve learned so much!', 'What will you do with this knowledge?', 'You\'re ready to shape AI\'s future!'], visualAsset: { url: '/images/Y6_L06_future.svg', alt: 'Future vision' }, learningOutcome: 'Synthesize Year 6 and reflect on AI literacy journey' }
);

// Generate all lessons
addYear2Lessons();
addYear3Lessons();
addYear4Lessons();
addYear5Lessons();
addYear6Lessons();

// API ROUTES

app.get('/api/lessons', (req, res) => {
  res.json(lessonsData);
});

app.get('/api/lessons/:id', (req, res) => {
  const lesson = lessonsData.find(l => l.id === req.params.id);
  if (!lesson) return res.status(404).json({ error: 'Lesson not found' });
  res.json(lesson);
});

app.get('/api/lessons/year/:year', (req, res) => {
  const year = parseInt(req.params.year);
  const lessons = lessonsData.filter(l => l.yearGroup === year);
  res.json(lessons);
});

app.post('/api/tasks/submit', (req, res) => {
  const { userId, lessonId, taskResponse, duration } = req.body;

  if (!userId || !lessonId || !taskResponse) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.run(
    `INSERT INTO progress (userId, lessonId, status, taskResponse)
     VALUES (?, ?, ?, ?)`,
    [userId, lessonId, 'completed', JSON.stringify(taskResponse)],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        success: true,
        message: 'Task response recorded',
        progressId: this.lastID
      });
    }
  );
});

app.get('/api/progress/user/:userId', (req, res) => {
  const userId = req.params.userId;
  db.all(
    `SELECT * FROM progress WHERE userId = ? ORDER BY completedAt DESC`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    }
  );
});

app.post('/api/progress/complete', (req, res) => {
  const { userId, lessonId, score } = req.body;
  db.run(
    `UPDATE progress SET status = ?, score = ?, completedAt = CURRENT_TIMESTAMP
     WHERE userId = ? AND lessonId = ?`,
    ['completed', score || 100, userId, lessonId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, message: 'Lesson marked complete' });
    }
  );
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  db.get(
    `SELECT * FROM users WHERE email = ? AND password = ?`,
    [email, password],
    (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });
      res.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          yearGroup: user.yearGroup
        },
        token: 'demo-token-' + user.id
      });
    }
  );
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, name, yearGroup } = req.body;
  db.run(
    `INSERT INTO users (email, password, name, yearGroup) VALUES (?, ?, ?, ?)`,
    [email, password, name, yearGroup || 1],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        success: true,
        userId: this.lastID,
        message: 'User registered'
      });
    }
  );
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`\n✅ Server running on http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api`);
  console.log(`🎓 Frontend will be on http://localhost:3000\n`);
});

module.exports = app;
