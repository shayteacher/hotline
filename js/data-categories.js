/* ============================================================
   DATA-CATEGORIES.JS
   5 podcast categories, each with:
   - name, vibe, color class
   - hostA / hostB intro lines
   - 20 subtopics (numbers 1-20 within that category)
   - 4 emergency scenarios specific to that category
   ============================================================ */

const categories = [
  {
    id: 'school',
    name: 'School Life Podcast',
    vibe: 'The Daily Survival Guide',
    colorClass: 'cat-school',
    range: [1, 20],
    hostA: "Welcome back to the Hotline. Today we are teaching our teacher how to survive a standard day of Korean public middle school.",
    hostB: "Because right now, he is completely lost. Today's mystery topic is...",
    topics: [
      "School Uniform Rules",
      "School Lunch (Geopsik)",
      "Physical Education Class",
      "Hallway Doodling",
      "Sleeping During Math",
      "Sneaking Snacks in Class",
      "Class President Election",
      "Cleaning Time (Cheongso)",
      "Rainy Day Dismissal",
      "School Festival Talent Show",
      "Midterm Exams Stress",
      "Final Exams Panic",
      "Sports Day (Cheoyukdaehoe)",
      "Teacher's Pet Drama",
      "Switching Seats Draw",
      "School Field Trip (Sopoong)",
      "Forgetting Gym Clothes",
      "Strict Dean of Students Encounter",
      "School Infirmary Escape",
      "Oral Test Blanking"
    ],
    emergencies: [
      {
        id: 'S1',
        title: "Lunch Betrayal",
        scenario: "It is Geopsik time. The teacher takes one bite of spicy kimchi soup and a giant red drop lands directly on his white shirt. Class starts in four minutes.",
        optionA: "Cover the stain with a school badge or sticker immediately.",
        optionB: "Run to the restroom and attack it with hand soap and cold water."
      },
      {
        id: 'S2',
        title: "Oral Test Freeze",
        scenario: "The teacher is called on to answer a Korean language question in front of the whole class. His mind goes completely blank. Everyone is staring.",
        optionA: "Say a confident random word and bow deeply.",
        optionB: "Pretend to sneeze violently and ask for five more minutes."
      },
      {
        id: 'S3',
        title: "Uniform Violation",
        scenario: "The strict dean of students stops our teacher in the hallway. His shirt is untucked, his badge is missing, and he is wearing the wrong shoes.",
        optionA: "Apologize in broken Korean and run away very fast.",
        optionB: "Point at a random student as a distraction and walk away calmly."
      },
      {
        id: 'S4',
        title: "Cleaning Time Crisis",
        scenario: "It is Cheongso time. Every student has a job. The teacher has no idea what to do and is standing in the middle of the classroom holding a broom incorrectly.",
        optionA: "Copy exactly what the student next to you is doing.",
        optionB: "Sweep aggressively into the corner and pretend you have been there the whole time."
      }
    ]
  },

  {
    id: 'hagwon',
    name: 'Midnight Grind Podcast',
    vibe: 'The Academic Matrix',
    colorClass: 'cat-hagwon',
    range: [21, 40],
    hostA: "Welcome to the Midnight Grind. This is the segment where we explain the intense world of after-school academies to a foreigner who gets to go home at 4:30 PM.",
    hostB: "Prepare your brain, teacher. Today's survival topic is...",
    topics: [
      "10 PM Hagwon Curfew",
      "Shuttle Bus Sleep Phase",
      "Level Test Panic",
      "Hagwon Homework Pile",
      "Math Academy Grind",
      "English Vocabulary Drills",
      "Study Cafe (Stuca) Sessions",
      "Reading Room (Dokseo-sil) Silence",
      "Missing the Shuttle Bus",
      "Secret Texting Under Desk",
      "Triangle Kimbap Between Academies",
      "Heavy Backpack Problems",
      "Pop Quiz Surprise",
      "Study Timer Tracking",
      "Highlighter Color Coding",
      "Academic Burnout Phase",
      "Perfect Test Score Hype",
      "Failing a Vocab Test",
      "Midnight Exam Cramming",
      "Asking a Scary Teacher Questions"
    ],
    emergencies: [
      {
        id: 'H1',
        title: "Hagwon Homework",
        scenario: "The teacher walks into the hagwon classroom. He forgot his workbook at home. The instructor is already handing out the graded homework. He has zero seconds.",
        optionA: "Tell the teacher the workbook is being repaired at a stationery shop.",
        optionB: "Hide in the bathroom until the homework collection is completely finished."
      },
      {
        id: 'H2',
        title: "Shuttle Abandonment",
        scenario: "The teacher is running for the hagwon shuttle bus. The driver makes direct eye contact, closes the door, and drives away anyway.",
        optionA: "Chase the bus on foot while screaming the driver's name.",
        optionB: "Call a taxi and spend money you do not have to arrive before attendance is taken."
      },
      {
        id: 'H3',
        title: "Level Test Disaster",
        scenario: "The teacher receives his hagwon level test results. He has been placed in the absolute beginner class with students who are six years old.",
        optionA: "Accept it humbly and sit in the tiny chair with full dignity.",
        optionB: "Challenge the result and demand a second test immediately."
      },
      {
        id: 'H4',
        title: "Read Receipt",
        scenario: "The hagwon instructor sends a message asking why the teacher missed yesterday's session. He accidentally opens it, leaving it on Read for three full minutes.",
        optionA: "Turn the phone off and pretend you drove into a tunnel.",
        optionB: "Reply with an extremely long and emotional apology message immediately."
      }
    ]
  },

  {
    id: 'food',
    name: 'Food Hotline Podcast',
    vibe: 'The Spicy Kitchen / Convenience Store Mukbang',
    colorClass: 'cat-food',
    range: [41, 60],
    hostA: "Welcome back to the Food Hotline. Today we are saving our teacher's stomach from severe spicy danger and terrible convenience store choices.",
    hostB: "Grab your milk, teacher. Today's mystery food topic is...",
    topics: [
      "Buldak Ramen Spice Level",
      "CU Ice Cups Selection",
      "GS25 Triangle Kimbap Shortage",
      "Mint Chocolate Controversy",
      "Malatang Level 3 Shock",
      "Tanghulu Crunch Sound",
      "Tteokbokki After School",
      "Banana Milk Comfort",
      "Convenience Store Steamed Buns",
      "Viral TikTok Snacks Hunt",
      "Choco Pie Rewards",
      "Hot Bar (Eomuk) Choices",
      "Sweet Potato Latte Craving",
      "Carbonara Buldak Upgrade",
      "Cafeteria Menu Disappointment",
      "Baskin Robbins Pint Split",
      "Sharing a Bag of Chips",
      "Secret Delivery Orders",
      "Local Bakery Treat Runs",
      "Running Out of Pocket Money"
    ],
    emergencies: [
      {
        id: 'F1',
        title: "Buldak Fire",
        scenario: "The teacher ate an entire packet of black label Buldak Ramen alone. His tongue is melting. His face is red. He cannot form words. He is inside a CU.",
        optionA: "Drink an entire carton of banana milk as fast as physically possible.",
        optionB: "Run outside and press your tongue against the cold concrete sidewalk."
      },
      {
        id: 'F2',
        title: "Malatang Meltdown",
        scenario: "The teacher confidently ordered Level 3 Malatang to look cool in front of students. After two bites he is sweating through his shirt and crying silently.",
        optionA: "Pour an entire bowl of white rice into the soup to weaken it.",
        optionB: "Keep eating with tears streaming down your face and pretend everything is fine."
      },
      {
        id: 'F3',
        title: "Mint Choco",
        scenario: "The teacher ordered what he thought was an iced coffee. It arrives. It is a giant mint chocolate smoothie. He takes one sip. It tastes like frozen toothpaste.",
        optionA: "Force yourself to drink it because wasting food is embarrassing.",
        optionB: "Slide it across the table to someone else without making eye contact."
      },
      {
        id: 'F4',
        title: "Kimbap Shortage",
        scenario: "The teacher arrives at GS25 at 5:30 PM. The triangle kimbap shelf is completely empty. The next convenience store is fifteen minutes away. He is starving.",
        optionA: "Buy three packs of instant ramen and eat them dry as a snack.",
        optionB: "Ask the staff member if there are any hidden kimbap in the back storage room."
      }
    ]
  },

  {
    id: 'tech',
    name: 'Cyber Hotline Podcast',
    vibe: 'The Digital Drama Zone',
    colorClass: 'cat-tech',
    range: [61, 80],
    hostA: "Welcome to the Cyber Hotline. Today we are analyzing Korean internet rules and saving our teacher from committing major social media crimes.",
    hostB: "Turn your brightness up. Today's digital mystery topic is...",
    topics: [
      "KakaoTalk Group Chat Drama",
      "Instagram Story Close Friends",
      "Leaving a Friend on Read (Ipsik)",
      "Low Battery at 1%",
      "Cracking Phone Screen Tragedies",
      "TikTok Dance Challenge Rehearsal",
      "AirPods Low Battery Alert",
      "Losing Phone at School",
      "Accidental Video Call Invocations",
      "Photo Booth (Life Four Cuts) Poses",
      "Random Spam Messages",
      "iPad Note-Taking Aesthetics",
      "YouTube Shorts Rabbit Hole",
      "Direct Message (DM) Mistakes",
      "Changing Profile Pictures",
      "Phone Confiscated by Teacher",
      "Public Wi-Fi Disconnects",
      "Webtoon Binge-Watching",
      "Creating Group Chat Memes",
      "Missing an Idol Live Stream"
    ],
    emergencies: [
      {
        id: 'T1',
        title: "KakaoTalk Misclick",
        scenario: "The teacher meant to send a meme to one friend privately. He sent it to the school's 300-person parent group chat instead. Seen by 247 people in twelve seconds.",
        optionA: "Delete the message instantly and pretend the account was hacked.",
        optionB: "Leave the group chat immediately and switch to a new phone number."
      },
      {
        id: 'T2',
        title: "AirPod Down",
        scenario: "The teacher's AirPod falls out of his ear and bounces directly into the school bathroom toilet. It is still playing music from inside the bowl.",
        optionA: "Reach your hand in before the automatic flush activates.",
        optionB: "Leave it. Become a mono-audio person and never speak of it again."
      },
      {
        id: 'T3',
        title: "Phone Confiscated",
        scenario: "The homeroom teacher confiscates the foreign teacher's phone during a class observation because it went off. It will be returned after school at 5 PM.",
        optionA: "Beg the teacher in broken Korean and offer to teach a free English lesson.",
        optionB: "Accept it quietly and spend six hours pretending you do not need it."
      },
      {
        id: 'T4',
        title: "Photobooth Freeze",
        scenario: "The teacher and a student are inside a Life Four Cuts booth. The timer hits 2 seconds. They have not agreed on a pose. The camera is about to fire.",
        optionA: "Do the most aggressive double heart pose you have ever done in your life.",
        optionB: "Make the most uniquely ugly face possible and commit completely."
      }
    ]
  },

  {
    id: 'fashion',
    name: 'Style Police Podcast',
    vibe: 'The Trend Check / Fashion Emergency',
    colorClass: 'cat-fashion',
    range: [81, 100],
    hostA: "Welcome to the Style Police. Today we are evaluating the ultimate middle school fashion trends and trying to fix our teacher's tragic daily outfits.",
    hostB: "Look in the mirror, teacher. Today's aesthetic topic is...",
    topics: [
      "Bangs Hair Roller (Guroof)",
      "Olive Young Big Sale Scramble",
      "Lip Tint Stain on Uniform",
      "Bad Hair Day Cap Disguise",
      "Pajama Pants Under Uniform",
      "White Long Padding Jackets",
      "Clear Frame Glasses Style",
      "School Shoe Customization",
      "Matching Best Friend Keychains",
      "Piercing Ear Pain",
      "Sunscreen Ghost Face Effect",
      "Cute Socks Obsession",
      "Hoodies Over Blazers Constraint",
      "Testing Makeup at Olive Young",
      "Hair Straightener Burns",
      "Backpack Badge Decorating",
      "Classroom Mirror Selfies",
      "Oversized T-Shirt Comfort",
      "Hand Cream Scent Sharing",
      "Crocs Jibbitz Customization"
    ],
    emergencies: [
      {
        id: 'FA1',
        title: "Ghost Face",
        scenario: "The teacher applied Korean tone-up sunscreen in the dark before school. He arrives. Every student stares. His face is completely chalk white. He looks like a ghost.",
        optionA: "Apply the brightest lip tint available to balance out the horror.",
        optionB: "Run to the nearest sink and scrub the entire face with paper towels."
      },
      {
        id: 'FA2',
        title: "Olive Young War",
        scenario: "It is the final thirty minutes of the Olive Young Big Sale. The teacher needs one specific item. He enters the store. It is a complete warzone of middle school girls.",
        optionA: "Push through the crowd politely but aggressively and grab the last box.",
        optionB: "Ask a store employee to check the back storage room for more stock."
      },
      {
        id: 'FA3',
        title: "Roller Nightmare",
        scenario: "The teacher borrowed a student's hair roller for the demo. The velcro has become severely tangled in his hair. It will not come out. Class starts in two minutes.",
        optionA: "Cut it out with school scissors and accept the consequences.",
        optionB: "Wear a baseball cap over it and teach the entire lesson like nothing happened."
      },
      {
        id: 'FA4',
        title: "Padding Destruction",
        scenario: "The teacher's borrowed white long padding jacket catches on a desk corner. It tears open. White feathers immediately fill the entire classroom like a snowstorm.",
        optionA: "Seal the rip with black electrical tape and continue teaching.",
        optionB: "Blame it loudly on an invisible bird that flew in through the window."
      }
    ]
  }
];

/* ---- Helper functions used by other modules ---- */

function getCategoryByNumber(num) {
  return categories.find(cat => num >= cat.range[0] && num <= cat.range[1]);
}

function getTopicByNumber(num) {
  const cat = getCategoryByNumber(num);
  if (!cat) return null;
  const index = num - cat.range[0];
  return { category: cat, topic: cat.topics[index] };
}
