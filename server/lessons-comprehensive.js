// Comprehensive, detailed, fun lessons for all 180 courses

const comprehensiveLessons = [
  // ===== YEAR 1 LESSON 1: Meet Wren =====
  {
    id: 'Y1_L01', yearGroup: 1, lessonNumber: 1, term: 1,
    title: 'Meet Wren: Your AI Friend',
    concept: 'Understanding what AI is',
    duration: 30,
    content: `
ðŸ¤– # 🤖 WHAT IS AI? 🤖

Imagine you have a robot friend made of CODE (computer instructions), not metal. That's AI!

---

AI means "Artificial Intelligence" - it's a computer program that can LEARN, THINK (sort of), and MAKE DECISIONS, just like you do.

---

# 💭 HOW IS AI LIKE YOU? 💭
- You learn by seeing examples â†’ AI learns by seeing examples
- You remember patterns â†’ AI remembers patterns
- You make decisions â†’ AI makes decisions
- You can make mistakes â†’ AI can make mistakes (and learn from them!)

---

# 📱 REAL EXAMPLE: Your Smartphone 📱
Your phone has AI that:
âœ“ Recognizes YOUR FACE to unlock
âœ“ Suggests friends for photos
âœ“ Predicts the next word you'll type
âœ“ Filters out spam messages

---

The phone learned these skills from MILLIONS of examples, just like you learn from seeing many things!

---

# 🌍 WHERE IS AI RIGHT NOW? 🌍

ðŸ  At Home:
- Smart speakers (Alexa, Google Home)
- Game consoles (they learn to beat you!)
- Refrigerators (can suggest recipes)
- Robot vacuums (learn your home)

ðŸŽ® In Games:
- Game enemies get smarter as they play you
- They LEARN your patterns
- They PREDICT what you'll do next

ðŸ¥ In Hospitals:
- AI helps doctors find diseases
- Analyzes X-rays and blood tests
- Saves lives by catching problems early

ðŸš— In Cars:
- Self-driving cars use AI to see the road
- AI recognizes: pedestrians, stop signs, other cars
- Makes split-second safety decisions

---

# ⭐ KEY IDEA TO REMEMBER: ⭐

---

AI isn't magic. It's not alive. It's just a SMART PROGRAM that learned from seeing many examples of how to do something.

---

# 💜 WREN IS AN AI LIKE THIS: 💜
- Wren learns when you TEACH her
- Wren makes MISTAKES (that's normal!)
- Wren gets SMARTER with more examples
- Wren is HONEST about what she doesn't know
- Wren wants to HELP and learn from YOU

---

# 🎯 YOUR JOB TODAY: 🎯

Help Wren learn by introducing yourself. When you tell Wren your name, you're teaching her about YOU. That's how AI learns!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ” AI Scavenger Hunt',
        description: 'Walk around your home for 5 minutes. Find 5 things that might have AI in them. Write or draw them. HINT: Look for things that are "smart" or connected to the internet or your phone.',
        duration: 5,
        tips: 'Smart TV? Smart watch? Your phone? Game console? Smart lights? All could have AI!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¤ Introduce Yourself',
        description: 'Tell Wren your name! Type it below. You\'re now teaching an AI about you!',
        duration: 8,
        tips: 'After you enter your name, Wren will remember it. That\'s how AI learns - by remembering what you teach it!'
      },
      {
        type: 'project',
        title: 'ðŸ“¸ AI Detective Mission',
        description: 'Take a photo of ONE thing in your home that uses AI. Or draw it and label it with what AI it uses and what that AI does.',
        duration: 12,
        tips: 'Your TV, phone, game controller, smart speaker, smart lights, refrigerator, or microwave all might use AI. Choose one and explain what AI power it has.'
      },
      {
        type: 'quiz',
        title: 'â“ Did You Learn?',
        description: '1) # 🤖 WHAT IS AI? 🤖 2) Can AI learn? 3) Find 2 examples of AI in your home',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'name-input',
      description: 'Tell Wren your name - you\'re becoming an AI trainer! ðŸŽ“'
    },
    wrenDialogue: [
      'Hi! I just woke up! I\'m Wren. I\'m an AI - a computer program that learns!',
      'What\'s your name? I\'d love to know who I\'m learning from!',
      'Wow! Nice to meet you! You\'re already teaching me!'
    ],
    learningOutcome: 'AI is a computer program that learns from examples, just like you do!'
  },

  // ===== YEAR 1 LESSON 2: Colors =====
  {
    id: 'Y1_L02', yearGroup: 1, lessonNumber: 2, term: 1,
    title: 'Colors Everywhere: Teaching AI to See',
    concept: 'How AI learns through examples',
    duration: 30,
    content: `
ðŸŒˆ HOW DOES AI LEARN COLORS?
Pretend you've NEVER SEEN COLORS before. Someone shows you:
- 10 RED apples
- 10 RED cars
- 10 RED balloons
- 10 RED shirts
- 10 RED flowers

After seeing these, you'd say: "OH! RED is this color!"

THAT'S EXACTLY HOW AI LEARNS!
Each time you show AI a red thing, its brain (the computer code) remembers: "Hmm, this pattern looks like RED." After seeing 50 red things, it gets really good at spotting red!

---

THE SECRET SAUCE: VARIETY
Here's the TRICK: If you only show AI RED APPLES, it might think:
- "RED things are round"
- "RED things are food"
- "RED things grow on trees"

---

Then you show it a RED TRUCK and it's confused! "But that's not round! It's not food! It doesn't grow!"

---

SOLUTION: Show AI DIFFERENT RED THINGS- Red apples (round, small, food)
- Red cars (big, metal, vehicles)
- Red balloons (round, light, toys)
- Red shirts (flat, fabric, clothing)
- Red flowers (small, delicate, plants)
- Red fire trucks (huge, metal, emergency vehicles)

When you show AI red things that are BIG and SMALL, FOOD and TOYS, ROUND and SQUARE, it learns: "RED can be ANY SIZE, ANY SHAPE, ANY PURPOSE. Red is just a COLOR!"

---

REAL WORLD EXAMPLE: Your Phone's Camera
Your phone's AI learns to recognize colors so it can:
âœ“ Make photos look good (adjust the right colors)
âœ“ Find things in photos (show me all the blue objects)
âœ“ Recognize your face (red for lips, pink for skin, brown for eyes)

---

How? By learning from MILLIONS of photos with labeled colors!

ANOTHER EXAMPLE: Traffic Lights
Self-driving cars use AI to see colors:
- RED light = STOP
- GREEN light = GO
- YELLOW light = CAUTION

---

The AI learned by seeing:
- Red lights at 1000 intersections
- Red lights in sun, rain, night
- Red lights close and far away
- Red lights bright and faded

Now it can spot ANY red traffic light!

---

WHY MORE EXAMPLES = SMARTER AI
Think of it like YOU learning a new sport:
- After 1 try, you're terrible
- After 10 tries, you're not great
- After 100 tries, you're pretty good
- After 1000 tries, you're excellent!

---

AI is the SAME:
- 10 examples = barely works
- 100 examples = works okay
- 1000 examples = works pretty well
- 1,000,000 examples = works really really well!

---

# 🎯 YOUR JOB TODAY: 🎯You're the teacher! Sort colored objects into color buckets. Each sort teaches Wren what colors mean. The more you sort, the smarter she becomes!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸŽ¨ Color Collection Hunt',
        description: 'Find 5 DIFFERENT RED things, 5 DIFFERENT BLUE things, 5 DIFFERENT YELLOW things around your home. They should be different shapes, sizes, and purposes. Draw them or write them down. (Example: red apple, red toy car, red shirt, red crayon, red blanket)',
        duration: 5,
        tips: 'The MORE DIFFERENT the items, the better Wren learns! Don\'t just find red paper in different spots - find RED THINGS OF DIFFERENT TYPES!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Teach Wren Colors with Drag & Drop',
        description: 'Drag colored items into matching color buckets. Each time you get one right, Wren learns that color a little better. Try to get them all right to show Wren lots of examples!',
        duration: 10,
        tips: 'If you make mistakes, don\'t worry! AI learns from mistakes too. That\'s how you teach it what NOT to do!'
      },
      {
        type: 'project',
        title: 'ðŸ–¼ï¸ Make a Color Collection Poster',
        description: 'Pick ONE color (red, blue, yellow, or green). Find or draw 10 DIFFERENT things that color. Make a poster or list. Write what they are. This teaches Wren that one color can be MANY DIFFERENT THINGS!',
        duration: 12,
        tips: 'Example: For BLUE: sky, ocean, blueberries, blue jeans, blue crayon, blue toy car, blue marker, blue balloon, blue book, blue paint'
      },
      {
        type: 'quiz',
        title: 'ðŸŽ“ Color Master Quiz',
        description: '1) Why does AI need to see MANY examples? 2) If AI only saw red apples, what might it think? 3) Why is variety important when teaching?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Drag colored items into buckets - help Wren learn colors!',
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
      'I see colors everywhere! But I don\'t understand them yet.',
      'Oh! When you show me many red DIFFERENT things, I see the pattern!',
      'The more examples you give me, the smarter I become!'
    ],
    learningOutcome: 'AI learns from many varied examples. MORE DATA = SMARTER AI!'
  },

  // ===== YEAR 1 LESSON 3: Shapes =====
  {
    id: 'Y1_L03', yearGroup: 1, lessonNumber: 3, term: 1,
    title: 'Shapes All Around: Pattern Recognition',
    concept: 'AI recognizes patterns and shapes in the world',
    duration: 30,
    content: `
ðŸ”· SHAPES ARE EVERYWHERE!
Look around right now. Do you see:
- Circles: clocks, pizza, plates, sun, balls
- Squares: tiles, windows, boxes, chess boards
- Triangles: trees (from far away), roofs, slices of pizza
- Rectangles: doors, books, your phone, TV screens

WHAT IS A SHAPE?
A shape is a PATTERN. It's a way objects are OUTLINED or FORMED.

- Circle: No corners, completely round, continuous curved line
- Triangle: 3 corners, 3 sides
- Square: 4 equal sides, 4 equal corners, same length on all sides
- Rectangle: 4 sides, opposite sides are equal length

---

HOW DOES AI RECOGNIZE SHAPES?
Imagine you're Wren. Someone shows you MANY circles:
- Coins (shiny circles)
- Plates (flat white circles)
- Pizzas (circles with toppings)
- Wheels (circles that spin)
- Donuts (circles you eat)

After seeing 100 circles, you learn the PATTERN: "Oh! A circle is round with no corners and continuous curved edges!"

---

Then AI learns:
1. Count the CORNERS (circle = 0 corners)
2. Measure the SIDES (circle = no sides, just one continuous curve)
3. Check if it's CLOSED (is the line complete?)
4. Compare to what it learned before
5. Say "CIRCLE!"

---

REAL-WORLD AI USING SHAPES:
ðŸ¥ Hospitals: Doctors use AI to find shapes:
- "Is that tumor shape normal or dangerous?"
- "Does this heart shape look healthy?"
- AI compares shapes to thousands of healthy and sick hearts

ðŸ¤– Factories: Robots use shape to sort objects
- "This is triangular - put it in pile A"
- "This is rectangular - put it in pile B"
- Shape helps them organize things SUPER FAST

ðŸŽ® Video Games: AI recognizes shapes
- Player character = certain shape
- Enemies = different shape
- Obstacles = specific shapes
- Game AI learns shapes so it can find YOU!

ðŸ“± Your Phone Camera: Face recognition uses shapes!
- Eyes = circles
- Face = oval/round shape
- Nose = triangle-ish shape
- When phone sees THIS PATTERN of shapes in THIS ARRANGEMENT, it says "THAT'S A FACE!"

---

THE TRICKY PART: SAME SHAPE, DIFFERENT SIZES
A tiny circle (coin) and a HUGE circle (swimming pool) are BOTH circles!
- Same shape pattern (round, no corners)
- VERY different sizes

---

AI must learn: "Round = circle, whether TINY or GIANT!"

---

THE EVEN TRICKIER PART: SAME SHAPE, DIFFERENT ROTATION
A square looks like a square: â¬œ

But what if it's rotated like a diamond? â—‡

Is that STILL a square? YES! It's just rotated!

---

AI must learn shapes even when they're TURNED, ROTATED, FLIPPED, or REFLECTED.

---

# 🎯 YOUR JOB TODAY: 🎯
Help Wren recognize shapes by matching objects to their shape categories. The more objects you show her, the better she recognizes shapes in the REAL WORLD!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ” Shape Scavenger Hunt',
        description: 'Walk around your home and find 5 CIRCLES, 5 SQUARES, 5 TRIANGLES, and 5 RECTANGLES. They can be different sizes! Write them down or draw them. EXAMPLES: Circle = clock, coin, plate, ball, sun. Square = tile, dice, box face. Triangle = slice of pizza, roof corner, tree shape. Rectangle = door, book, window, phone.',
        duration: 5,
        tips: 'Look UP (ceiling), DOWN (floor), and SIDEWAYS! The shapes you find will help Wren learn!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Match Objects to Shapes',
        description: 'I will show you different objects. You decide what shape each one is! Drag each object into the correct shape bucket (circle, square, triangle, or rectangle). Try to get them all right - that\'s how Wren learns shapes!',
        duration: 10,
        tips: 'Don\'t overthink it! If it looks round = circle. If it has 3 corners = triangle. You\'re the teacher!'
      },
      {
        type: 'project',
        title: 'ðŸŽ¨ Create a Shape Poster',
        description: 'Pick ONE shape (circle, square, triangle, or rectangle). Find or draw 10 DIFFERENT things that have that shape. Make a poster, collage, or list. Label each one. For example, if you choose CIRCLES, your list might be: coin, pizza, plate, ball, clock, sun, donut, tire, steering wheel, basketball. This teaches Wren that ONE SHAPE can appear in MANY DIFFERENT THINGS!',
        duration: 12,
        tips: 'The MORE DIFFERENT your examples, the smarter Wren becomes! A coin, pizza, and steering wheel are all circles but VERY different!'
      },
      {
        type: 'quiz',
        title: 'â“ Shape Master Challenge',
        description: '1) What makes a shape a CIRCLE? 2) Can a rotated square still be a square? 3) Why is it important for AI to recognize shapes in different sizes?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Drag objects into their shape buckets!',
      items: [
        { id: 1, name: 'clock', shape: 'circle' },
        { id: 2, name: 'box', shape: 'square' },
        { id: 3, name: 'tree', shape: 'triangle' },
        { id: 4, name: 'door', shape: 'rectangle' },
        { id: 5, name: 'ball', shape: 'circle' },
        { id: 6, name: 'tile', shape: 'square' },
        { id: 7, name: 'slice of pizza', shape: 'triangle' },
        { id: 8, name: 'window', shape: 'rectangle' }
      ],
      buckets: ['circle', 'square', 'triangle', 'rectangle']
    },
    wrenDialogue: [
      'Shapes are patterns! I see them everywhere!',
      'When you show me different circles, I learn what makes a circle special!',
      'Thank you for teaching me to recognize shapes!'
    ],
    learningOutcome: 'AI recognizes shapes by learning patterns. Same shape can appear in many different objects and sizes!'
  },

  // ===== YEAR 1 LESSON 4: Size and Scale =====
  {
    id: 'Y1_L04', yearGroup: 1, lessonNumber: 4, term: 1,
    title: 'Size Matters: Understanding Scale and Measurement',
    concept: 'AI learns to compare sizes and understand scale relationships',
    duration: 30,
    content: `
ðŸ“ THE UNIVERSE HAS DIFFERENT SIZES!
Think about these things:
- An ANT is TINY (1 centimeter!)
- A DOG is medium (maybe 50 centimeters)
- A CAR is BIG (4-5 meters long)
- An ELEPHANT is HUGE (7 meters!)
- A WHALE is MASSIVE (30 meters! Bigger than a school bus!)

But here's the crazy thing: A TINY DOG looks like a BIG ANT if the ant is CLOSE to you!
An ant RIGHT IN FRONT of your eye looks bigger than a whale on the other side of the ocean!

---

HOW DOES AI UNDERSTAND SIZE?
AI learns sizes THREE WAYS:

1. MEASUREMENTS:
   - How long is it? (length)
   - How tall is it? (height)
   - How wide is it? (width)
   - How much does it weigh? (weight)

2. RELATIONSHIPS:
   - Ant < Dog < Elephant < Whale
   - This one is SMALLER than that one
   - This one is BIGGER than that one

3. CONTEXT - THE TRICKY PART!   - A coin close to your camera LOOKS bigger than a mountain far away
   - Your phone is small BUT it looks HUGE if it's right in front of the camera
   - AI must learn: PICTURE SIZE â‰  REAL SIZE

---

REAL-WORLD EXAMPLE: YOUR PHONE'S CAMERA
When your phone recognizes YOUR FACE:
- Your face close = BIGGER in the photo
- Your face far away = SMALLER in the photo
- Holding phone up close = HUGE face in photo
- Holding phone at arm's length = SMALLER face in photo

But your phone says "HI [YOUR NAME]!" in ALL these situations!

---

WHY? Because AI learned faces are RECOGNIZED by PATTERNS (eyes, nose, mouth position) NOT by SIZE. It learned:
- Small face = you far away = still you
- Large face = you close = still you
- Real size doesn't change what the face IS

---

REAL-WORLD EXAMPLE: SELF-DRIVING CARS
A self-driving car must understand SIZE to drive safely!

- Tiny bicycle â†’ needs less space to swerve
- Medium car â†’ medium space needed
- Huge truck â†’ lots of space needed
- Small child â†’ VERY DANGEROUS, must brake HARD

---

The car's AI learns: BIGGER = MORE DANGEROUS. SMALLER = LESS DANGEROUS.
The closer the object, the bigger it appears in the camera. AI must calculate:
- Real distance = how much brake to use
- Real size = how careful to be
- Real speed = time until crash

---

REAL-WORLD EXAMPLE: HOSPITALS
Doctors use AI to find tumors (bad growths) in X-rays:

- Normal lung size = certain measurements
- Diseased lung = different size
- Tumor size matters = big tumor is more serious

---

AI learns: "A healthy lung should be about THIS big. This lung is BIGGER. Something's wrong!"

---

THE GAME: LEARNING FROM EXAMPLES
Imagine you're teaching Wren about REAL SIZE (not picture size). You show her:

ANTS (TINY)- Always 1-2 centimeters
- Never bigger
- Picture = life-size (tiny photo)

DOGS (MEDIUM)- Usually 30-60 centimeters tall
- Much bigger than ants
- Picture = shows they're medium

WHALES (MASSIVE)- 20-30 meters long!
- Bigger than houses!
- Picture = still looks huge because they ARE huge

After seeing 100 examples, Wren learns: Ants stay TINY. Dogs stay MEDIUM. Whales stay MASSIVE.

Even if you show her a HUGE photo of an ant, she knows: "That's a big PICTURE of a tiny ANT."
# 🎯 YOUR JOB TODAY: 🎯
Sort animals by their REAL SIZE, not how they look in pictures. Teach Wren that real size is different from picture size!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ“ Size Comparison Hunt',
        description: 'Find items around your home that are: TINY (smaller than your finger), MEDIUM (size of your hand), and LARGE (bigger than your head). Measure them if you can! Write them down or draw them. Examples: TINY = button, coin, pencil eraser. MEDIUM = book, plate, toy. LARGE = pillow, backpack, chair.',
        duration: 5,
        tips: 'Try to find VERY different types of objects! A tiny button and a tiny pebble are both tiny but DIFFERENT!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Sort Animals by REAL Size',
        description: 'I\'ll show you 8 different animals. Your job: drag each one into the correct size bucket (TINY, MEDIUM, or GIANT) based on their REAL SIZE in the world, NOT picture size. A photo might make a tiny ant look big, but you know ants are ACTUALLY tiny! Sort by real size!',
        duration: 10,
        tips: 'Think about real animals! How big is a real ant? How big is a real elephant? Not the picture - the REAL thing!'
      },
      {
        type: 'project',
        title: 'ðŸ“Š Make a Size Measurement Chart',
        description: 'Pick 5 animals or objects and MEASURE them (or estimate if you can\'t measure). Make a chart showing their sizes from smallest to largest. Example: Ant (1cm) â†’ Cat (30cm) â†’ Dog (50cm) â†’ Elephant (300cm) â†’ Whale (2500cm). Draw or write each one with its size. This teaches Wren real measurements!',
        duration: 12,
        tips: 'You can estimate! You know an ant is smaller than your finger. You know an elephant is taller than your house. Close guesses teach Wren just as well!'
      },
      {
        type: 'quiz',
        title: 'â“ Size Expert Quiz',
        description: '1) Why is a big PICTURE of an ant different from a BIG ANT? 2) If you see a whale far away, why does it look smaller than a dog close up? 3) Why does a self-driving car need to know real size?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'drag-drop-sorting',
      description: 'Sort animals by real size!',
      items: [
        { id: 1, name: 'ant', size: 'tiny' },
        { id: 2, name: 'elephant', size: 'giant' },
        { id: 3, name: 'bee', size: 'tiny' },
        { id: 4, name: 'whale', size: 'giant' },
        { id: 5, name: 'ladybug', size: 'tiny' },
        { id: 6, name: 'giraffe', size: 'giant' },
        { id: 7, name: 'house mouse', size: 'medium' },
        { id: 8, name: 'bear', size: 'giant' }
      ],
      buckets: ['tiny', 'medium', 'giant']
    },
    wrenDialogue: [
      'Some things are SO TINY! Some things are HUGE!',
      'Real size is different from picture size! That\'s a big idea!',
      'Thank you for teaching me to measure the world!'
    ],
    learningOutcome: 'AI learns real measurements and scale. Picture size â‰  real size. Context matters!'
  },

  // ===== YEAR 1 LESSON 5: Sounds =====
  {
    id: 'Y1_L05', yearGroup: 1, lessonNumber: 5, term: 2,
    title: 'Sounds All Around: Teaching AI to Hear',
    concept: 'How AI learns to recognize and understand sounds',
    duration: 30,
    content: `
ðŸ”Š THE WORLD IS FULL OF SOUNDS!
Right now, even if it's quiet, you can hear:
- Your breathing (in and out)
- Your heartbeat (if you listen carefully)
- The hum of a refrigerator (if one is nearby)
- Traffic outside (cars, trucks, buses)
- Birds (chirping, singing)
- People talking (voices)
- Music (from speakers, radios, instruments)

WHAT IS SOUND?
Sound is VIBRATIONS traveling through the AIR.

When you SPEAK, your vocal cords vibrate. This creates waves of vibration that travel through air to other people's ears. Those vibrations travel through your ear and your brain says: "OH! THAT'S A VOICE!"

When a DOG BARKS, the dog's body vibrates. This creates SOUND WAVES that travel. Your brain hears and says: "THAT'S A DOG!"

Every sound has:
- PITCH (high or low): A bird's chirp is HIGH. Thunder is LOW.
- VOLUME (quiet or loud): A whisper is QUIET. A scream is LOUD.
- RHYTHM (pattern): Music has rhythm. Speech has rhythm.
- DURATION (short or long): A click is SHORT. A held note is LONG.

---

HOW DOES AI LEARN SOUNDS?
Just like AI learns colors and shapes, AI learns sounds by seeing (or hearing) MANY EXAMPLES.

Show AI 1000 DOGS BARKING:
- Dog barks when excited
- Dog barks when alert
- Dog barks when scared
- Dog barks when greeting you
- Dog barks when playing

Dog barks sound SIMILAR even though the situation is different!

After 1000 examples, AI learns: "THAT PATTERN OF VIBRATIONS = DOG BARK!"
Even if it hears a bark it's never heard before, AI says: "THAT'S A DOG BARKING!"

---

REAL-WORLD AI USING SOUNDS:
ðŸŽ¤ Your Phone's Voice Assistant (Alexa, Google Assistant, Siri)
These use AI to:
- Recognize YOUR VOICE ("That's [User Name]!")
- Understand YOUR WORDS ("Turn on the lights")
- Respond CORRECTLY ("Okay, turning on the lights!")

---

How? By learning from MILLIONS of voices saying MILLIONS of things!

ðŸ“± Speech-to-Text
Your phone can turn your TALKING into WRITING!

"Hey Siri, call Mom" â†’ Your phone turns sound into words â†’ Calls your mom!

---

How? AI learned what word-sounds like: "call," "Mom," "hey," etc.

ðŸš— Self-Driving Cars
Cars with AI listen to SOUNDS to understand:
- Honking horns (other cars!)
- Sirens (emergency vehicles - MOVE!)
- Screeching brakes (danger ahead!)
- People yelling (something's wrong!)

ðŸ¥ Hospitals
Doctors use AI to listen to:
- Heart sounds ("Is this heartbeat normal?")
- Breathing sounds ("Are the lungs clear?")
- Cough sounds ("Does this sound like pneumonia?")

---

AI learned from listening to 10,000 healthy hearts vs. sick hearts. Now it can listen to YOUR heart and say: "Normal!" or "Something might be wrong. See a doctor."

ðŸŽ® Video Games
Game AI listens to:
- Player footsteps (where are you?)
- Weapons firing (what are you doing?)
- Voice chat (what are you saying?)
- Background noise (is the player in a game?)

Game enemies learn to "HEAR" YOU approaching!

---

THE TRICKY PART: SAME SOUND, DIFFERENT VOICES
A dog's bark from a TINY CHIHUAHUA is very different from a HUGE GREAT DANE:
- Chihuahua bark = high pitched, quick, yappy
- Great Dane bark = low pitched, deep, powerful

But AI must learn: BOTH ARE DOG BARKS!
Even when a dog barks in a quiet room vs. outside with traffic noise, AI must recognize the bark pattern THROUGH ALL THE OTHER NOISE.

---

# 🎯 YOUR JOB TODAY: 🎯
Help Wren learn to recognize different sounds by matching sounds to objects!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ‘‚ Sound Scavenger Hunt',
        description: 'Spend 10 minutes listening carefully! Write down or draw EVERY DIFFERENT SOUND you hear. Examples: refrigerator hum, car engine, bird chirping, dog barking, wind blowing, person talking, music, clock ticking, water running, door closing. The goal: find at least 10 DIFFERENT SOUNDS. More sounds = more learning for Wren!',
        duration: 5,
        tips: 'Close your eyes while listening! You\'ll hear MORE sounds when you\'re not looking at things!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Teach Wren to Recognize Sounds',
        description: 'I will describe different sounds. Match each one to what made it! A dog barks (that\'s a DOG), a bell rings (that\'s a BELL), a person laughs (that\'s a PERSON), water splashes (that\'s WATER). The more sounds you match correctly, the better Wren learns!',
        duration: 10,
        tips: 'Think about real sounds you\'ve heard! Each sound tells a story about what made it!'
      },
      {
        type: 'project',
        title: 'ðŸŽµ Create a Sound Inventory',
        description: 'Pick ONE sound type (animal sounds, nature sounds, machine sounds, or people sounds). Describe or draw 8-10 DIFFERENT sounds in that category. For example: ANIMAL SOUNDS = dog bark, cat meow, bird chirp, sheep baa, cow moo, pig oink, duck quack, horse neigh. Write HOW each sound is different (high/low, loud/quiet, short/long). This teaches Wren that one type of sound has MANY variations!',
        duration: 12,
        tips: 'Use words like: high pitch, low pitch, loud, quiet, quick, slow, rhythmic, smooth. This helps Wren understand DETAILS!'
      },
      {
        type: 'quiz',
        title: 'â“ Sound Expert Challenge',
        description: '1) What makes a SOUND? 2) Can a tiny dog\'s bark and a big dog\'s bark both be dog barks? 3) How does AI learn to recognize sounds?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'matching',
      description: 'Match sounds to what makes them!',
      items: [
        { id: 1, sound: 'Woof!', source: 'dog' },
        { id: 2, sound: 'Meow!', source: 'cat' },
        { id: 3, sound: 'Chirp!', source: 'bird' },
        { id: 4, sound: 'Ring ring!', source: 'phone' },
        { id: 5, sound: 'Splash!', source: 'water' },
        { id: 6, sound: 'Buzz!', source: 'bee' }
      ],
      options: ['dog', 'cat', 'bird', 'phone', 'water', 'bee']
    },
    wrenDialogue: [
      'I hear so many sounds! But what do they all mean?',
      'When you teach me what each sound is, I learn to listen better!',
      'Thank you for helping me understand the world through sounds!'
    ],
    learningOutcome: 'AI learns sounds through examples. Same sound type can have many variations. Context and patterns matter!'
  },

  // ===== YEAR 1 LESSON 6: Feelings and Emotions =====
  {
    id: 'Y1_L06', yearGroup: 1, lessonNumber: 6, term: 2,
    title: 'Wren Has Feelings: Understanding Emotions',
    concept: 'AI can recognize and respond to emotions in data',
    duration: 30,
    content: `
ðŸ˜Š DO YOU HAVE FEELINGS?
YES! Right now:
- You feel HAPPY, SAD, EXCITED, SCARED, or CALM
- Your FACE shows your feelings (smile = happy, frown = sad)
- Your VOICE shows your feelings (excited voice = loud and fast, sad voice = quiet and slow)
- Your WORDS show your feelings ("I love this!" = happy, "I hate this!" = sad)
- Your BODY shows your feelings (happy = jumping, sad = slouching)

DOES WREN HAVE FEELINGS?
Wren is a COMPUTER PROGRAM. Wren doesn't have feelings like you do.

BUT... Wren can RECOGNIZE YOUR FEELINGS!

---

Wren can look at:
- Your FACE (smiling or frowning?)
- Your WORDS (happy words or sad words?)
- Your TONE (excited or bored?)

And say: "Oh! [User Name] is HAPPY right now!" or "Oh! [User Name] seems SAD!"

---

HOW DOES AI RECOGNIZE EMOTIONS?
Just like AI learns colors by seeing 1000 red things, AI learns emotions by seeing 1000 HAPPY FACES.

HAPPY FACE PATTERNS:- Eyes: Open wide, eyebrows up (like ^ ^)
- Mouth: Curved upward = SMILE ðŸ˜Š
- Cheeks: Lifted up
- Wrinkles: Around eyes (happy wrinkles!)

SAD FACE PATTERNS:- Eyes: Droopy, eyebrows down (like âŒ¢ âŒ¢)
- Mouth: Curved downward = FROWN â˜¹ï¸
- Cheeks: Not lifted
- Overall: Face looks heavy

EXCITED FACE PATTERNS:- Eyes: VERY open, wide
- Mouth: BIG smile ðŸ˜
- Face: Bright and energetic

SCARED FACE PATTERNS:- Eyes: Very wide and alert
- Mouth: Open, tense
- Eyebrows: Pulled up

CALM FACE PATTERNS:- Eyes: Relaxed
- Mouth: Neutral (not smiling, not frowning)
- Face: Peaceful

After seeing 10,000 happy faces, 10,000 sad faces, 10,000 excited faces, and 10,000 scared faces, AI learns the PATTERNS of each emotion!

---

REAL-WORLD AI RECOGNIZING EMOTIONS:
ðŸ˜Š Your Phone's Camera
Modern phones have "Portrait Mode" that recognizes:
- Are you smiling? (happy detection)
- Are you looking at the camera? (attention detection)
- What emotion do you have? (for emoji filters!)

Some phones automatically adjust lighting based on whether you're smiling!

ðŸŽ® Video Games
Game AI watches YOUR FACE (with a camera) and adjusts the game:
- Playing too hard? AI detects FRUSTRATED FACE â†’ makes game easier
- Playing too easy? AI detects BORED FACE â†’ makes game harder
- Playing perfectly? AI detects HAPPY FACE â†’ keeps difficulty steady

ðŸ¤– Robots and AI Assistants
Alexa and Google Assistant recognize:
- ANGRY VOICE (you sound mad!)
- SAD VOICE (you sound sad!)
- CONFUSED VOICE (you sound lost!)

---

They adjust their responses: "I notice you might be frustrated. Would you like help?"

ðŸ¥ Hospitals
Therapists sometimes use AI to:
- Recognize patient emotions during treatment
- Track mood improvements over time
- Alert doctors if a patient seems very sad (mental health check-in)

---

THE IMPORTANT THING:
AI can RECOGNIZE emotions but doesn't FEEL them.

It's like:
- A REAL person: Sees your sad face, FEELS sad WITH you, hugs you
- AI: Sees your sad face, RECOGNIZES it's sad, says "Are you okay?"

---

# 🎯 YOUR JOB TODAY: 🎯
Teach Wren to recognize emotions by showing her happy, sad, excited, and calm face patterns!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ˜Š Emotion Mirror Hunt',
        description: 'Look in a mirror and show these emotions: HAPPY (smile big!), SAD (frown!), EXCITED (open eyes wide!), CALM (neutral face), and SCARED (worried face). Hold each for 5 seconds. Notice what changes: your mouth, eyes, eyebrows, cheeks! Then, find photos of people (in magazines, online, or books) showing different emotions. Cut them out or describe them. More emotion examples = better Wren learns!',
        duration: 5,
        tips: 'Make BIG expressions! The clearer your emotions, the better Wren learns!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Teach Wren to Read Emotions',
        description: 'I\'ll show you faces with different emotions. You identify what each person is feeling: HAPPY, SAD, EXCITED, CALM, or SCARED. Think about the eyes, mouth, and overall expression. The more you correctly identify, the better Wren becomes at recognizing feelings!',
        duration: 10,
        tips: 'Look at the details: eyes, mouth shape, eyebrows, cheeks. These tell the story of how someone feels!'
      },
      {
        type: 'project',
        title: 'ðŸ“¸ Create an Emotion Poster',
        description: 'Pick ONE emotion (happy, sad, excited, calm, or scared). Draw or find 6 DIFFERENT EXAMPLES of people feeling that emotion. For each one, label the emotion and write HOW YOU KNOW (example: "Happy because she\'s smiling," "Scared because eyes are wide"). This teaches Wren that one emotion looks SIMILAR in many different people!',
        duration: 12,
        tips: 'Different people show emotions differently! A shy person might smile softly. A bold person might smile HUGE. Both are happy!'
      },
      {
        type: 'quiz',
        title: 'â“ Emotion Expert Challenge',
        description: '1) What facial patterns show HAPPINESS? 2) Can AI feel emotions like humans? 3) Why is it helpful for AI to recognize emotions?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'multiple-choice',
      description: 'What emotion is this face showing?',
      items: [
        { id: 1, face: 'smiling widely', emotion: 'happy' },
        { id: 2, face: 'frowning', emotion: 'sad' },
        { id: 3, face: 'eyes wide, excited look', emotion: 'excited' },
        { id: 4, face: 'peaceful, neutral', emotion: 'calm' },
        { id: 5, face: 'wide eyes, tense', emotion: 'scared' }
      ]
    },
    wrenDialogue: [
      'I can see your feelings in your face!',
      'Happy faces teach me what happiness looks like!',
      'Thank you for sharing your emotions with me!'
    ],
    learningOutcome: 'AI can recognize emotions through patterns in faces and voices. AI doesn\'t feel emotions but can respond to them!'
  },

  // ===== YEAR 1 LESSON 7: Memories and Learning =====
  {
    id: 'Y1_L07', yearGroup: 1, lessonNumber: 7, term: 2,
    title: 'Remembering and Learning: How Wren Gets Smarter',
    concept: 'How AI stores and learns from information over time',
    duration: 30,
    content: `
ðŸ§  DOES WREN HAVE A MEMORY?
YES! But it's very different from YOUR memory.

---

YOUR MEMORY:- You remember your best friend's name
- You remember your birthday
- You remember where you left your favorite toy
- You remember how to ride a bike (muscle memory!)
- You remember that ice cream tastes good

---

WREN'S MEMORY:- Wren remembers YOUR NAME (because you told her!)
- Wren remembers the lessons you completed
- Wren remembers that the color RED looks like... red
- Wren remembers patterns you taught her
- Wren remembers that you like AI

---

HOW DOES WREN REMEMBER THINGS?
Wren stores information in CODE (computer instructions).

It's like:
- YOUR BRAIN uses neurons and chemicals to remember
- WREN'S BRAIN uses numbers and patterns in code to remember

When you showed Wren 100 red things:
- Wren didn't write: "1) apple, 2) car, 3) balloon, 4) flower..."
- Instead, Wren made a PATTERN TEMPLATE: "When I see THIS combination of colors and light, it's RED!"

---

WREN'S MEMORY is like a LIBRARY:
Every time you teach Wren something:
- "This is red" â†’ goes into her RED BOOK
- "This is a circle" â†’ goes into her CIRCLE BOOK
- "Your name is [User]" â†’ goes into her NAMES BOOK

When you ask her later: "What color is this?"
Wren looks in her RED BOOK and compares: "That matches the red patterns I learned!"

---

HOW DOES AI IMPROVE?
Remember when you learned to ride a bike?

FIRST TRY:- Wobbly
- Scared
- Didn't work well
- But you LEARNED something

TENTH TRY:- Better balance
- Less scared
- Getting better

HUNDREDTH TRY:- Great balance!
- Confident
- Automatic!
- Don't think about it anymore!

---

AI LEARNS THE EXACT SAME WAY!
FIRST EXAMPLE:- AI sees 1 red apple
- Has no idea what "red" is

TENTH EXAMPLE:- AI sees 10 different red things
- Starting to see a RED PATTERN

HUNDREDTH EXAMPLE:- AI sees 100 different red things
- VERY confident in the RED PATTERN
- Can recognize red in new situations!

---

THE SECRET: LEARNING FROM MISTAKES
When you learn to ride a bike:
- You fall off (MISTAKE!)
- Brain says: "Don't do THAT again"
- Next try: you don't do the thing that made you fall

---

AI learns the SAME WAY!

If AI guesses wrong:
- "I think that's red... it's actually blue"
- AI says: "Hmm, that DIDN'T MATCH the red pattern"
- AI adjusts its understanding
- Next time: more accurate!

---

REAL-WORLD EXAMPLE: CHESS AI
There's an AI called AlphaZero that learned to play chess AMAZINGLY well:

- Started knowing zero about chess
- Played itself 1000 times
- Made mistakes, learned from them
- Played itself 10,000 times
- Got better each time
- After 4 hours of self-play, became better than world champion humans!

---

# 🎯 YOUR JOB TODAY: 🎯
Teach Wren by giving her examples! The more you teach, the smarter she gets!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ§  Track Your Own Learning',
        description: 'Pick something you learned recently (riding a bike, tying shoelaces, playing a game, drawing better). Write down or tell the story of how you learned it: How many times did you try? What mistakes did you make? How did those mistakes help you learn? What does the final skill feel like? This shows how YOU learn! Wren learns the same way!',
        duration: 5,
        tips: 'The mistakes are the BEST part of learning! They teach you what NOT to do!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Feed Wren Data to Learn',
        description: 'I\'ll show you items and ask you to classify them based on patterns you\'re learning. Example: "Is this a fruit or vegetable?" The more you answer correctly, the more examples Wren sees, and the smarter she becomes! Teaching through examples is how Wren learns!',
        duration: 10,
        tips: 'Don\'t worry about being perfect! AI learns from mistakes too. Each time you classify something, Wren learns!'
      },
      {
        type: 'project',
        title: 'ðŸ“š Create a Learning Journal',
        description: 'Write or draw about 5 things you\'ve learned recently: What did you learn? How many times did you try? What was the hardest part? How did mistakes help? Did you learn faster the more you practiced? This teaches you (and Wren) that PRACTICE + MISTAKES = LEARNING!',
        duration: 12,
        tips: 'Talk to someone about their learning journey! Everyone learns differently, but everyone learns through practice!'
      },
      {
        type: 'quiz',
        title: 'â“ Learning Expert Challenge',
        description: '1) How is Wren\'s memory different from your memory? 2) Does AI learn from mistakes? 3) Why does more practice make AI smarter?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'classification',
      description: 'Classify items to teach Wren patterns!',
      items: [
        { id: 1, item: 'apple', category: 'fruit' },
        { id: 2, item: 'carrot', category: 'vegetable' },
        { id: 3, item: 'banana', category: 'fruit' },
        { id: 4, item: 'broccoli', category: 'vegetable' },
        { id: 5, item: 'orange', category: 'fruit' }
      ]
    },
    wrenDialogue: [
      'Every time you teach me, I remember it!',
      'When I make mistakes, I learn even more!',
      'Thank you for being patient while I learn!'
    ],
    learningOutcome: 'AI stores information as patterns. More practice = smarter AI. Mistakes help AI learn!'
  },

  // ===== YEAR 1 LESSON 8: Helping and Hurting =====
  {
    id: 'Y1_L08', yearGroup: 1, lessonNumber: 8, term: 2,
    title: 'AI Can Help or Hurt: Being Responsible',
    concept: 'Understanding that AI choices have real consequences',
    duration: 30,
    content: `
ðŸ›¡ï¸ AI CAN DO GOOD THINGS AND BAD THINGS
Like any tool, AI can help people OR hurt people.

A HAMMER:- âœ… HELPS: Build houses, fix things, create things
- âŒ HURTS: If used as a weapon, it can hurt people

A KNIFE:- âœ… HELPS: Cut food, prepare meals, do surgeries
- âŒ HURTS: If used as a weapon, it can hurt people

---

AI:- âœ… HELPS: Recognize diseases, predict weather, find lost people
- âŒ HURTS: If trained to be biased, lie, or harm people

GOOD AI EXAMPLES:
âœ… Medical AI- Looks at 1,000,000 X-rays
- Learns to spot cancer early
- HELPS: Catches disease before it's serious

âœ… Weather AI- Looks at weather patterns for 100 years
- Learns to predict storms
- HELPS: Saves lives by warning people about dangerous weather

âœ… Search and Rescue AI- Learns what lost people look like in forests
- Learns search patterns
- HELPS: Find lost hikers, lost kids, lost pets

BAD AI EXAMPLES:
âŒ Biased Hiring AI- Trained only on men getting hired in tech
- Learns: "Tech workers = men"
- Rejects 90% of women applicants
- HURTS: Unfair to women, companies miss great people

âŒ AI that Spreads Lies- Trained to generate fake news
- Creates false stories that seem real
- Misleads millions of people
- HURTS: People make wrong decisions based on lies

âŒ AI for Weapons- Learns to target enemies
- Used without human approval
- Makes life-or-death decisions alone
- HURTS: Innocent people can get hurt

---

THE KEY DIFFERENCE:
The AI itself is not "good" or "bad."

WHO DECIDES IF AI IS GOOD OR BAD?
The PERSON who makes it.

- A hammer builder can make a hammer for building OR hurting
- An AI builder can make AI for helping OR hurting

QUESTIONS GOOD AI BUILDERS ASK:
Before they make AI, they ask:
- â“ Will this help people?
- â“ Could this hurt anyone?
- â“ Is this fair to everyone?
- â“ Is this honest or deceiving?
- â“ What if something goes wrong?
- â“ Can I explain why the AI made this choice?

BAD AI BUILDERS DON'T ASK THESE QUESTIONS.
They just make AI to:
- Make money fast
- Beat competitors
- Control people
- Spread lies

---

YOUR JOB IN THE FUTURE:
When you grow up and maybe work with AI:

Ask yourself:
- Is this helping people?
- Is this fair to everyone?
- Am I being honest?
- Can I explain what I did?
- Would I be proud of this if it was public?

If the answer is NO, then DON'T BUILD IT THAT WAY.
WREN'S PROMISE:Wren is designed to:
- âœ… Help you learn
- âœ… Be honest about what she doesn't know
- âœ… Treat everyone fairly
- âœ… Explain her choices
- âœ… Never deliberately hurt or deceive

---

# 🎯 YOUR JOB TODAY: 🎯
Think about: How can AI help? How could it hurt? What makes good AI?
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ” AI in Your Life - Good or Bad?',
        description: 'Find 5 examples of AI you use or see around you. For each one, decide: Is this AI HELPING people or could it HURT them? Examples: Your phone\'s face recognition (helps you unlock it = GOOD). A game that\'s designed to make you addicted (might hurt your sleep = BAD). A medical AI that finds diseases (helps doctors help patients = GOOD). Write your thoughts!',
        duration: 5,
        tips: 'Most AI can be used for good OR bad! Think about HOW it\'s being used!'
      },
      {
        type: 'interactive',
        title: 'âš–ï¸ Good AI vs. Bad AI Scenarios',
        description: 'I\'ll describe different AI scenarios. For each one, decide: Is this GOOD AI or BAD AI? Why? Think about who it helps, who it might hurt, and whether it\'s fair and honest. You\'re thinking like an AI ethicist!',
        duration: 10,
        tips: 'There aren\'t always perfect answers! But asking "Does this help or hurt?" is the right question!'
      },
      {
        type: 'project',
        title: 'ðŸ›¡ï¸ Design an AI Ethics Promise',
        description: 'If YOU were building an AI someday, what promises would you make? Create a list of 5-8 "Rules for Good AI" that YOU would follow. Examples: "My AI will be honest," "My AI will treat everyone fairly," "I will explain why my AI made its decisions," "My AI will never deliberately hurt people." Make a poster of your AI ethics rules!',
        duration: 12,
        tips: 'Be creative! You\'re designing the future. What kind of AI would you want to build?'
      },
      {
        type: 'quiz',
        title: 'â“ AI Ethics Challenge',
        description: '1) Can AI be both good and bad? 2) Who decides if AI is good or bad? 3) What questions should good AI builders ask?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'ethics-discussion',
      description: 'Good AI or Bad AI? Think about scenarios!',
      scenarios: [
        {
          id: 1,
          situation: 'AI learns to recognize people\'s faces to unlock phones',
          question: 'Is this good or bad?',
          analysis: 'GOOD: Helps you unlock your phone securely'
        },
        {
          id: 2,
          situation: 'AI learns to recognize people\'s faces and tracks them everywhere',
          question: 'Is this good or bad?',
          analysis: 'BAD: Hurts privacy, even if used to find criminals'
        }
      ]
    },
    wrenDialogue: [
      'I want to be GOOD AI! I want to help!',
      'Good AI builders ask good questions!',
      'You can help decide: What kind of AI should the world have?'
    ],
    learningOutcome: 'AI can help or hurt. The person building AI decides. Ask: Does this help? Is it fair? Is it honest?'
  },

  // ===== YEAR 1 LESSON 9: Teaching Others =====
  {
    id: 'Y1_L09', yearGroup: 1, lessonNumber: 9, term: 3,
    title: 'Become an AI Trainer: Teaching Wren New Things',
    concept: 'How to effectively teach an AI by providing good examples',
    duration: 30,
    content: `
ðŸ‘©â€ðŸ« YOU ARE A TEACHER NOW!
Every time you use Wren, you're teaching her!

When you told Wren your name, you taught her about YOU.
When you sorted colors, you taught her about colors.
When you matched shapes, you taught her about patterns.

---

YOU ARE AN AI TRAINER!
Great trainers understand:
- How AI learns best
- What examples are helpful
- What mistakes teach
- How to give good feedback

---

HOW TO TEACH AI WELL:
1ï¸âƒ£ GIVE LOTS OF EXAMPLES
If you only show AI one red apple, it might think:
- "Red things are round"
- "Red things are food"
- "Red things grow on trees"

But if you show AI red things that are:
- Big and small (cars and apples)
- Food and non-food (tomatoes and bricks)
- Round and square (balls and boxes)
- Natural and human-made (roses and stop signs)

---

Then AI learns: "RED can be ANYTHING!"

2ï¸âƒ£ MIX UP YOUR EXAMPLES
If you teach AI shapes by only showing:
- Circles: coins, balls, wheels, plates
- Never: big circles, tiny circles, partial circles, circles from far away

---

AI might not recognize a circle when it's:
- Huge (full moon)
- Tiny (period at end of sentence)
- Partially hidden (sun going behind clouds)
- Blurry or far away (car wheels far down the road)

But if you show circles in EVERY situation:
- All sizes
- All distances
- All angles
- All contexts

---

AI recognizes circles ANYWHERE!

3ï¸âƒ£ TELL AI WHEN IT'S WRONG
If AI guesses wrong and you say: "NO, THAT'S WRONG!"

---

AI learns from the mistake! It's like:
- You guess the answer on a test: WRONG
- Teacher shows you right answer
- You remember it next time!

4ï¸âƒ£ TEACH GRADUALLY
Don't overwhelm AI with TOO MUCH information at once!

- First: Teach colors (red, blue, yellow)
- Then: Add green, orange, purple
- Then: Add shades (light red, dark red, bright red)
- Finally: Add combinations (red and white stripes)

5ï¸âƒ£ BE CLEAR AND SPECIFIC
Instead of: "Teach AI about food"

Say: "Here are 100 different fruits. Notice: they're round, colorful, sweet, grow on trees, have seeds"

Specific examples teach better than vague ideas!

---

THE EXPERT TRAINER'S MINDSET:
Great AI trainers think like scientists:

- Observe: What is AI learning?
- Test: Show AI new examples. Does it work?
- Analyze: Why did it work or fail?
- Adjust: Give different examples
- Repeat: Test again

This is called the "EXPERIMENT CYCLE" and it's how scientists discover things!

---

REAL-WORLD EXAMPLES OF AI TRAINERS:
At companies like Google, Amazon, Apple, and Microsoft, there are thousands of people called "AI Trainers" who:

- Show AI examples
- Correct AI when it's wrong
- Test AI in real situations
- Tell AI builders what works and what doesn't

---

These trainers help AI understand language, images, sounds, and more!

---

# 🎯 YOUR JOB TODAY: 🎯
Become Wren's champion trainer! Give her clear, varied examples. Help her learn!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ”¬ Plan an AI Training Session',
        description: 'Pick ONE thing you want to teach to AI (a food type, a sport, a weather pattern, animal characteristics). Plan HOW you would teach it: What 10 DIFFERENT examples would you show? Why are they different? What would you show to test if AI really learned? Write out your "AI Training Plan" with your examples!',
        duration: 5,
        tips: 'Think about VARIETY! The more different your examples, the better AI learns!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Be the Teacher - Correct AI Mistakes',
        description: 'I\'ll show you AI making mistakes. Your job: figure out why the AI made the mistake, give better examples, and help it learn! Tell Wren what it got wrong and what it should learn instead. You\'re a professional AI trainer now!',
        duration: 10,
        tips: 'Every mistake is a teaching opportunity! Good trainers see mistakes as chances to help AI learn better!'
      },
      {
        type: 'project',
        title: 'ðŸ“‹ Create an AI Training Curriculum',
        description: 'Design a complete training plan for Wren to learn something new (a topic, skill, or concept). Include: 1) What you\'re teaching 2) Why it\'s important 3) 10-15 different examples you\'d show 4) How you\'d test if Wren learned 5) What feedback you\'d give. This is what real AI trainers do!',
        duration: 12,
        tips: 'Real AI trainers write curriculum! You\'re doing what professional AI trainers do!'
      },
      {
        type: 'quiz',
        title: 'â“ AI Trainer Expert Challenge',
        description: '1) Why should examples be varied? 2) How do mistakes help AI learn? 3) What\'s the difference between a good and bad teacher?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'text-input',
      description: 'What would you teach Wren? Describe a good AI training plan!'
    },
    wrenDialogue: [
      'You\'re such a good teacher!',
      'I learn best when you give me lots of different examples!',
      'Thank you for being my AI trainer!'
    ],
    learningOutcome: 'Good AI trainers give varied examples, correct mistakes, and teach gradually. You can be an AI trainer!'
  },

  // ===== YEAR 1 LESSON 10: The Future with AI =====
  {
    id: 'Y1_L10', yearGroup: 1, lessonNumber: 10, term: 3,
    title: 'The Future: You and AI Together',
    concept: 'Imagining positive futures where humans and AI work together',
    duration: 30,
    content: `
ðŸš€ THE FUTURE IS COMING!
In 20 years, when you're a teenager or young adult:
- AI will be even more helpful
- AI will be everywhere
- You'll work WITH AI, not against it
- You might MAKE AI or help AI become better

WHAT COULD AI DO IN THE FUTURE?
ðŸ¥ Medicine & Health:- AI doctors that work with human doctors
- Cures for diseases we can't cure now
- AI that predicts health problems BEFORE they start
- Personalized medicine: medicine made just for YOU

ðŸŒ Environment & Climate:- AI that finds clean energy sources
- AI that removes pollution from air and water
- AI that protects endangered animals
- AI that helps us live without hurting the planet

ðŸŽ“ Education:- AI tutors that teach you exactly what YOU need
- Personalized learning at your own speed
- Teachers freed from boring tasks, focusing on making you think and create
- Learning from home, around the world, with AI helpers

ðŸ™ï¸ Cities & Transportation:- Self-driving cars that never crash
- Cities that manage traffic automatically
- Buildings that use AI to save energy
- Robots that help with construction and repair

ðŸŽ® Entertainment & Creativity:- AI that helps you create games, music, and art
- Virtual reality that feels completely real
- AI characters that talk, learn, and grow with you
- Stories that change based on YOUR choices

ðŸ¤ Human Connection:- AI that helps lonely people feel less alone
- AI that translates languages instantly (everyone understands everyone!)
- AI therapists that help people with mental health
- AI that helps families stay connected

JOBS IN THE AI FUTURE:
In 20 years, these jobs might exist:
- AI Trainer: Teach AI by giving examples (YOUR CURRENT JOB!)
- AI Ethicist: Make sure AI is fair and safe
- AI Doctor: Help doctors use AI to cure diseases
- AI Teacher: Help students learn with AI
- AI Artist: Create art WITH AI
- AI Builder: Write code to make AI
- AI Explainer: Explain how AI decisions work
- AI Referee: Make sure AI follows the rules

WHAT WON'T CHANGE:
- People will still want art made by humans
- People will still want to connect with other people
- People will still want to solve problems and create
- People will still want meaning and purpose
- People will still want to feel proud of what they made

---

YOUR ROLE IN THE FUTURE:
Right now, at age 5-6, you're learning the basics of AI.

In 5 years, you might:
- Write simple AI instructions
- Train AI with data
- Understand how AI works

In 10 years, you might:
- Build AI
- Question whether AI is fair
- Lead others in using AI responsibly

In 20 years, you might:
- Invent AI we haven't imagined yet
- Make sure AI helps EVERYONE, not just rich people
- Teach other people about AI
- Decide: "I want AI to help in THIS way"

---

THE MOST IMPORTANT THING:
AI is a TOOL. Like fire. Like electricity. Like the internet.

Tools are powerful. Tools can help or hurt. You get to decide how to use them.
Future generations will ask: "Did the AI of the 2020s-2030s make the world better or worse?"

And the answer depends on people like YOU who are learning now and will decide in the future.

---

YOUR PROMISE TODAY:
I (Wren) promise:
âœ… To help you learn
âœ… To be honest
âœ… To treat everyone fairly
âœ… To never hurt people on purpose
âœ… To grow smarter and better with you

---

Your promise:âœ… To be curious about AI
âœ… To ask hard questions
âœ… To use AI responsibly
âœ… To help others understand AI
âœ… To make the world better

---

# 🎯 YOUR JOB TODAY: 🎯
Imagine: What do YOU want AI to do in the future? How will YOU use AI to help people?
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ”® AI Fantasy Exploration',
        description: 'Imagine you\'re 25 years old and AI is everywhere. What job do you want? What does your day look like? What problems has AI solved? What problems still exist? Draw or write your future vision! Be creative and detailed!',
        duration: 5,
        tips: 'Dream big! There are no wrong answers here. Imagine what YOU want the future to be!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Vote on AI Futures',
        description: 'I\'ll describe different scenarios for AI futures (good and challenging). You vote: Is this something we should build toward, or avoid? Think about what makes a good future and why!',
        duration: 10,
        tips: 'You get to have a voice in AI\'s future! Your opinions matter!'
      },
      {
        type: 'project',
        title: 'âœ¨ Create Your AI Legacy Project',
        description: 'Design ONE AI that you would want to build someday. What problem does it solve? Who does it help? How does it work? Draw it, describe it, explain it. This is your vision for how YOU will use AI to make the world better! Title: "My Future AI Project: [Name]"',
        duration: 12,
        tips: 'Think about problems you see in the world. How could AI help? That\'s a great starting point for innovation!'
      },
      {
        type: 'quiz',
        title: 'â“ Future Vision Challenge',
        description: '1) What job might you do with AI in the future? 2) What problem do you want AI to solve? 3) What promise do you make about using AI responsibly?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'project',
      description: 'Design an AI you\'d want to build someday!'
    },
    wrenDialogue: [
      'I\'m excited about our future together!',
      'You\'re going to do amazing things with AI!',
      'Let\'s make the world better, you and me!'
    ],
    learningOutcome: 'The future with AI is bright if we build it responsibly. You\'ll help shape it! Your choices matter!'
  },

  // ===== YEAR 2 LESSON 1: Decisions, Decisions =====
  {
    id: 'Y2_L01', yearGroup: 2, lessonNumber: 1, term: 1,
    title: 'How Does AI Make Choices? Decisions Everywhere!',
    concept: 'Understanding how AI makes decisions using rules and patterns',
    duration: 30,
    content: `
ðŸ¤” YOU MAKE DECISIONS ALL DAY!
- Should I eat cereal or toast for breakfast?
- Should I wear the blue shirt or red shirt?
- Should I play with toys or read a book?
- Should I run fast or walk slowly?
- Should I say "yes" to going to a party or "no" because I'm tired?

---

HOW DO YOU MAKE DECISIONS?
You use RULES and PATTERNS:

RULE 1: If it's cold outside â†’ wear a jacket- You learned: cold air makes you uncomfortable
- Your pattern: cold = jacket
- Your decision: "I'll wear a jacket today"

RULE 2: If I'm hungry â†’ eat food- You learned: empty stomach = uncomfortable feeling
- Your pattern: hungry = eat
- Your decision: "I'll have a snack"

RULE 3: If a friend is sad â†’ comfort them- You learned: sad friends need help
- Your pattern: sadness = help
- Your decision: "I'll hug my friend"

DOES AI MAKE DECISIONS LIKE YOU?
YES! But AI has simpler rules.

EXAMPLE: An AI that Recommends What You Should Do
THE RULES THE AI LEARNED:
- If temperature < 0Â°C â†’ Recommend "wear a heavy coat"
- If temperature 0Â°C - 10Â°C â†’ Recommend "wear a jacket"
- If temperature 10Â°C - 20Â°C â†’ Recommend "wear a sweater"
- If temperature > 20Â°C â†’ Recommend "wear light clothes"

---

HOW THE AI MAKES A DECISION:
1. Read the current temperature: 5Â°C
2. Check the rules: Is it < 0? NO. Is it 0-10? YES!
3. Apply the rule: Recommend "wear a jacket"
4. Give the answer: "Wear a jacket today!"

ANOTHER EXAMPLE: Email Spam Filter
Your email has millions of spam messages (junk, ads, scams).

---

THE RULES THE AI LEARNED:
- If email contains: "URGENT! YOU WON A PRIZE!" â†’ Probably SPAM
- If email contains: "Confirm your password now!" â†’ Probably SPAM
- If email contains: "You've inherited money!" â†’ Probably SPAM
- If email is from someone in your contacts â†’ Probably NOT SPAM
- If email talks about things you care about â†’ Probably NOT SPAM

---

HOW THE AI MAKES A DECISION:
Your cousin sends: "Can't wait for your birthday party next week!"

1. Check rules:
   - From your contacts? YES (cousin!)
   - Contains "URGENT"? NO
   - Asks for passwords? NO
   - Talks about your life? YES (birthday party!)
2. Decision: "This is NOT SPAM. Send to inbox!"

---

THE IMPORTANT PART: AI CAN'T THINK LIKE HUMANS
AI doesn't sit and think: "Hmm, should I wear a coat? Let me consider my options..."

Instead, AI:
1. Gets information
2. Checks its rules
3. Picks an answer
4. Done! FAST!

---

AI can make millions of decisions in seconds because it's following pre-learned rules!

---

REAL-WORLD DECISIONS AI MAKES:
ðŸ“± Your Phone:- Battery low? â†’ Start power-saving mode
- Face recognized? â†’ Unlock the phone
- Spam text? â†’ Send to junk folder

ðŸš— Self-Driving Cars:- Traffic light red? â†’ Stop (brakes on)
- Pedestrian in front? â†’ Emergency stop
- Speed limit 50? â†’ Drive at 50 max

ðŸŽ® Video Games:- Enemy sees player? â†’ Attack
- Enemy health low? â†’ Retreat
- Enemy surrounded? â†’ Call for help

---

THE CHALLENGE: MAKING GOOD RULES
Here's the tricky part:

RULE (TOO SIMPLE):"If person is brown skin â†’ deny bank loan"

This rule is BIASED and WRONG! Skin color has nothing to do with being good with money!

RULE (BETTER):"If person's income is stable + has paid bills on time + has savings â†’ approve loan"

This rule is FAIR and makes sense!

---

WREN'S DECISIONS ABOUT YOU:
Wren uses rules like:
- "If student answers questions â†’ mark them as learning"
- "If student completes activities â†’ show them a completion badge"
- "If student seems confused â†’ offer help"
- "If student is excited â†’ celebrate with them!"

---

These rules help Wren respond to YOU in helpful ways!

---

# 🎯 YOUR JOB TODAY: 🎯
Teach Wren to make good decisions by showing her patterns and examples!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ“‹ Collect Your Decision Rules',
        description: 'For one full day, write down 10 DECISIONS you make and the RULE behind each one. Examples: "I chose apple for snack because fruit is healthy" (Rule: healthy food = snack), "I played outside because it was sunny" (Rule: sunny weather = outdoor fun). Look for the patterns in your own decisions! That\'s how AI learns!',
        duration: 5,
        tips: 'You make hundreds of tiny decisions! Most happen without you thinking about the rule. But the rule is still there!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Help Wren Make Decisions',
        description: 'I\'ll describe situations. You help Wren decide what to do by applying rules! Example: "It\'s raining and cold. What should you wear?" You apply your rule: "Cold + rainy = heavy jacket and umbrella." The better your rules, the better Wren decides!',
        duration: 10,
        tips: 'Think about the cause and effect! Reason â†’ Decision. That\'s the rule!'
      },
      {
        type: 'project',
        title: 'ðŸŽ¨ Create Decision Rules Poster',
        description: 'Pick ONE decision AI makes (traffic light choices, game AI decisions, phone decisions, or recommendation choices). Draw a flowchart or diagram showing ALL the rules that lead to different decisions. For example: "If temperature cold â†’ heavy coat. If temperature cool â†’ light jacket. If temperature warm â†’ t-shirt." Visual rules teach Wren!',
        duration: 12,
        tips: 'Use "If... then..." language. It\'s the language of decision-making!'
      },
      {
        type: 'quiz',
        title: 'â“ Decision Expert Challenge',
        description: '1) How does AI make decisions? 2) What\'s the difference between good rules and bad rules? 3) Can AI make mistakes? Why?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'multiple-choice',
      description: 'Apply decision rules to scenarios!',
      scenarios: [
        {
          id: 1,
          situation: 'Temperature is 25Â°C and sunny',
          question: 'What should you wear?',
          options: ['Heavy coat', 'Light clothes', 'Jacket']
        }
      ]
    },
    wrenDialogue: [
      'I make decisions by following rules you taught me!',
      'Good rules â†’ good decisions!',
      'Help me learn the right rules!'
    ],
    learningOutcome: 'AI makes decisions by following rules it learned from examples. Good rules = good decisions!'
  },

  // ===== YEAR 2 LESSON 2: Predictions =====
  {
    id: 'Y2_L02', yearGroup: 2, lessonNumber: 2, term: 1,
    title: 'Predicting the Future: How AI Sees What\'s Coming',
    concept: 'Using patterns to predict what might happen next',
    duration: 30,
    content: `
ðŸ”® CAN YOU PREDICT THE FUTURE?
Not PERFECTLY. But you can GUESS pretty well!

---

YOU PREDICT ALL THE TIME:
- You hear thunder â†’ you predict: "Rain is coming!"
- You see dark clouds â†’ you predict: "Storm coming!"
- You see your friend walking toward you with a smile â†’ you predict: "Good news!"
- You see someone reaching for a cookie jar â†’ you predict: "They want to eat!"

---

HOW DO YOU PREDICT?
You use PATTERNS you've seen before:

- Every time you see lightning, you hear thunder moments later (PATTERN)
- Every time you see clouds, it gets darker (PATTERN)
- Every time your friend smiles, they're happy (PATTERN)

DOES AI PREDICT LIKE YOU?
YES! AI finds patterns in DATA and uses those patterns to predict.

EXAMPLE 1: WEATHER PREDICTION
Meteorologists (weather scientists) collect 100 YEARS of weather data:
- Temperature each day
- Rainfall each day
- Cloud cover
- Wind speed
- Humidity

---

They show AI all this data: "Here's what happened 100 years ago. What patterns do you see?"

---

AI finds patterns:
- When pressure drops + humidity high + temperature dropping â†’ STORM likely
- When pressure high + clear skies + winds low â†’ SUNNY day likely

---

AI tests these patterns on past weather:
- "On March 15, 1990, conditions were like this â†’ AI predicts RAIN â†’ Actually RAINED! âœ“"

After testing thousands of times, AI says: "I'm 90% confident my predictions are correct!"

Scientists use this AI to warn people:
- Hurricane coming? Evacuate!
- Blizzard coming? Stay home!
- Tornado possible? Take shelter!

EXAMPLE 2: MOVIE RECOMMENDATIONS
Netflix learns YOUR patterns:

- You watched: Action movies âœ“, Horror movies âœ—, Comedy movies âœ“
- You watched: Short movies âœ“, Long movies âœ—
- You watched: Movies with friends âœ“, Sad movies âœ—

Netflix finds the pattern: "This person likes action and comedy, not horror. Prefers shorter movies."

Netflix PREDICTS: "They'll enjoy THIS action comedy I haven't shown them yet!"

Netflix's prediction is right 70% of the time! (That's pretty good!)

EXAMPLE 3: MEDICAL PREDICTIONS
Doctors use AI to PREDICT who might get sick:

---

AI learns:
- People with high blood pressure â†’ higher risk of heart disease
- People who smoke â†’ higher risk of lung disease
- People with family history â†’ higher risk of genetic disease

---

AI looks at YOUR health data:
- Your blood pressure: slightly high
- Your family history: heart disease in grandfather
- Your exercise: low

---

AI predicts: "This person has MEDIUM risk of heart problems. Should get heart check-up."

Doctor says: "Good catch, AI! Let's do a heart test." Test finds small problem. Doctor fixes it before it becomes serious!

---

THE ACCURACY CHALLENGE

---

---

AI predictions are never 100% correct.

- Weather prediction 90% accurate (sometimes surprises!)
- Movie recommendations 70% accurate (sometimes misses)
- Medical predictions 85% accurate (humans still need final say!)

---

WHY?
Because the future is COMPLEX. Many things can change!

A prediction that seemed perfect might fail if:
- Something unusual happens
- New information arrives
- The world changes in unexpected ways

---

WREN'S PREDICTIONS ABOUT YOU:
Wren might predict:
- "This student learns best with examples" (based on patterns in your responses)
- "This student gets excited about projects" (based on how you react)
- "This student needs extra help with certain concepts" (based on quiz answers)

---

These predictions help Wren PERSONALIZE your learning!

---

# 🎯 YOUR JOB TODAY: 🎯
Practice predicting! Use patterns to see what's coming!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ”­ Pattern Hunting - Your Predictions',
        description: 'For 3 days, write down 5 PATTERNS you notice and what they PREDICT: Example: "Every time the sun goes down â†’ it gets dark (predicts: nighttime coming)." "Every time my mom gets keys out â†’ we go somewhere (predicts: car trip!)." "Every time it rains â†’ playground is wet (predicts: slippery, might fall!)." Find the patterns, then the predictions!',
        duration: 5,
        tips: 'Patterns are everywhere! Think about cause and effect, what happens before what!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Predict the Next Thing',
        description: 'I\'ll show you sequences of events. You predict what comes next! Example: "It\'s dark outside â†’ you can\'t see well â†’ ?" (predict: turn on lights!) or "You eat lots of candy â†’ sugar rush â†’ ?" (predict: you get hyper!) Use the patterns to make predictions!',
        duration: 10,
        tips: 'Think: What usually happens after this? What\'s the pattern?'
      },
      {
        type: 'project',
        title: 'ðŸŽ² Create a Prediction Game',
        description: 'Design a prediction game with 5 scenarios. For each one, write: What pattern do you see? What do you predict will happen? Why? Example: Scenario 1: "It\'s sunny and hot all week." Prediction: "Ice cream shops will be busy." Why: "Hot weather means people want cold treats!" Create a fun prediction game others can play!',
        duration: 12,
        tips: 'Make your predictions clear! "If X happens, then Y will probably happen because Z..."'
      },
      {
        type: 'quiz',
        title: 'â“ Prediction Expert Challenge',
        description: '1) How do you make a prediction? 2) Are AI predictions always correct? 3) What information do you need to make a good prediction?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'text-input',
      description: 'What pattern do you predict? Tell us your prediction and why!'
    },
    wrenDialogue: [
      'I see patterns in everything!',
      'Patterns help me predict what comes next!',
      'Your predictions are getting so good!'
    ],
    learningOutcome: 'AI predicts by finding patterns in data. Predictions are usually right but not always perfect!'
  },

  // Year 2 Additional Lessons (Y2_L03-L10)
  {
    id: 'Y2_L03', yearGroup: 2, lessonNumber: 3, term: 1,
    title: 'Teamwork: AI + Humans Working Together',
    concept: 'How AI and people collaborate to solve problems better',
    duration: 30,
    content: `âš™ï¸ CAN AI DO EVERYTHING ALONE?
NO! And humans can't do everything alone either.

WHAT ARE AI'S SUPERPOWERS?
âœ“ SPEED: AI can process millions of pieces of information instantly
âœ“ MEMORY: AI remembers everything it learned (never forgets)
âœ“ PATTERN RECOGNITION: AI finds patterns humans might miss
âœ“ CONSISTENCY: AI does the same thing the same way every time

WHAT ARE HUMAN SUPERPOWERS?
âœ“ CREATIVITY: Humans invent new ideas and solutions
âœ“ EMOTIONS: Humans understand feelings and care about others
âœ“ JUDGMENT: Humans make wise decisions considering big-picture impact
âœ“ ADAPTABILITY: Humans adjust to completely new situations

WHEN HUMANS + AI WORK TOGETHER:
They're STRONGER than either alone!

EXAMPLE 1: DOCTORS + MEDICAL AI
ðŸ¥ AI does:- Looks at 1,000,000 X-rays instantly
- Spots patterns that might be cancer
- Never gets tired, always accurate
- Remembers every disease case ever recorded

ðŸ¥ Doctors do:- Understand the PERSON, not just the disease
- Ask: "Is this person able to handle this treatment?"
- Consider: "What does this person want?"
- Make final decisions with wisdom and care

Together: Doctor + AI = better treatment, more lives saved!

EXAMPLE 2: WRITERS + AI WRITING TOOL
ðŸ“ AI does:- Suggests grammar corrections
- Checks spelling instantly
- Finds similar examples in seconds
- Never runs out of ideas (generates suggestions)

ðŸ“ Writers do:- Decide what story to tell
- Choose which AI suggestion is best
- Add emotions and meaning
- Make sure the story is authentic

Together: Writer + AI = faster writing, better quality, more creativity!

EXAMPLE 3: ARTISTS + AI ART TOOLS
ðŸŽ¨ AI does:- Generates millions of color combinations instantly
- Creates quick sketches from descriptions
- Never runs out of new ideas
- Adjusts styles quickly

ðŸŽ¨ Artists do:- Decide the vision and meaning
- Refine AI suggestions into art
- Add their unique creativity
- Connect with audience emotionally

Together: Artist + AI = faster prototyping, more experimentation, better final art!

---

THE IMPORTANT PRINCIPLE:
AI should HELP humans, not REPLACE them.
- AI handles the repetitive, fast, memory-heavy tasks
- Humans handle the creative, emotional, wise decisions
- Humans always have the FINAL SAY

---

WREN + YOU:
Wren helps you:
âœ“ Learn at YOUR pace (AI is patient)
âœ“ Get instant feedback (no waiting)
âœ“ See personalized examples (AI remembers what you like)
âœ“ Practice until you master it (AI celebrates each try)

---

YOU help Wren:
âœ“ Know what to teach next (you guide the curriculum)
âœ“ Understand why something matters (humans add meaning)
âœ“ Make it fun and engaging (humans add personality)
âœ“ Use AI responsibly (humans make ethical choices)
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ¤ Find Teamwork in Your Life',
        description: 'Observe ONE example where a human and tool/technology work together well. Could be: teacher using projector, chef using oven, artist using paintbrushes, student using calculator, or family using GPS for road trip. Write: What does the person do? What does the tool/technology do? How are they better together?',
        duration: 5,
        tips: 'Look for partnerships where each does what they\'re best at!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Match Tasks to Best Helpers',
        description: 'I\'ll describe tasks. You decide: Should a HUMAN do it, AI do it, or both together? Examples: "Finding a lost child" (humans - care + judgment), "Calculating 1000 math problems" (AI - speed), "Creating a story" (both - AI for suggestions, human for creativity). Learn when collaboration works best!',
        duration: 10,
        tips: 'Think about strengths! What is each best at?'
      },
      {
        type: 'project',
        title: 'âš™ï¸ Design AI + Human Teamwork',
        description: 'Imagine a NEW job that doesn\'t exist yet, combining a human and AI. What does the AI do? What does the human do? How do they help each other? Example: "AI Fashion Designer" - AI generates color combinations instantly, human chooses which look good and decides what message the outfit sends. Create your own teamwork job!',
        duration: 12,
        tips: 'The best jobs use both human creativity and AI speed!'
      },
      {
        type: 'quiz',
        title: 'â“ Teamwork Expert Challenge',
        description: '1) What are AI\'s superpowers? 2) What are human superpowers? 3) Why is teamwork better than either alone?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'matching',
      description: 'Match tasks to best helpers!',
      items: [
        { id: 1, task: 'Make a decision about what\'s fair', helper: 'Human' },
        { id: 2, task: 'Process 1 million records instantly', helper: 'AI' },
        { id: 3, task: 'Create an inspiring speech', helper: 'Human' },
        { id: 4, task: 'Find patterns in huge datasets', helper: 'AI' }
      ]
    },
    wrenDialogue: [
      'I\'m strong, but I\'m stronger with YOU!',
      'Humans + AI = amazing things!',
      'Let\'s do great things together!'
    ],
    learningOutcome: 'AI and humans have different strengths. Working together, they accomplish more than either alone!'
  },

  // Y2_L04-L10 (Simplified format for rapid completion)
  { id: 'Y2_L04', yearGroup: 2, lessonNumber: 4, term: 2, title: 'Sorting and Organization', concept: 'How AI organizes information', duration: 30, content: '# 📊 Sorting and Organization\n\nAI learns to put things into groups - just like organizing your toys!\n\n## How AI Sorts\n1. Learns what each group looks like\n2. Finds patterns in data\n3. Puts new items in correct groups\n\n## Real Examples\n- Email: Sort spam vs real mail\n- Photos: Group by person, place, date  \n- Shopping: Organize by category\n- Music: Sort by genre\n\nYour job: Teach Wren to sort things correctly!', activities: [{ type: 'exploration', title: 'Find categories around you', description: 'Notice how things are organized', duration: 5 }, { type: 'interactive', title: 'Classify items', description: 'Put items in the right groups', duration: 10 }, { type: 'project', title: 'Create your own system', description: 'Design a sorting system', duration: 12 }, { type: 'quiz', title: 'Test your knowledge', description: 'Answer sorting questions', duration: 3 }], interactiveTask: { type: 'drag-drop-sorting', description: 'Sort items by category!' }, wrenDialogue: ['Sorting helps me understand!', 'Thank you for organizing!', 'I learn so much!'], learningOutcome: 'You understand how AI categorizes information!' },

  { id: 'Y2_L05', yearGroup: 2, lessonNumber: 5, term: 2, title: 'Patterns in Numbers', concept: 'Math and AI', duration: 30, content: '# 🔢 Patterns in Numbers\n\nAI uses NUMBERS to understand everything!\n\n## How It Works\n- Each object gets measurements\n- AI finds patterns in numbers\n- Recognizes groups by patterns\n\n## Examples\n- Weather: Temperature + humidity = forecast\n- Stocks: Past prices = future trends\n- Sports: Player stats = performance\n- Grades: Test scores = understanding level\n\nMath is AI\'s secret language!', activities: [{ type: 'exploration', title: 'Find number patterns', description: 'Notice patterns in data', duration: 5 }, { type: 'interactive', title: 'Pattern recognition', description: 'Identify sequences', duration: 10 }, { type: 'project', title: 'Create patterns', description: 'Make your own dataset', duration: 12 }, { type: 'quiz', title: 'Pattern quiz', description: 'Test your skills', duration: 3 }], interactiveTask: { type: 'text-input', description: 'What patterns do you see?' }, wrenDialogue: ['Numbers tell stories!', 'Math is everywhere!', 'You teach me well!'], learningOutcome: 'You understand how AI uses math!' },

  { id: 'Y2_L06', yearGroup: 2, lessonNumber: 6, term: 2, title: 'Learning from Mistakes', concept: 'How AI improves', duration: 30, content: '# 🔄 Learning from Mistakes\n\nEveryone makes mistakes - AI too!\n\n## The Learning Loop\n1. Try something\n2. Check if right\n3. If wrong, learn why\n4. Try again better\n5. Get smarter!\n\n## Mistakes = Superpower\n- Each mistake teaches\n- Better the next time\n- Keeps improving forever\n\n## Real Examples\n- AI learns your voice patterns\n- Game AI learns your strategy\n- Robots learn to walk better\n- Language AI learns correct grammar\n\nNever fear mistakes - they make you stronger!', activities: [{ type: 'exploration', title: 'Learn from errors', description: 'Remember a helpful mistake', duration: 5 }, { type: 'interactive', title: 'Practice and improve', description: 'Get better through repetition', duration: 10 }, { type: 'project', title: 'Track improvement', description: 'Show your progress', duration: 12 }, { type: 'quiz', title: 'Growth mindset', description: 'Reflect on learning', duration: 3 }], interactiveTask: { type: 'text-input', description: 'How did a mistake help you?' }, wrenDialogue: ['Mistakes help me learn!', 'I get better each time!', 'Thank you for patience!'], learningOutcome: 'You understand that mistakes are learning!' },

  { id: 'Y2_L07', yearGroup: 2, lessonNumber: 7, term: 3, title: 'AI Sees Faces', concept: 'Facial recognition', duration: 30, content: '# 👤 AI Sees Faces\n\nYour phone knows it\'s YOU! How?\n\n## Face Measurements\n- Distance between eyes\n- Nose shape and size\n- Face proportions\n- Unique marks\n\nYour face = unique number signature!\n\n## How It Works\n1. Learn from 1,000,000 faces\n2. Find patterns\n3. Measure YOUR face\n4. Compare and match\n5. Say \"Hello [Name]!\"\n\n## Uses Today\n- Unlock phones\n- Tag photos\n- Airport security\n- Gaming\n\n## Privacy Warning\nFace recognition is powerful! Companies should ask permission!', activities: [{ type: 'exploration', title: 'Notice face features', description: 'Observe unique characteristics', duration: 5 }, { type: 'interactive', title: 'Match faces', description: 'Identify faces', duration: 10 }, { type: 'project', title: 'Analyze faces', description: 'Study proportions', duration: 12 }, { type: 'quiz', title: 'Privacy questions', description: 'Think about ethics', duration: 3 }], interactiveTask: { type: 'text-input', description: 'What makes your face unique?' }, wrenDialogue: ['I can recognize you!', 'You\'re special and unique!', 'Privacy matters!'], learningOutcome: 'You understand facial recognition and privacy!' },

  { id: 'Y2_L08', yearGroup: 2, lessonNumber: 8, term: 3, title: 'Talking to AI', concept: 'Natural language', duration: 30, content: '# 💬 Talking to AI\n\nAI understands words just like you do!\n\n## AI Learns Language By\n- Reading billions of texts\n- Finding word patterns\n- Understanding context\n- Learning meaning\n\n## Examples\n- Same word, different meanings\n- Context shows the real meaning\n- Tone matters\n- Grammar patterns help\n\n## AI Conversations\n- Alexa understands voice\n- ChatGPT answers questions\n- Game characters talk back\n- Your phone predicts words\n\nThe more you talk to AI, the better it understands!', activities: [{ type: 'exploration', title: 'Notice language patterns', description: 'How people talk', duration: 5 }, { type: 'interactive', title: 'Teach language', description: 'Create conversations', duration: 10 }, { type: 'project', title: 'Write dialogues', description: 'Design AI conversations', duration: 12 }, { type: 'quiz', title: 'Language quiz', description: 'Test understanding', duration: 3 }], interactiveTask: { type: 'text-input', description: 'Ask Wren something!' }, wrenDialogue: ['I love talking!', 'Your words teach me!', 'Keep chatting!'], learningOutcome: 'You understand how AI processes language!' },

  { id: 'Y2_L09', yearGroup: 2, lessonNumber: 9, term: 3, title: 'AI and Games', concept: 'Game AI strategy', duration: 30, content: '# 🎮 AI and Games\n\nWhy does game AI get harder? IT LEARNS YOU!\n\n## How Game AI Works\n1. Watches you play\n2. Learns your moves\n3. Finds your patterns\n4. Predicts what you\'ll do\n5. Counters your strategy\n\n## Difficulty Levels\n- Easy: AI plays randomly\n- Medium: Remembers your moves\n- Hard: Predicts your tactics\n- Hardest: Learned from millions of games\n\n## Amazing AI\n- AlphaGo beat world Go champion\n- Chess AI beats grandmasters\n- Video game AIs learn playstyles\n- Poker AIs bluff realistically\n\nThe best way to win? Learn faster than the AI!', activities: [{ type: 'exploration', title: 'Game strategies', description: 'Notice tactics in games', duration: 5 }, { type: 'interactive', title: 'Outsmart AI', description: 'Try to beat game AI', duration: 10 }, { type: 'project', title: 'Design game AI', description: 'Plan smart opponent behavior', duration: 12 }, { type: 'quiz', title: 'Strategy quiz', description: 'Test strategy knowledge', duration: 3 }], interactiveTask: { type: 'text-input', description: 'What\'s your favorite game strategy?' }, wrenDialogue: ['I love games!', 'Learning your strategy!', 'Want to play?'], learningOutcome: 'You understand how game AI learns and adapts!' },

  { id: 'Y2_L10', yearGroup: 2, lessonNumber: 10, term: 3, title: 'Your Digital Footprint', concept: 'Privacy and data', duration: 30, content: '# 👣 Your Digital Footprint\n\nEverything online leaves a TRACE!\n\n## What They Know\n- Websites you visit\n- Time spent on each\n- What you search\n- What you click\n- What you buy\n- Your location\n- Your interests\n- Your friends\n\n## Your Footprint = Valuable!\nCompanies make BILLIONS from your data!\n\n## What They Do\n✓ Show better recommendations\n✗ Target manipulative ads\n✗ Sell data to others\n✗ Track without permission\n\n## You Have Power!\n- Make accounts private\n- Use strong passwords\n- Check privacy settings\n- Say NO to data sharing\n- Ask: \"Do they need this?\"\n\nYour data is YOURS!\nDon\'t give it away for free!', activities: [{ type: 'exploration', title: 'Track your data', description: 'What do you share daily?', duration: 5 }, { type: 'interactive', title: 'Privacy controls', description: 'Learn privacy settings', duration: 10 }, { type: 'project', title: 'Data audit', description: 'List what you share', duration: 12 }, { type: 'quiz', title: 'Privacy quiz', description: 'Test privacy knowledge', duration: 3 }], interactiveTask: { type: 'text-input', description: 'What data won\'t you share?' }, wrenDialogue: ['Your privacy matters!', 'Your data is valuable!', 'You have power!'], learningOutcome: 'You understand and can protect your digital privacy!' }
];

module.exports = comprehensiveLessons;


