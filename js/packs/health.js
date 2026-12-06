/* ChoiceLabs — Healthy habits (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js health */
CRData.pack({
 "topic": "health",
 "scenarios": [
  {
   "id": "health-can",
   "title": "A can for the bus ride",
   "place": "Team bus · ride to the away game",
   "text": "On the team bus to the away game, your teammate Ximena pulls two tall cans out of her bag. “Energy drinks. My brother says they make you faster.” The label says they aren’t for kids. You stayed up late, and your legs already feel heavy.",
   "ask": "Ximena holds one out to you. What do you do?",
   "alt": "On a bus, a teammate in a jersey grins and holds something out to you while you rub the back of your neck, thinking.",
   "talk": "What do you do when you feel tired before something important? What helps your body wake up?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "neck"
    ],
    "them": [
     [
      "k12",
      "cheeky",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "chug",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take the can and drink it fast so you’re ready for warm-ups",
     "impact": "Feeling tired before a game is rough, and wanting a boost makes sense. But drinks like this are made for adults. They can make a kid’s heart race and stomach churn, and they often wear off fast, sometimes right in the second half.",
     "next": "If you already drank it, sip water and tell your coach how you feel. Next time, ask, “Got any water or a snack?” instead.",
     "close": "A real boost comes from sleep, water and food, not a can."
    },
    {
     "id": "water",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “I’m good, those aren’t for kids,” and grab your water and a snack",
     "impact": "You turn it down without making it a big deal. Water and a snack give your body fuel that lasts through the whole game. You may still feel a bit tired, but you won’t get the jittery crash halfway through.",
     "next": "Aim for an early bedtime tonight. If Ximena asks, try, “I play better when I sleep. Want half my snack?”",
     "close": "Your body plays best on the basics."
    },
    {
     "id": "sips",
     "kind": "mixed",
     "act": "share",
     "label": "Take a few sips to be friendly, then hand the rest back",
     "impact": "Not wanting to make things weird with a teammate is understandable, and you stopped early. But a few sips is still the same drink, and your legs are still tired from last night. Ximena may also think you’re in for the next one.",
     "next": "Hand it back and say it plainly: “Actually, I’ll pass. I’m sticking with water.” Then drink some.",
     "close": "You can be friendly and still say no thanks."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re on the team bus to an away game. Your teammate Ximena pulls out two tall cans. “Energy drinks. My brother says they make you faster.” The label says they aren’t for kids. You stayed up late, and you feel tired.",
     "ask": "Ximena holds one out. What do you do?",
     "talk": "What do you do when you feel tired before something big? What helps you wake up?",
     "choices": {
      "chug": {
       "label": "Take the can and drink it fast before warm-ups",
       "impact": "Wanting a boost makes sense when you’re tired. But these drinks are made for grown-ups. They can make your heart race and your stomach hurt, and they wear off fast.",
       "next": "If you drank it, sip water and tell your coach how you feel. Next time, ask, “Got any water?”",
       "close": "Real energy comes from sleep, water and food."
      },
      "water": {
       "label": "Say, “I’m good, those aren’t for kids,” and grab your water and a snack",
       "impact": "You say no without making a big deal of it. Water and a snack give you energy that lasts the whole game. You won’t get shaky halfway through.",
       "next": "Go to bed early tonight. If Ximena asks, say, “I play better when I sleep. Want some of my snack?”",
       "close": "Your body plays best on the basics."
      },
      "sips": {
       "label": "Take a few sips to be friendly, then give it back",
       "impact": "You didn’t want to make it weird, and you stopped early. But a few sips is still the same drink. Ximena may think you want one next time too.",
       "next": "Say it plainly: “Actually, I’ll pass. I’m sticking with water.”",
       "close": "You can be friendly and still say no thanks."
      }
     }
    },
    "early": {
     "text": "You ride the bus to a soccer game. Your friend Ximena has a big can. It says it is not for kids. “It makes you fast!” she says.",
     "ask": "She holds it out. What do you do?",
     "talk": "What helps you feel ready to play?",
     "choices": {
      "chug": {
       "label": "Drink the can fast",
       "impact": "You want to feel fast. But this drink is for grown-ups. It can make your tummy hurt.",
       "next": "Drink some water. Tell your coach how you feel.",
       "close": "Water and sleep help you play."
      },
      "water": {
       "label": "Say, “No thanks,” and drink your water",
       "impact": "You say no in a nice way. Water helps your body. You feel good all game.",
       "next": "Ask Ximena, “Want some of my snack?”",
       "close": "Your body likes water best."
      },
      "sips": {
       "label": "Take a little sip, then give it back",
       "impact": "You wanted to be nice. But the drink is still not for kids. A sip is still some.",
       "next": "Say, “No thanks. I have water.”",
       "close": "You can be nice and still say no."
      }
     }
    }
   }
  },
  {
   "id": "health-chapter",
   "title": "Behind the locked door",
   "place": "Your room · 10:40 on a school night",
   "text": "It’s 10:40 on a school night, and your book has just reached the best part. The detective is about to open the locked door. Your eyes sting and you’ve yawned three times, but you have to know what’s behind it. You have a quiz first period.",
   "ask": "The house is quiet. What do you do?",
   "alt": "In a dark bedroom, you hold an open book with a curious face under a soft light from above.",
   "talk": "What makes it hard for you to stop and go to sleep? What helps you wind down at night?",
   "scene": {
    "bg": "room",
    "me": [
     "curious",
     "hold",
     "book"
    ],
    "them": [],
    "extra": "light"
   },
   "choices": [
    {
     "id": "finish",
     "kind": "risky",
     "act": "read",
     "label": "Keep reading until you find out, even if it takes another hour",
     "impact": "A gripping story is hard to put down, and that’s part of what makes reading great. But a tired brain forgets things, and the quiz comes early. Tomorrow you might feel foggy and cranky, and the ending you rushed through may barely stick.",
     "next": "Before you start reading tomorrow night, pick a stopping point, like the end of a chapter, and set a reminder ten minutes before lights-out.",
     "close": "The book will still be there in the morning."
    },
    {
     "id": "wonder",
     "kind": "mixed",
     "act": "think",
     "label": "Switch off the light but keep guessing what’s behind the door",
     "impact": "You put the book down, and that’s the hard part. But lying there guessing keeps your brain busy, so sleep comes slowly. You may still be awake at eleven thirty, wondering about that door.",
     "next": "Give your brain a calmer job. Picture a slow walk somewhere you love, and breathe out a little longer than you breathe in.",
     "close": "Stopping the book is step one. Letting your mind rest is step two."
    },
    {
     "id": "guess",
     "kind": "strong",
     "act": "write",
     "label": "Mark the page, jot one guess about the door on a sticky note, and turn off the light",
     "impact": "Writing your guess down gives your brain a place to park the question, so it can let go. You’ll get the sleep you need for the quiz. And tomorrow, the answer will be waiting for you like a treat.",
     "next": "Make it a habit. Choose a lights-out time and stop at the end of the chapter before it, even when the story is good.",
     "close": "Rest now. Find out tomorrow."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s 10:40 on a school night. Your book just got to the best part. The detective is about to open a locked door. Your eyes sting, and you keep yawning. You have a spelling quiz in the morning.",
     "ask": "The house is quiet. What do you do?",
     "talk": "What makes it hard for you to stop and go to sleep? What helps you calm down at night?",
     "choices": {
      "finish": {
       "label": "Keep reading until you find out, even if it takes an hour",
       "impact": "A great story is hard to put down. But a tired brain forgets things. Tomorrow you might feel foggy and grumpy during the quiz.",
       "next": "Tomorrow, pick a stopping point before you start. The end of a chapter works well.",
       "close": "The book will still be there in the morning."
      },
      "wonder": {
       "label": "Turn off the light but keep guessing what’s behind the door",
       "impact": "You put the book down, and that was hard. But guessing keeps your brain busy. Sleep comes slowly, and you stay awake a long time.",
       "next": "Give your brain a calm job. Picture a slow walk somewhere you love. Breathe out slowly.",
       "close": "Rest your book, then rest your mind."
      },
      "guess": {
       "label": "Mark the page, write one guess on a sticky note, and turn off the light",
       "impact": "Writing your guess down helps your brain let go of the question. You get the sleep you need. Tomorrow the answer will be waiting.",
       "next": "Pick a lights-out time. Stop at the end of a chapter before it, even when the story is good.",
       "close": "Rest now. Find out tomorrow."
      }
     }
    },
    "early": {
     "title": "Just one more page",
     "place": "Your room · bedtime",
     "text": "It is bedtime. Your light is off. But you have a fun book and a little flashlight. You want to see what happens next. Your eyes feel heavy.",
     "ask": "What do you do?",
     "talk": "What helps you feel sleepy at bedtime?",
     "choices": {
      "finish": {
       "label": "Keep reading with the flashlight",
       "impact": "The book is fun. But your body needs sleep. Tomorrow you feel tired and grumpy.",
       "next": "Next time, pick a page to stop on. Then say good night.",
       "close": "The book will wait for you."
      },
      "wonder": {
       "label": "Turn off the flashlight but keep thinking about the book",
       "impact": "You turned it off. That was hard. But your busy mind keeps you awake.",
       "next": "Think of something calm. Take slow breaths.",
       "close": "Let your mind rest too."
      },
      "guess": {
       "label": "Draw what you think happens, then go to sleep",
       "impact": "Now your idea is safe on paper. Your body gets to rest. You can read more in the morning.",
       "next": "Pick a time to stop each night. Then stick to it.",
       "close": "Sleep now. Find out tomorrow."
      }
     }
    }
   }
  },
  {
   "id": "health-thirsty",
   "title": "Hot day, no bottle",
   "place": "Soccer camp · hot afternoon",
   "text": "It’s the hottest day of soccer camp, and your group has been running drills for an hour. Your water bottle is at home on the counter. Your mouth is dry, your head is starting to pound, and your legs feel wobbly. Coach Lindqvist calls, “One more round!”",
   "ask": "Everyone is lining up again. What do you do?",
   "alt": "On a sunny sports field, your coach stands with hands on hips while you hold your head in your hands.",
   "talk": "How does your body tell you it needs water or a rest? What do you usually do when you notice?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "headHold"
    ],
    "them": [
     [
      "coach",
      "firm",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "speak",
     "kind": "strong",
     "act": "tell",
     "label": "Jog to Coach Lindqvist and say, “I left my water at home and my head hurts. Can I get a drink?”",
     "impact": "Coaches want to know this, and most camps keep extra water for exactly this reason. A drink and a few minutes in the shade can stop a headache from turning into something worse. You’ll miss one round and play better in the next.",
     "next": "Sip slowly in the shade until you feel steady. Tonight, put your bottle by the door so it can’t get left behind.",
     "close": "Speaking up for your body is part of being a good teammate."
    },
    {
     "id": "shade",
     "kind": "mixed",
     "act": "walk",
     "label": "Slip off to sit in the shade without telling anyone why",
     "impact": "Resting is a smart move when your body feels off. But shade alone doesn’t fix being thirsty, and Coach may think you’re skipping out. Nobody knows you need water, so nobody brings you any.",
     "next": "Wave Coach over and say it: “I don’t have any water, and I feel wobbly.”",
     "close": "Rest helps. Rest plus water helps more."
    },
    {
     "id": "push",
     "kind": "risky",
     "act": "silent",
     "label": "Say nothing and keep running so nobody thinks you can’t handle it",
     "impact": "Not wanting to stop in front of everyone makes sense. But a pounding head and wobbly legs are your body asking for water. Pushing through in the heat can make you dizzy or sick, and then you might miss the whole afternoon.",
     "next": "Stop at the next break and tell Coach, “I need water. I don’t feel right.” Speaking up early is the strong move.",
     "close": "Listening to your body isn’t quitting."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s a very hot day at soccer camp. Your group has been running drills for an hour. Your water bottle is at home on the counter. Your mouth is dry, and your head is starting to hurt. Coach Lindqvist calls, “One more round!”",
     "ask": "Everyone is lining up again. What do you do?",
     "talk": "How does your body tell you it needs water or a rest? What do you do when you notice?",
     "choices": {
      "speak": {
       "label": "Tell Coach Lindqvist, “I forgot my water and my head hurts. Can I get a drink?”",
       "impact": "Coaches want to know this. Most camps keep extra water for hot days. A drink and some shade can stop a headache from getting worse.",
       "next": "Sip slowly in the shade. Tonight, put your bottle by the door so you won’t forget it.",
       "close": "Speaking up for your body is smart."
      },
      "shade": {
       "label": "Go sit in the shade without telling anyone why",
       "impact": "Resting is a good idea when you feel off. But shade doesn’t fix being thirsty. Coach doesn’t know you need water, so nobody brings you any.",
       "next": "Wave Coach over and say, “I don’t have any water, and I feel wobbly.”",
       "close": "Rest helps. Rest plus water helps more."
      },
      "push": {
       "label": "Say nothing and keep running so nobody thinks you can’t do it",
       "impact": "Stopping in front of everyone feels hard. But a sore head is your body asking for water. Pushing on in the heat can make you dizzy or sick.",
       "next": "At the next break, tell Coach, “I need water. I don’t feel right.”",
       "close": "Listening to your body isn’t quitting."
      }
     }
    },
    "early": {
     "text": "It is a very hot day at soccer camp. You forgot your water bottle. Your mouth is dry. Your head hurts. Coach says, “One more time!”",
     "ask": "What do you do?",
     "talk": "How does your body tell you it is thirsty?",
     "choices": {
      "speak": {
       "label": "Tell Coach, “I need water. My head hurts.”",
       "impact": "Coach is glad you told. Coach has extra water. You drink and feel better.",
       "next": "Sit in the shade and sip slowly.",
       "close": "Tell a grown-up when your body needs help."
      },
      "shade": {
       "label": "Go sit in the shade by yourself",
       "impact": "Resting is good. But you still need water. Coach does not know why you stopped.",
       "next": "Wave to Coach. Say, “I need water, please.”",
       "close": "Rest helps. Water helps too."
      },
      "push": {
       "label": "Keep running and say nothing",
       "impact": "You want to keep going. But your body needs water. You might get sick in the heat.",
       "next": "Stop and tell Coach, “I need water.”",
       "close": "It is okay to stop and drink."
      }
     }
    }
   }
  },
  {
   "id": "health-sink",
   "title": "Six kids at the sink",
   "place": "Cafeteria · right after recess",
   "text": "Recess ran long, and the lunch line is filling up fast. You just played four square on the dusty court, and your palms are gray. Six kids are waiting at the sink. Your friend Amara tugs your sleeve. “Skip it. The pizza’s going fast.”",
   "ask": "Amara is already heading for the line. What do you do?",
   "alt": "In a cafeteria, a friend with hair puffs points toward the lunch line with a cheeky look while you stand thinking with a hand on your chin.",
   "talk": "When do you find it easy to forget to wash your hands? What could help you remember?",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k7",
      "cheeky",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "skip",
     "kind": "risky",
     "act": "giveIn",
     "label": "Wipe your hands on your jeans and follow Amara to the line",
     "impact": "Getting there before the pizza runs out matters, and the sink line is long. But the dust and germs from the court go right onto your lunch. That’s one of the most common ways the colds going around class get passed from kid to kid.",
     "next": "Next time, head to the sink the moment recess ends, before the line builds. Soap, scrub while you count to twenty, rinse.",
     "close": "Twenty seconds at the sink can save you a lot of sniffles."
    },
    {
     "id": "wash",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Save me a spot, I’ll be quick,” and wash with soap",
     "impact": "You keep your friend and your lunch, and your hands are actually clean. The sink line usually moves faster than it looks. Washing before you eat is one of the easiest ways to stay healthy all winter.",
     "next": "Make it automatic: soap, then scrub the backs of your hands and between your fingers while you count to twenty, then rinse and dry.",
     "close": "A minute at the sink is a small trade."
    },
    {
     "id": "rinse",
     "kind": "mixed",
     "act": "walk",
     "label": "Run your hands under the water for two seconds and dash off",
     "impact": "You did stop at the sink, and that’s a start. But water alone mostly moves dirt around. Soap is what lifts the germs off your skin, and it needs a little time to work.",
     "next": "Add soap and count to twenty while you scrub. It’s only a few seconds more than you already spent.",
     "close": "Soap does the work water can’t."
    }
   ],
   "levels": {
    "upper": {
     "text": "Recess ran long, and the lunch line is filling up fast. You just played four square on the dusty court. Your hands are gray. Six kids are waiting at the sink. Your friend Amara says, “Skip it. The pizza’s going fast.”",
     "ask": "Amara is heading for the line. What do you do?",
     "talk": "When is it easy for you to forget to wash your hands? What could help you remember?",
     "choices": {
      "skip": {
       "label": "Wipe your hands on your pants and follow Amara",
       "impact": "You want to get there before the pizza runs out. But the dirt and germs from the court go right onto your food. That’s how colds get passed around.",
       "next": "Next time, go to the sink right when recess ends. Use soap and scrub while you count to twenty.",
       "close": "Twenty seconds at the sink can save you sniffles."
      },
      "wash": {
       "label": "Say, “Save me a spot, I’ll be quick,” and wash with soap",
       "impact": "You keep your friend and your lunch, and your hands are clean. The line moves faster than it looks. Washing before you eat helps you stay well.",
       "next": "Scrub the backs of your hands and between your fingers. Count to twenty, then rinse and dry.",
       "close": "A minute at the sink is a small trade."
      },
      "rinse": {
       "label": "Splash your hands with water for two seconds and run",
       "impact": "You did stop at the sink, and that’s a start. But water alone mostly moves dirt around. Soap is what gets the germs off.",
       "next": "Add soap and count to twenty while you scrub. It only takes a few seconds more.",
       "close": "Soap does the work water can’t."
      }
     }
    },
    "early": {
     "place": "Lunchroom · after recess",
     "text": "Recess is over. You played in the sandbox, and your hands are dirty. Now it is lunch. Your friend Amara says, “Come on! No time to wash.”",
     "ask": "What do you do?",
     "talk": "When do you wash your hands each day?",
     "choices": {
      "skip": {
       "label": "Wipe your hands on your pants and go eat",
       "impact": "You want to eat fast. But the dirt goes on your food. Germs can make you sick.",
       "next": "Next time, wash right after recess. Use soap.",
       "close": "Clean hands help you stay well."
      },
      "wash": {
       "label": "Say, “Save me a seat!” and wash with soap",
       "impact": "Your hands get clean. Amara saves you a seat. You eat with clean hands.",
       "next": "Scrub while you sing a short song. Then rinse.",
       "close": "Soap and a song. That is all it takes."
      },
      "rinse": {
       "label": "Splash your hands with water and run",
       "impact": "You did stop at the sink. That is a start. But water alone does not get germs off.",
       "next": "Next time, use soap and count to twenty.",
       "close": "Soap does the big job."
      }
     }
    }
   }
  },
  {
   "id": "health-toast",
   "title": "Eight minutes to the bus",
   "place": "Kitchen · 7:52 on a school morning",
   "text": "Your alarm didn’t go off, and the bus comes in eight minutes. You’re hopping into one shoe when Dad holds out a piece of toast and a banana. “Eat something first.” Your stomach doesn’t feel awake yet, and your heart is racing. You just want to run.",
   "ask": "The bus is almost here. What do you do?",
   "alt": "In a kitchen, Dad kindly holds something out to you while you stand stiff and rushed.",
   "talk": "How do you feel at school on mornings you skip breakfast? What is a quick breakfast you like?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "overwhelmed",
     "tense"
    ],
    "them": [
     [
      "dad",
      "caring",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "skip",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Not hungry!” and run out the door",
     "impact": "Missing the bus feels like the worst thing right now, so skipping food makes sense. But your body has gone all night without eating. By second period you might feel shaky, foggy or grumpy, and fractions get harder on an empty stomach.",
     "next": "Keep a backup in your bag, like crackers or a piece of fruit, for mornings like this. Tonight, ask Dad to help you set a second alarm.",
     "close": "Even a small breakfast is fuel for your brain."
    },
    {
     "id": "cookies",
     "kind": "mixed",
     "act": "grab",
     "label": "Skip the toast and grab a handful of cookies from the jar on your way out",
     "impact": "Eating something is better than nothing, and cookies are quick. But a sweet snack on its own tends to give a fast burst that fades by mid-morning. The toast and banana would keep you going longer, and Dad already made them.",
     "next": "Take what Dad made and eat it on the walk to the bus. Save a cookie for lunch if you want one.",
     "close": "Pick the food that lasts until lunch."
    },
    {
     "id": "take",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Thanks, Dad!” and eat the banana on the way, toast in hand",
     "impact": "It takes five seconds to grab, and you can eat while you walk. Your brain gets the fuel it needs for the morning. Dad also sees that his help landed, which matters on a hectic day.",
     "next": "Tonight, set your shoes and bag by the door so tomorrow starts calmer.",
     "close": "Even a quick breakfast gives your morning a head start."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your alarm didn’t go off, and the bus comes in eight minutes. You’re pulling on one shoe when Dad holds out toast and a banana. “Eat something first.” You don’t feel hungry yet. You just want to run.",
     "ask": "The bus is almost here. What do you do?",
     "talk": "How do you feel at school when you skip breakfast? What is a quick breakfast you like?",
     "choices": {
      "skip": {
       "label": "Say, “Not hungry!” and run out the door",
       "impact": "Missing the bus feels like a big deal, so skipping food makes sense. But your body hasn’t eaten all night. By mid-morning you might feel shaky, foggy or grumpy.",
       "next": "Keep crackers or fruit in your bag for rushed mornings. Ask Dad to help you set a second alarm.",
       "close": "Even a small breakfast is fuel for your brain."
      },
      "cookies": {
       "label": "Skip the toast and grab a handful of cookies on your way out",
       "impact": "Eating something is better than nothing. But a sweet snack alone gives a quick burst that fades fast. The toast and banana would keep you going longer.",
       "next": "Take what Dad made and eat it on the way. Save a cookie for lunch if you want.",
       "close": "Pick the food that lasts until lunch."
      },
      "take": {
       "label": "Say, “Thanks, Dad!” and eat the banana on the way",
       "impact": "It takes five seconds to grab, and you can eat while you walk. Your brain gets fuel for the morning. Dad is glad his help worked.",
       "next": "Tonight, put your shoes and bag by the door. Tomorrow will start calmer.",
       "close": "A quick breakfast gives your morning a head start."
      }
     }
    },
    "early": {
     "place": "Kitchen · school morning",
     "text": "You woke up late. The bus is coming soon. Dad holds out toast and a banana. “Eat something,” he says. You want to run.",
     "ask": "What do you do?",
     "talk": "What do you like to eat in the morning?",
     "choices": {
      "skip": {
       "label": "Say, “Not hungry!” and run out",
       "impact": "You did not want to miss the bus. But your body needs food. Later you feel tired and grumpy.",
       "next": "Keep a snack in your bag for busy days.",
       "close": "Breakfast gives you energy."
      },
      "cookies": {
       "label": "Grab some cookies and run out",
       "impact": "You ate something. That helps a bit. But cookies alone do not last long. You get hungry soon.",
       "next": "Take the toast and banana with you too.",
       "close": "Pick food that lasts until lunch."
      },
      "take": {
       "label": "Say, “Thanks, Dad!” and take the banana",
       "impact": "You eat on the way. Your body gets energy. Dad is happy he helped.",
       "next": "Put your shoes by the door tonight.",
       "close": "A quick breakfast helps a lot."
      }
     }
    }
   }
  },
  {
   "id": "health-parade",
   "title": "The parade candy pile",
   "place": "Living room · after the town parade",
   "text": "You and your little sister Lucía dump your parade candy on the rug. You’ve already eaten six pieces, and your stomach feels sloshy and strange. Lucía tears open another wrapper. “Let’s eat all of it tonight!” She’s bouncing like a rubber ball.",
   "ask": "Lucía holds out a candy to you. What do you do?",
   "alt": "In a living room, your little sister happily holds out a treat to you while you hug your own arms.",
   "talk": "How do you know when you’ve had enough of a treat? How does your family save treats for later?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k1",
      "happy",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "jar",
     "kind": "strong",
     "act": "share",
     "label": "Say, “Let’s each pick three more, then save the rest in a jar for this week”",
     "impact": "Lucía still gets a treat, and so do you. Spreading the candy over a week means you get to enjoy it longer, without the sick, sticky feeling tonight. Little kids often copy big kids, so your plan helps her too.",
     "next": "Ask Mom or Dad for a jar with both your names on it, and pick a treat time, like after dinner.",
     "close": "Treats last longer when you spread them out."
    },
    {
     "id": "race",
     "kind": "risky",
     "act": "giveIn",
     "label": "Grab a fistful and race Lucía to see who can unwrap the most",
     "impact": "Parade candy is fun, and racing your sister is even more fun. But your stomach is already telling you it’s had plenty. Lots more sugar tonight could mean a stomachache and a hard time falling asleep, for both of you.",
     "next": "If your stomach hurts, stop, drink some water and tell Mom or Dad. Then put the rest in a jar for another day.",
     "close": "Your stomach usually knows when it’s had enough."
    },
    {
     "id": "shelf",
     "kind": "mixed",
     "act": "grab",
     "label": "Snatch the bag away from Lucía and put it on the top shelf",
     "impact": "Stopping the candy party is a smart idea, and your stomach will thank you. But grabbing it from Lucía feels mean to her, and she may cry or run to tell. She also doesn’t learn why you stopped.",
     "next": "Give her a choice instead: “Let’s each pick three more, then save the rest. Want to pick the jar?”",
     "close": "A good idea lands better with a gentle hand."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your little sister Lucía dump your parade candy on the rug. You’ve already eaten six pieces, and your stomach feels strange. Lucía opens another one. “Let’s eat all of it tonight!” She can’t stop bouncing.",
     "ask": "Lucía holds out a candy. What do you do?",
     "talk": "How do you know when you’ve had enough of a treat? How does your family save treats?",
     "choices": {
      "jar": {
       "label": "Say, “Let’s each pick three more, then save the rest for this week”",
       "impact": "You both still get a treat. Spreading candy over a week makes it last longer, and nobody feels sick tonight. Lucía might copy you, too.",
       "next": "Ask Mom or Dad for a jar with both your names on it. Pick a treat time, like after dinner.",
       "close": "Treats last longer when you spread them out."
      },
      "race": {
       "label": "Grab a handful and race Lucía to see who can eat more",
       "impact": "Racing your sister is fun. But your stomach already feels strange. More sugar could mean a stomachache and trouble sleeping for you both.",
       "next": "If your stomach hurts, stop and drink some water. Then save the rest in a jar.",
       "close": "Your stomach usually knows when it’s had enough."
      },
      "shelf": {
       "label": "Snatch the bag from Lucía and put it up high",
       "impact": "Stopping is a smart idea. But grabbing it feels mean to Lucía, and she may cry. She doesn’t understand why you stopped.",
       "next": "Give her a choice: “Let’s each pick three more. Then you can pick the jar for the rest.”",
       "close": "A good idea works better with a gentle hand."
      }
     }
    },
    "early": {
     "text": "You and your little sister Lucía have lots of candy. You ate six pieces. Your tummy feels funny. Lucía says, “Let’s eat it all!”",
     "ask": "Lucía gives you a candy. What do you do?",
     "talk": "How do you know when you have had enough?",
     "choices": {
      "jar": {
       "label": "Say, “Let’s pick three more. Then save the rest.”",
       "impact": "You both get a treat. The rest goes in a jar. Your tummies feel okay.",
       "next": "Ask Mom for a jar with your names on it.",
       "close": "Treats can wait for tomorrow."
      },
      "race": {
       "label": "Race Lucía to eat the most",
       "impact": "Racing is fun. But your tummy already feels funny. Now it starts to hurt.",
       "next": "Stop and drink water. Tell Mom or Dad.",
       "close": "Listen when your tummy says enough."
      },
      "shelf": {
       "label": "Grab the bag from Lucía and hide it",
       "impact": "Stopping is a good idea. But grabbing makes Lucía sad. She does not know why.",
       "next": "Say, “Let’s save the rest. You pick the jar.”",
       "close": "Be gentle when you stop a game."
      }
     }
    }
   }
  },
  {
   "id": "health-stretch",
   "title": "Two hours in the chair",
   "place": "Public library · Sunday afternoon",
   "text": "You’ve been bent over your science notes at the library for two hours. Your neck is stiff, your eyes feel blurry, and you’ve read the same diagram five times. Your friend Haruto taps the table. “Walk around the block with me? Ten minutes.” The test is tomorrow.",
   "ask": "Haruto is already standing up. What do you do?",
   "alt": "In a library, a friend with spiky hair smiles and waves you over while you sit rubbing the back of your neck.",
   "talk": "How can you tell when your brain needs a break? What kind of break helps you most?",
   "scene": {
    "bg": "library",
    "me": [
     "overwhelmed",
     "neck"
    ],
    "them": [
     [
      "k2",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "stay",
     "kind": "risky",
     "act": "ignore",
     "label": "Wave him off without looking up and keep staring at the diagram",
     "impact": "Wanting to use every minute before a test makes sense. But a tired brain stops soaking things in, so more time in the chair isn’t always more learning. You might end the day stiff and grumpy without knowing the diagram any better.",
     "next": "Stand up at the next page and stretch. Then try a timer: study for twenty-five minutes, move for five.",
     "close": "Breaks are part of studying, not time stolen from it."
    },
    {
     "id": "go",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Yes, ten minutes,” set a timer, and head out with him",
     "impact": "Moving gets your blood flowing and gives your eyes and mind a rest. Most people come back from a short walk thinking more clearly. With the timer set, the break stays a break, and you still finish your notes.",
     "next": "When you get back, try drawing the diagram from memory before you look. You might be surprised how much stuck.",
     "close": "A short walk can do more than another hour of staring."
    },
    {
     "id": "chair",
     "kind": "mixed",
     "act": "breathe",
     "label": "Stay put, roll your shoulders a few times, and dive back in",
     "impact": "A stretch helps your stiff neck, and that’s worth doing. But your eyes and brain are still stuck on the same page. Getting up and moving tends to refresh your mind in a way sitting still can’t.",
     "next": "Next time Haruto asks, go. Or take your own short walk to the water fountain and back.",
     "close": "Sometimes your brain needs a change of scene."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve been working on your science notes at the library for two hours. Your neck is stiff, and you’ve read the same page five times. Your friend Haruto taps the table. “Want to walk around the block? Just ten minutes.” The test is tomorrow.",
     "ask": "Haruto is standing up. What do you do?",
     "talk": "How can you tell when your brain needs a break? What kind of break helps you?",
     "choices": {
      "stay": {
       "label": "Wave him off and keep staring at the page",
       "impact": "You want to use every minute before the test. But a tired brain stops taking things in. You might end up stiff and grumpy without learning more.",
       "next": "Stand up and stretch. Then try a timer: study for twenty minutes, move for five.",
       "close": "Breaks are part of studying."
      },
      "go": {
       "label": "Say, “Yes, ten minutes,” set a timer, and go",
       "impact": "Moving wakes up your body and rests your eyes. Most people think more clearly after a short walk. The timer keeps the break short.",
       "next": "When you get back, try drawing the diagram from memory. You may know more than you think.",
       "close": "A short walk can help more than more staring."
      },
      "chair": {
       "label": "Stay in your chair, roll your shoulders, and keep going",
       "impact": "Stretching helps your stiff neck. That’s good. But your eyes and brain are still stuck on the same page.",
       "next": "Next time Haruto asks, go. Or walk to the water fountain and back on your own.",
       "close": "Sometimes your brain needs a change of scene."
      }
     }
    },
    "early": {
     "title": "Sitting a long time",
     "place": "Library · puzzle time",
     "text": "You have been sitting a long time. You are doing a big puzzle. Your back feels stiff. Your friend Haruto says, “Let’s go stretch!”",
     "ask": "What do you do?",
     "talk": "What helps your body when you sit a long time?",
     "choices": {
      "stay": {
       "label": "Keep working on the puzzle",
       "impact": "You want to finish. But your body is stiff. Your eyes get tired too.",
       "next": "Stand up and stretch. Then go back.",
       "close": "Moving helps your brain."
      },
      "go": {
       "label": "Say, “Okay!” and go stretch with Haruto",
       "impact": "Your body feels loose. Your eyes rest. You come back ready to try again.",
       "next": "Find the next puzzle piece when you come back.",
       "close": "A little break helps a lot."
      },
      "chair": {
       "label": "Wiggle in your chair and keep going",
       "impact": "Wiggling helps a bit. But you are still in the same spot. Your eyes are still tired.",
       "next": "Stand up and walk around for a minute.",
       "close": "Your body likes to move."
      }
     }
    }
   }
  },
  {
   "id": "health-throat",
   "title": "Sandpaper throat",
   "place": "Your room · morning of the field trip",
   "text": "You wake up with a throat that feels like sandpaper and a head full of fog. Today is the aquarium field trip you’ve been counting down to for weeks. Mom knocks and pokes her head in. “Rise and shine! Big day!” If you say you feel sick, you’ll probably stay home.",
   "ask": "Mom is smiling at you. What do you do?",
   "alt": "In a bedroom, Mom waves good morning with a happy face while you sit hugging your own arms.",
   "talk": "Have you ever wanted to hide that you felt sick? What would help you tell someone?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "sad",
     "hug"
    ],
    "them": [
     [
      "mom",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Say, “Mom, my throat really hurts and my head feels foggy. Can you check?”",
     "impact": "Missing the trip would be a real letdown, so saying this takes courage. Now Mom can figure out whether you need rest or a doctor, and staying home keeps your classmates from catching it. Rest early usually helps a body heal faster.",
     "next": "Ask Mom if you could visit the aquarium as a family another day. Then rest for real: water, sleep and something quiet.",
     "close": "Telling the truth about how you feel is how you get better faster."
    },
    {
     "id": "little",
     "kind": "mixed",
     "act": "honest",
     "label": "Mention your throat is “a little scratchy,” then say you’re fine to go",
     "impact": "You did mention it, which gives Mom a clue. But by making it sound small, you make it easy for her not to check. You might feel worse by lunch, far from home, and your classmates could catch it on the bus.",
     "next": "Give the whole picture: “It really hurts to swallow, and my head feels foggy.” Then let Mom decide with all the facts.",
     "close": "Grown-ups can only help with what they know."
    },
    {
     "id": "great",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “I feel great!” and gulp warm water so nobody notices",
     "impact": "You’ve waited weeks for this, so wanting to hide it is easy to understand. But a sick body on a long day out usually feels worse, not better. You could end up in the nurse’s office instead of the shark tunnel, and others might catch it.",
     "next": "It’s not too late. Before you leave, tell Mom, “Actually, my throat really hurts. Can you check me?”",
     "close": "Resting now can mean more good days later."
    }
   ],
   "levels": {
    "upper": {
     "text": "You wake up with a sore, scratchy throat, and your head feels foggy. Today is the aquarium field trip you’ve waited weeks for. Mom pokes her head in. “Rise and shine! Big day!” If you say you feel sick, you’ll probably stay home.",
     "ask": "Mom is smiling at you. What do you do?",
     "talk": "Have you ever wanted to hide that you felt sick? What would help you tell someone?",
     "choices": {
      "tell": {
       "label": "Say, “Mom, my throat really hurts, and my head feels foggy.”",
       "impact": "Missing the trip would be sad, so saying this is brave. Mom can check if you need rest or a doctor. Staying home also keeps your friends from getting sick.",
       "next": "Ask if your family could visit the aquarium another day. Then rest with water and sleep.",
       "close": "Telling how you feel helps you get better."
      },
      "little": {
       "label": "Say your throat is “a little scratchy,” but you’re fine to go",
       "impact": "You gave Mom a clue, and that’s something. But it sounds small, so she may not check. You could feel worse later, far from home.",
       "next": "Tell the whole thing: “It really hurts to swallow, and my head feels foggy.”",
       "close": "Grown-ups can only help with what they know."
      },
      "great": {
       "label": "Say, “I feel great!” and drink warm water so nobody notices",
       "impact": "You’ve waited so long, so wanting to hide it makes sense. But sick days out usually feel worse. You might spend the trip at the nurse, and others could get sick.",
       "next": "Before you leave, tell Mom, “Actually, my throat really hurts. Can you check me?”",
       "close": "Resting now can mean more good days later."
      }
     }
    },
    "early": {
     "place": "Your room · zoo trip day",
     "text": "You wake up. Your throat hurts. Your head feels hot. But today is the class zoo trip! Mom says, “Time to get up!”",
     "ask": "What do you tell Mom?",
     "talk": "Who do you tell when you feel sick?",
     "choices": {
      "tell": {
       "label": "Say, “Mom, my throat hurts. My head is hot.”",
       "impact": "You feel sad about the zoo. But Mom can help you now. Rest helps you get well.",
       "next": "Ask Mom, “Can we go to the zoo another day?”",
       "close": "Tell a grown-up when you feel sick."
      },
      "little": {
       "label": "Say, “My throat is a tiny bit sore.”",
       "impact": "You told a little. That is good. But Mom thinks it is not a big deal.",
       "next": "Tell all of it. Say, “It really hurts.”",
       "close": "Tell the whole thing."
      },
      "great": {
       "label": "Say, “I feel great!” and get up",
       "impact": "You really want to go. But you feel worse on the trip. Your friends might get sick too.",
       "next": "Tell Mom now. Say, “I don’t feel good.”",
       "close": "Rest now, play later."
      }
     }
    }
   }
  },
  {
   "id": "health-toothbrush",
   "title": "No toothbrush at Grandma’s",
   "place": "Grandma’s house · first night of the visit",
   "text": "It’s your first night staying at Grandma’s, and you’re in pajamas when you realize your toothbrush is still at home. Grandma calls from the hallway, “Lights out in five minutes!” You’re sleepy, and asking feels like a hassle. Nobody would know if you skipped it.",
   "ask": "Grandma is coming down the hall. What do you do?",
   "alt": "In a cozy living room, Grandma smiles and waves good night while you rub the back of your neck.",
   "talk": "What helps you remember to take care of your teeth and body when you’re away from home?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "skip",
     "kind": "risky",
     "act": "hide",
     "label": "Dive under the blanket and pretend to be asleep before Grandma gets there",
     "impact": "It’s late, and one skipped night seems tiny. But overnight is when the sugar from the day sits on your teeth the longest. And skipping tonight doesn’t solve tomorrow, when you still won’t have a toothbrush.",
     "next": "Hop up and ask now: “Grandma, I forgot my toothbrush. Do you have a spare?” Many grandparents keep one.",
     "close": "Small habits work best when they don’t take nights off."
    },
    {
     "id": "finger",
     "kind": "mixed",
     "act": "think",
     "label": "Rub some of Grandma’s toothpaste on your teeth with a finger and call it done",
     "impact": "A little toothpaste is better than nothing, and it was a clever fix. But a finger can’t reach between your teeth the way bristles can. And it doesn’t solve tomorrow night, or the night after that.",
     "next": "In the morning, tell Grandma, “I forgot my toothbrush. Could we get one today?”",
     "close": "A quick fix is fine for one night. A real fix lasts the whole visit."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Grandma, I forgot my toothbrush. Do you have an extra one?”",
     "impact": "It’s a small, easy question, and Grandma will probably be glad you asked. She may have a spare, or she can pick one up tomorrow. You go to sleep with clean teeth, and the rest of the visit is sorted.",
     "next": "Start a short packing list for next time, with your toothbrush right at the top.",
     "close": "Asking for what you need is part of taking care of yourself."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s your first night at Grandma’s house. You’re in your pajamas when you remember your toothbrush is at home. Grandma calls, “Lights out in five minutes!” You’re sleepy, and asking feels like a bother. Nobody would know if you skipped it.",
     "ask": "Grandma is coming down the hall. What do you do?",
     "talk": "What helps you remember to brush your teeth when you’re away from home?",
     "choices": {
      "skip": {
       "label": "Dive under the blanket and pretend to be asleep",
       "impact": "One night seems small when you’re tired. But sugar sits on your teeth all night. And tomorrow you still won’t have a toothbrush.",
       "next": "Get up and ask: “Grandma, I forgot my toothbrush. Do you have a spare?”",
       "close": "Small habits work best every night."
      },
      "finger": {
       "label": "Rub some toothpaste on your teeth with your finger",
       "impact": "That’s better than nothing, and it was a clever idea. But a finger can’t clean between your teeth. And you still need a toothbrush tomorrow.",
       "next": "In the morning, tell Grandma, “I forgot my toothbrush. Can we get one?”",
       "close": "A quick fix works for one night only."
      },
      "ask": {
       "label": "Ask, “Grandma, I forgot my toothbrush. Do you have an extra?”",
       "impact": "It’s an easy question, and Grandma will be glad you asked. She may have a spare, or she can get one tomorrow. You go to bed with clean teeth.",
       "next": "Make a packing list for next time. Put your toothbrush at the top.",
       "close": "Asking for what you need is taking care of yourself."
      }
     }
    },
    "early": {
     "text": "You are sleeping at Grandma’s house. You forgot your toothbrush! Grandma says, “Bedtime soon.” You feel sleepy.",
     "ask": "What do you do?",
     "talk": "When do you brush your teeth each day?",
     "choices": {
      "skip": {
       "label": "Hop into bed and pretend to sleep",
       "impact": "You are tired. But your teeth stay dirty all night. You still need a toothbrush tomorrow.",
       "next": "Get up and say, “Grandma, I forgot my toothbrush.”",
       "close": "Teeth need brushing every night."
      },
      "finger": {
       "label": "Rub toothpaste on your teeth with a finger",
       "impact": "That was a smart idea. But a finger can’t clean well. You still need a toothbrush.",
       "next": "In the morning, tell Grandma you need one.",
       "close": "A finger helps a little bit."
      },
      "ask": {
       "label": "Ask, “Grandma, do you have a toothbrush?”",
       "impact": "Grandma is glad you asked. She finds a new one. Now your teeth get clean.",
       "next": "Next time, pack your toothbrush first.",
       "close": "It is good to ask for what you need."
      }
     }
    }
   }
  },
  {
   "id": "health-sunscreen",
   "title": "Pink shoulders at the pool",
   "place": "Town pool · Saturday afternoon",
   "text": "You and your friend Malia have been splashing in the town pool for two hours. You put sunscreen on when you got here, but now your shoulders look pink and feel warm and tight. Malia is already climbing out. “Last one to the diving board is a soggy noodle!”",
   "ask": "Your sunscreen is in your bag. What do you do?",
   "alt": "At a pool, a friend with curly hair laughs and waves you over while you reach toward your bag.",
   "talk": "What helps you remember to take care of your skin in the sun? Who reminds you?",
   "scene": {
    "bg": "plain",
    "me": [
     "worried",
     "reach"
    ],
    "them": [
     [
      "k9",
      "laugh",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "race",
     "kind": "risky",
     "act": "joke",
     "label": "Shout, “You’re the noodle!” and race her to the board",
     "impact": "The diving board is calling, and stopping for sunscreen feels boring. But sunscreen wears off in the water, and pink, warm skin is a sign it’s already gone. A sunburn can sting for days and keep you out of the pool next weekend.",
     "next": "At the next break, put more sunscreen on and sit in the shade for a while. Next time, put more on whenever the lifeguard calls a break.",
     "close": "Sunscreen only works while it’s still on."
    },
    {
     "id": "reapply",
     "kind": "strong",
     "act": "share",
     "label": "Put more sunscreen on, then toss the bottle to Malia: “Your turn, noodle.”",
     "impact": "It takes two minutes, and the diving board isn’t going anywhere. Sunscreen washes off in the water, so putting more on keeps the rest of your afternoon comfortable. Malia might be glad for the reminder too.",
     "next": "Pick an easy reminder, like every time the lifeguard calls a break, and put more on then.",
     "close": "Two minutes of sunscreen can save days of sting."
    },
    {
     "id": "shirt",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Pull on your T-shirt and jump back in with Malia",
     "impact": "A shirt does cover your shoulders, so that was a smart thought. But a wet shirt lets more sun through than you might think, and your face, neck and arms are still bare. You could still head home with a sunburn.",
     "next": "Do both: keep the shirt on, and put sunscreen on every spot it doesn’t cover. It only takes a minute.",
     "close": "Covering up works best with sunscreen too."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your friend Malia have been in the town pool for two hours. You put sunscreen on when you got here. Now your shoulders look pink and feel warm. Malia climbs out. “Last one to the diving board is a soggy noodle!”",
     "ask": "Your sunscreen is in your bag. What do you do?",
     "talk": "What helps you remember to protect your skin in the sun? Who reminds you?",
     "choices": {
      "race": {
       "label": "Shout, “You’re the noodle!” and race her to the board",
       "impact": "The diving board is more fun than sunscreen. But sunscreen wears off in the water. Pink, warm skin means it’s already gone, and a sunburn can sting for days.",
       "next": "At the next break, put more sunscreen on and rest in the shade.",
       "close": "Sunscreen only works while it’s still on."
      },
      "reapply": {
       "label": "Put more sunscreen on, then toss it to Malia: “Your turn!”",
       "impact": "It only takes two minutes. Sunscreen washes off in the water, so more keeps your skin safe. Malia might be glad you reminded her.",
       "next": "Put more on every time the lifeguard calls a break.",
       "close": "Two minutes can save days of sting."
      },
      "shirt": {
       "label": "Pull on your T-shirt and jump back in",
       "impact": "A shirt covers your shoulders, so that was a smart idea. But a wet shirt lets sun through. Your face and arms are still bare.",
       "next": "Do both: keep the shirt on, and put sunscreen on the rest.",
       "close": "A shirt works best with sunscreen too."
      }
     }
    },
    "early": {
     "text": "You are at the pool with your friend Malia. You have played a long time. Your shoulders feel hot and look pink. Malia says, “Race you!”",
     "ask": "What do you do?",
     "talk": "Who helps you put on sunscreen?",
     "choices": {
      "race": {
       "label": "Race Malia to the slide",
       "impact": "Racing is fun. But your skin needs more sunscreen. A sunburn can hurt for days.",
       "next": "Stop and put on more sunscreen. Sit in the shade.",
       "close": "Sunscreen washes off in water."
      },
      "reapply": {
       "label": "Put on more sunscreen and give some to Malia",
       "impact": "It only takes a minute. Your skin is safe now. Malia is glad you shared.",
       "next": "Put more on each time you get out to rest.",
       "close": "More sunscreen keeps you safe."
      },
      "shirt": {
       "label": "Put on your shirt and jump back in",
       "impact": "The shirt helps your shoulders. But your face and arms still get sun.",
       "next": "Put sunscreen on your face and arms too.",
       "close": "A shirt and sunscreen work best."
      }
     }
    }
   }
  }
 ]
});
