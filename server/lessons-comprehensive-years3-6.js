// Year 3-6 Lessons (Ages 7-11) - Comprehensive Format
// These lessons build on foundational AI knowledge with more sophisticated concepts

const year3to6Lessons = [
  // ===== YEAR 3 LESSONS (Ages 7-8) =====
  {
    id: 'Y3_L01', yearGroup: 3, lessonNumber: 1, term: 1,
    title: 'Information All Around: Data is Everywhere',
    concept: 'Understanding what data is and where it comes from',
    duration: 30,
    content: `ðŸ“Š # 📊 WHAT IS DATA? 📊
Data is INFORMATION. Facts about the world.

Examples of data:
- Your age: 8 years old (data!)
- Your height: 120 centimeters (data!)
- Your favorite color: blue (data!)
- Temperature outside: 20Â°C (data!)
- Score on a test: 95/100 (data!)

# 🔄 EVERY ACTION CREATES DATA 🔄

---

When you:
- Play a game â†’ data about your score, time played, levels completed
- Read a book â†’ data about which book, how long you read, which page
- Eat lunch â†’ data about what you ate, when you ate, how much
- Walk to school â†’ data about your route, how fast you walked, when you left

---

# 🎯 HOW IS DATA COLLECTED? 🎯
CAMERAS: Collect image data
- Photos store: color, brightness, shapes, movement
- Security cameras store: who walks by, when they walk, which direction

---

THERMOMETERS: Collect temperature data
- Room thermometers track: temperature each minute
- Weather stations track: temperature, humidity, wind, pressure

PHONES: Collect tons of data!
- Location data: where you are
- App usage data: which apps you use, how long
- Contact data: who you call, text, email
- Search data: what you look up

COMPUTERS: Collect activity data
- How long you're on the computer
- Which websites you visit
- What you type
- How long you spend on each page

# ✨ DATA + PATTERNS = INFORMATION ✨
Imagine Wren collects this data about you:
- Every Monday: plays games for 2 hours
- Every Tuesday: does homework
- Every Wednesday: plays sports
- Every Saturday: plays with friends all day
- Every Sunday: spends time with family

---

Wren sees the PATTERN: "On weekdays, [User Name] does different activities. Weekends are for fun and family!"

That's not just data anymore. That's INFORMATION about you!

---

WHY DO COMPANIES COLLECT DATA?
Companies like Google, Facebook, Netflix collect data because:
- Data helps them understand customers
- Data helps them make better products
- Data helps them give you recommendations
- Data helps them serve you better

BUT BE CAREFUL:
Some companies collect too much data or use it in bad ways:
- Selling your data to other companies
- Following you around the internet
- Knowing where you live and go
- Knowing what you like and don't like

GOOD COMPANIES ask: "Do you want to share this data?" and respect your NO.
BAD COMPANIES collect data without asking.

---

# 💎 YOUR DATA IS VALUABLE 💎

---

---

Your data is like your personal treasure! Guard it:
- Don't give passwords to strangers
- Don't share your location with unknown apps
- Be careful what you post online
- Ask: "Do I trust this company?"

---

YOUR JOB TODAY:
Discover what data is collected around you!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ“Š Data Discovery Hunt',
        description: 'For one day, track the DATA you create: What app did you use? For how long? What did you search? What games did you play? What temperature was it outside? What did you eat? Write down at least 15 different pieces of data you create or experience. You\'re a data detective!',
        duration: 5,
        tips: 'Data is everywhere! Every action, every moment creates data!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Sort the Data Types',
        description: 'I\'ll give you information. You decide what TYPE of data it is: Location data, Activity data, Health data, Preference data, or Time data. Learn to categorize information!',
        duration: 10,
        tips: 'Think: Is this about WHERE, WHAT, HOW LONG, HEALTH, or WHAT YOU LIKE?'
      },
      {
        type: 'project',
        title: 'ðŸ“ˆ Create Your Data Profile',
        description: 'For 3 days, collect data about yourself: Wake time, meals eaten, activities, sleep time, mood, who you spent time with, what you learned. Make a chart or graph showing YOUR DATA. This is what companies see about you!',
        duration: 12,
        tips: 'Be specific! The more detailed your data, the more accurate the picture!'
      },
      {
        type: 'quiz',
        title: 'â“ Data Expert Challenge',
        description: '1) # 📊 WHAT IS DATA? 📊 2) Where is data collected? 3) Why should you protect your personal data?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'classification',
      description: 'Categorize different types of data!'
    },
    wrenDialogue: [
      'Data is all around you!',
      'Understanding data helps you understand the world!',
      'Your data tells your story!'
    ],
    learningOutcome: 'Data is information. Everything you do creates data. Protect your personal data!'
  },

  {
    id: 'Y3_L02', yearGroup: 3, lessonNumber: 2, term: 1,
    title: 'From Data to Decisions: How Companies Use Information',
    concept: 'Understanding how AI turns data into decisions that affect you',
    duration: 30,
    content: `ðŸ” # 🔍 HOW DO COMPANIES USE YOUR DATA? 🔍
Every company that has your data asks: "What can we learn? What can we improve?"

EXAMPLE 1: STREAMING PLATFORMS (Netflix, YouTube, TikTok)
DATA THEY COLLECT:- What videos you watch
- How long you watch
- Which videos you skip
- Which ones you rewatch
- When you watch
- What device you use
- What country you're in

WHAT THEY LEARN:"This person likes action movies, watches at night, and prefers short videos."

DECISION THEY MAKE:"Show this person more action movies, especially short ones, at night when they usually watch."

RESULT:You see better recommendations! But... they also keep you watching longer (which makes them money).

EXAMPLE 2: SHOPPING APPS & WEBSITES
DATA THEY COLLECT:- What items you look at
- How long you look at each
- What you add to cart
- What you buy
- What price makes you stop looking
- What items you compare

WHAT THEY LEARN:"This person likes sports clothes, usually buys on Sundays, and stops looking if price > $50."

DECISION THEY MAKE:"On Sunday evening, send them a message: 'Sports shorts on sale! Now $45!'"

RESULT:They get more sales. You might buy something you actually like. Win-win... or they manipulate you?

EXAMPLE 3: GAME APPS
DATA THEY COLLECT:- How long you play
- Which levels you get stuck on
- How many times you try before winning
- When you quit playing
- Do you spend money?
- How frustrated do you seem?

WHAT THEY LEARN:"This person is getting bored. Level 5 is too hard."

DECISION THEY MAKE:"Make level 5 easier. Give them power-ups. Keep them playing!"

RESULT:You keep playing (which is fun!). But... they're manipulating you to stay in the app longer.

---

THE ETHICAL QUESTION:
Is using YOUR DATA to change behavior...
âœ… GOOD: If it helps you (better recommendations, better prices, better experience)
âŒ BAD: If it manipulates you unfairly (keeping you addicted, making you buy things you don't want)

---

REAL EXAMPLES OF DATA ABUSE:
âŒ Location TrackingApps track where you go even when not using them. One company found where protesters gathered and sold that data to others. That's BAD.

âŒ Price DiscriminationSome websites charge YOU more because they know you're willing to pay. That's UNFAIR.

âŒ Manipulative GamesGames use "dark patterns" - psychological tricks to make you addicted and spend money. That's HARMFUL.

âœ… GOOD DATA USE:
âœ… Medical AppsCollect health data to help doctors understand your health and improve treatment. That HELPS.

âœ… Smart Traffic LightsCollect traffic data to reduce traffic jams. That HELPS everyone.

âœ… Personal AssistantsLearn your preferences to actually make your life easier. That HELPS.

---

YOUR POWER:
You can:
- Choose which companies you trust
- Say NO to data collection
- Ask: "How will you use my data?"
- Delete apps that manipulate you
- Use privacy settings

---

YOUR JOB TODAY:
Understand how data becomes decisions that affect YOU!
    `,
    activities: [
      {
        type: 'exploration',
        title: 'ðŸ”Ž Investigate Company Data Use',
        description: 'Pick one app or website you use. Read their privacy policy or data usage terms (or ask a parent to help). Write: What data do they collect? How do they use it? Is it transparent or hidden? Does it feel fair? You\'re learning to be a data privacy detective!',
        duration: 5,
        tips: 'Privacy policies are long and boring, but they tell the truth about data collection!'
      },
      {
        type: 'interactive',
        title: 'ðŸŽ¯ Spot Good vs. Bad Data Use',
        description: 'I\'ll describe scenarios where companies use data. You decide: Good data use or Bad data use? Why? Think about whether it helps people, manipulates them, violates privacy, or is deceptive!',
        duration: 10,
        tips: 'Ask: Does this help me or manipulate me? Does it respect my privacy?'
      },
      {
        type: 'project',
        title: 'ðŸ“‹ Create Data Privacy Guidelines',
        description: 'Design YOUR OWN data privacy policy. What data would YOU allow companies to collect? What would you forbid? How would you use data ethically? What would you never do? Create a "Data Privacy Manifesto" for your future company!',
        duration: 12,
        tips: 'Think about fairness, honesty, and respect!'
      },
      {
        type: 'quiz',
        title: 'â“ Data Use Expert Challenge',
        description: '1) # 🔍 HOW DO COMPANIES USE YOUR DATA? 🔍 2) What\'s the difference between helpful and manipulative data use? 3) What power do YOU have?',
        duration: 5
      }
    ],
    interactiveTask: {
      type: 'ethics-discussion',
      description: 'Is this good or bad data use? Why?'
    },
    wrenDialogue: [
      'Your data tells your story!',
      'Companies should use it ethically!',
      'You have power to protect your data!'
    ],
    learningOutcome: 'Companies use data to make decisions. Some help you, some manipulate you. Know the difference!'
  }
  // Placeholder structures for Y3_L03-L10, then Y4, Y5, Y6 lessons with similar detailed content
  // Each lesson should follow the template established in earlier years
];

module.exports = year3to6Lessons;


