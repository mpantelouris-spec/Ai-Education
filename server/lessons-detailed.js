// Comprehensive 30-minute lessons with activities and projects
// Each lesson includes: intro, exploration, activities, mini-project, assessment

const detailedLessons = [
  // ===== YEAR 1: WHAT IS AI? =====
  {
    id: 'Y1_L01', yearGroup: 1, lessonNumber: 1, term: 1,
    title: 'Meet Wren: Your AI Friend',
    concept: 'Introduction to AI as a helpful robot',
    duration: 30,
    content: `
**Welcome to AI Learning!**

Today you're meeting Wren, an AI—a computer program designed to be helpful, curious, and kind.

**What is AI?**
AI stands for "Artificial Intelligence." It's not a real person or a robot with metal parts (usually!). Instead, AI is code—instructions written by humans—that help computers learn and make decisions.

Think of AI like this: Just like YOU learn by seeing examples, AI learns the same way! If you see 100 red apples and 100 green apples, you learn what "red" and "green" mean. AI learns the exact same way.

**What makes Wren special?**
- Wren can LEARN from what you teach her
- Wren can make MISTAKES and learn from them
- Wren asks QUESTIONS when she's curious
- Wren is HONEST about what she doesn't know

**How does AI help in real life?**
- Smartphones recognize your face to unlock
- Netflix recommends shows you might like
- Doctors use AI to spot diseases in X-rays
- Cars use AI to drive themselves (sometimes!)
- Video games use AI for smart opponents

**Today's Goal:**
You'll teach Wren your name. When you do, you're already teaching an AI! You're becoming an AI trainer.
    `,
    activities: [
      {
        type: 'exploration',
        title: 'Spot AI in Your Life',
        description: 'Think of 3 things you use that might have AI in them. (Hint: your phone, games, YouTube recommendations!)',
        duration: 5
      },
      {
        type: 'interactive',
        title: 'Teach Wren Your Name',
        description: 'Type your name below. You\'re now teaching an AI!',
        duration: 8
      },
      {
        type: 'project',
        title: 'AI Detective',
        description: 'Find one thing in your home that uses AI. Draw a picture or write about it.',
        duration: 12
      },
      {
        type: 'quiz',
        title: 'Check Your Learning',
        questions: [
          'What is AI? (a) a robot (b) a computer program that learns (c) magic',
          'Can AI make mistakes? (a) Never (b) Yes, and it learns from them (c) Only once',
          'How did you teach Wren today?'
        ],
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'name-input',
      description: 'Tell Wren your name so you can start your learning adventure together!'
    },
    wrenDialogue: [
      'Hi! I just woke up! Can you help me learn?',
      'What\'s your name? I\'d love to know you!',
      'Nice to meet you! I\'m Wren. I\'m an AI. That means I\'m a helpful computer program.'
    ],
    learningOutcome: 'Understand that AI is a computer program that learns from examples, just like you do!'
  },

  {
    id: 'Y1_L02', yearGroup: 1, lessonNumber: 2, term: 1,
    title: 'Colors Everywhere: Teaching AI to See',
    concept: 'How AI learns through examples',
    duration: 30,
    content: `
**How does AI learn to recognize things?**

Imagine you've never seen colors before. Someone shows you:
- 10 red apples
- 10 red cars
- 10 red balloons

After seeing these examples, you'd say "Oh! RED is this color." You learned by seeing many examples.

**That's exactly how AI learns!**

When you show Wren lots of examples of RED things, she learns the pattern. Her code remembers: "When I see this color, I should call it RED."

But here's the tricky part: If you only show Wren RED apples, she might think "RED things are round and small." If you then show her a red truck, she's confused! "But that's BIG, not small!"

**This is why variety matters:**
- Show AI MANY different red things (small, big, round, square, etc.)
- Show AI many examples in different situations (sunny, shadowy, bright, dark)
- The more examples = the smarter the AI

**Real-World Example:**
When you take a photo with your phone, AI:
1. Looks at millions of tiny dots (pixels)
2. Finds patterns (this group of pixels = a face)
3. Recognizes what's in the photo

**Today's Activity:**
You're the teacher! Sort colors into buckets. Each time you correctly sort, you're teaching Wren what colors mean. The more examples you give, the smarter she becomes!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'Color Hunt',
        description: 'Look around your room. Find objects of each color: red, blue, yellow, green. Draw or list them.',
        duration: 5
      },
      {
        type: 'interactive',
        title: 'Sort Colors for Wren',
        description: 'Drag colored items into the correct color buckets. You\'re teaching Wren!',
        duration: 10
      },
      {
        type: 'project',
        title: 'Make a Color Collection',
        description: 'Cut pictures from magazines or draw items of ONE color. Teach Wren that color by showing her your collection.',
        duration: 10
      },
      {
        type: 'quiz',
        title: 'Understanding Learning',
        questions: [
          'How does AI learn colors?',
          'Why do you need to show AI MANY examples?',
          'If AI only saw red apples, what might it think about red things?'
        ],
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Help Wren learn colors by sorting objects into buckets',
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
      'I see colors everywhere! Can you help me understand them?',
      'You\'re teaching me patterns! Look how smart I\'m becoming!',
      'The more examples you show me, the better I understand!'
    ],
    learningOutcome: 'AI learns by seeing many examples. The more varied examples you show, the smarter the AI becomes.'
  },

  {
    id: 'Y1_L03', yearGroup: 1, lessonNumber: 3, term: 1,
    title: 'Shapes in the World',
    concept: 'Pattern recognition and categorization',
    duration: 30,
    content: `
**Shapes Are Everywhere!**

Look around right now:
- Windows are rectangles
- Clocks are circles
- Trees are triangles (sometimes!)
- Tiles on the floor are squares

When AI learns shapes, it's learning PATTERNS. The pattern of a circle is "round, no corners, connects back to itself."

**How AI Recognizes Shapes:**
1. It looks at the OUTLINE of something
2. It counts CORNERS (circle = 0, triangle = 3, square = 4, rectangle = 4)
3. It checks if the SIDES are equal
4. It remembers: "This pattern = TRIANGLE"

**Why Does This Matter?**
Real AI systems use shape recognition for:
- Recognizing faces (face shape, eye shape, nose shape)
- Reading handwriting (each letter has a shape)
- Medical imaging (doctors ask AI to spot shapes that mean disease)
- Sorting objects in factories

**The Challenge:**
A circle and a wheel look similar, but they're different:
- Circle = a flat shape
- Wheel = something that SPINS

AI has to learn the difference by looking at CONTEXT and MORE EXAMPLES.

**Today:**
You'll help Wren recognize shapes in real objects. You're teaching her that shapes aren't just abstract—they're EVERYWHERE in nature and in things we make!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'Shape Scavenger Hunt',
        description: 'Find 5 objects in your home with these shapes: circle, square, triangle, rectangle. Take photos or draw them.',
        duration: 5
      },
      {
        type: 'interactive',
        title: 'Match Objects to Shapes',
        description: 'For each object, choose its shape. You\'re teaching Wren to recognize shapes!',
        duration: 10
      },
      {
        type: 'project',
        title: 'Shape Explorer Game',
        description: 'Play "I Spy" with shapes. Find objects around you and describe their shapes without saying the name. Can a friend guess?',
        duration: 10
      },
      {
        type: 'quiz',
        title: 'Shape Mastery',
        questions: [
          'How does AI recognize shapes? By looking at...',
          'What shape is a basketball? What shape is a basketball court?',
          'Can two different things have the same shape?'
        ],
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'selection-matching',
      description: 'Look at objects and pick their shape',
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
      'Shapes are everywhere! Help me understand them.',
      'I see! That ball is a CIRCLE. A ball and the sun are both circles!',
      'You\'re making me smarter by showing me patterns!'
    ],
    learningOutcome: 'AI recognizes shapes by learning patterns. The same shape appears in many different objects in the real world.'
  },

  // More Year 1 lessons (abbreviated for space - continue pattern)
  {
    id: 'Y1_L04', yearGroup: 1, lessonNumber: 4, term: 1,
    title: 'Big, Small, Medium: Understanding Size',
    concept: 'Comparative learning and scale',
    duration: 30,
    content: `
**The Universe Has Different Sizes!**

An ant is TINY. A whale is HUGE. A dog is in-between.

When AI learns about size, it learns RELATIONSHIPS:
- An ant is smaller than a dog
- A dog is smaller than a whale
- A whale is bigger than both

**How Size Helps AI:**
When a doctor uses AI to examine an X-ray, the AI looks at SIZE:
- Normal lung = certain size
- Diseased lung = different size
- The AI says "Something is different here!"

When facial recognition works, AI measures:
- Distance between eyes
- Size of nose relative to face
- Size of ears
These measurements create a unique "face pattern"

**The Tricky Part:**
A tiny elephant vs. a giant ant:
- The ant might look BIGGER in a picture (if it's close to camera)
- But the ant is actually much smaller in REAL LIFE
- AI has to learn the DIFFERENCE between picture size and real size

**Real Example:**
When you play video games, AI learns the size of:
- The player character
- Enemies (bigger = stronger?)
- Weapons (bigger = more powerful?)
- The map (how far can you walk?)

This helps AI understand game strategy!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'Size Comparison Challenge',
        description: 'Find 3 small things, 3 medium things, 3 large things. Arrange them from smallest to largest.',
        duration: 5
      },
      {
        type: 'interactive',
        title: 'Teach Wren About Sizes',
        description: 'Sort animals by size from tiny to giant',
        duration: 10
      },
      {
        type: 'project',
        title: 'Size Matters Game',
        description: 'Create size categories: tiny (fits in hand), medium (size of shoe), large (bigger than you). Classify household items.',
        duration: 10
      },
      {
        type: 'quiz',
        title: 'Size Understanding',
        questions: [
          'Why does AI need to understand size?',
          'Is an ant in a photo always smaller than an elephant in the same photo?',
          'How could knowing sizes help a robot?'
        ],
        duration: 5
      }
    ],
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
      'Some things are so tiny! Some are so big! Help me understand sizes.',
      'A whale is much bigger than an ant! But how much bigger?',
      'Understanding size helps me understand the world!'
    ],
    learningOutcome: 'Size is an important pattern AI learns. Comparing sizes helps AI understand relationships in the world.'
  }
  // ... Continue with more detailed lessons for Y1, Y2, Y3, Y4, Y5, Y6
  // Each following the same detailed pattern with multiple activities, projects, and AI concepts
];

module.exports = detailedLessons;
