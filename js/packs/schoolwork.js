/* ChoiceLabs — Schoolwork and study habits (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js schoolwork */
CRData.pack({
 "topic": "schoolwork",
 "scenarios": [
  {
   "id": "schoolwork-couch",
   "title": "Same paragraph, four times",
   "place": "Living room · after dinner",
   "text": "You’re on the couch with your reading questions, due tomorrow. Next to you, your little brother Nico is watching his favorite cartoon, and the theme song is stuck in your head. You’ve read the same paragraph four times. Your eyes keep sliding to the screen.",
   "ask": "You start the paragraph a fifth time. What do you do?",
   "alt": "In a living room, your little brother laughs at his show while you hold a book, annoyed at reading the same part again.",
   "talk": "Where do you do your best homework? What gets in the way of your focus at home, and what could you change?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hold",
     "book"
    ],
    "them": [
     [
      "k4",
      "laugh",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "move",
     "kind": "strong",
     "act": "walk",
     "label": "Take your work to the kitchen table, where it’s quiet",
     "impact": "You can’t make a cartoon less interesting, but you can change where you sit. Moving takes one minute and gives your brain one thing to pay attention to instead of two. Nico keeps his show, so nobody has to argue about it.",
     "next": "Make it a habit. Pick one homework spot with no screen in sight, and go there first each day before you get comfortable on the couch.",
     "close": "Sometimes the easiest fix is a different chair."
    },
    {
     "id": "both",
     "kind": "risky",
     "act": "read",
     "label": "Stay on the couch and keep reading with one eye on the show",
     "impact": "The couch is comfortable, and it feels like you’re managing both. But your attention keeps switching back and forth, so the reading takes much longer and sticks less. Four tries at one paragraph is a sign it isn’t working.",
     "next": "Try an experiment tonight. Do the next two questions at the kitchen table and notice how long they take compared with the first two.",
     "close": "Doing two things at once usually means doing both slowly."
    },
    {
     "id": "off",
     "kind": "mixed",
     "act": "yell",
     "label": "Say, “Nico, turn that off! I’m doing homework!”",
     "impact": "Wanting quiet is fair, and homework does matter. But Nico was there first, and an order usually starts an argument instead of ending the noise. You could end up spending your homework time on a fight.",
     "next": "Try asking instead of ordering, or just move: “Could you turn it down a little? I’ll go work in the kitchen.”",
     "close": "You can protect your focus without taking over the room."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are on the couch with your reading homework. Your little brother Nico is watching his favorite cartoon next to you. The song is stuck in your head. You have read the same part four times. Your eyes keep going to the screen.",
     "ask": "You start reading it again. What do you do?",
     "talk": "Where do you do your best homework? What makes it hard to focus at home?",
     "choices": {
      "move": {
       "label": "Take your homework to the kitchen table, where it’s quiet",
       "impact": "You can’t make a cartoon boring, but you can change where you sit. Now your brain has one thing to think about. Nico keeps his show, so nobody argues.",
       "next": "Make it a habit. Pick one homework spot with no screen nearby, and go there first each day.",
       "close": "Sometimes the fix is a different chair."
      },
      "both": {
       "label": "Stay on the couch and read with one eye on the show",
       "impact": "The couch is comfy, and it feels like you can do both. But your mind keeps jumping back and forth. The reading takes longer and doesn’t stick.",
       "next": "Try a test. Do the next two questions at the kitchen table and see how fast they go.",
       "close": "Two things at once means both go slowly."
      },
      "off": {
       "label": "Say, “Nico, turn that off! I’m doing homework!”",
       "impact": "Wanting quiet is fair. But Nico was there first, and bossing him may start a fight. Then your homework time gets used up arguing.",
       "next": "Ask kindly, or just move. “Can you turn it down a little? I’ll go work in the kitchen.”",
       "close": "You can find quiet without taking over the room."
      }
     }
    },
    "early": {
     "title": "The same page again",
     "text": "You are on the couch with your reading book. Your little brother Nico is watching a cartoon. You keep looking at the show. You read the same page again and again.",
     "ask": "You start the page again. What do you do?",
     "talk": "Where is a good place to do your homework?",
     "choices": {
      "move": {
       "label": "Take your book to the quiet kitchen table",
       "impact": "The kitchen is quiet. Now you can think about your book. Nico can still watch his show.",
       "next": "Go to your quiet spot first every day.",
       "close": "A quiet spot helps you think."
      },
      "both": {
       "label": "Stay and read with the show on",
       "impact": "The couch is cozy. But your eyes keep going to the show. Reading takes a long time.",
       "next": "Try one page at the kitchen table. See how it goes.",
       "close": "It is hard to do two things at once."
      },
      "off": {
       "label": "Yell, “Nico, turn it off!”",
       "impact": "You need quiet. That is fair. But Nico was there first, and he may get mad.",
       "next": "Say, “Can you turn it down, please?” Or move to a quiet spot.",
       "close": "You can find quiet in a kind way."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-dadsway",
   "title": "Not how Ms. Tran does it",
   "place": "Kitchen table · homework time",
   "text": "You’re stuck on dividing fractions, so Dad pulls up a chair. He starts solving one in a way you’ve never seen. “That’s how I learned it,” he says. It’s nothing like what Ms. Tran showed in class, and now you’re twice as confused. Your jaw goes tight.",
   "ask": "Dad slides the pencil back to you. What do you do?",
   "alt": "At a kitchen table, Dad kindly holds out a pencil while you hold your head, confused by the homework in front of you.",
   "talk": "Who helps you when homework is confusing? What can you say when their way is different from your teacher’s?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "headHold"
    ],
    "them": [
     [
      "dad",
      "caring",
      "offer",
      "pencil"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “That’s wrong! You’re not helping,” and shut the notebook",
     "impact": "Two methods at once really is confusing, and frustration comes out fast when you’re tired. But Dad’s way probably isn’t wrong, just different. Shutting the notebook ends the help, and the problem is still sitting there.",
     "next": "Take a breath and try again: “Sorry, I got frustrated. Can we look at my class notes together? I need to do it the way we learned.”",
     "close": "Different isn’t the same as wrong."
    },
    {
     "id": "nod",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Nod, copy down what Dad does and say, “Got it,” so homework can be over",
     "impact": "It keeps the peace, and the page gets filled in. But the steps on the paper are Dad’s, not yours, so tomorrow’s problems could feel just as hard. Saying “got it” also tells Dad you don’t need more help when you do.",
     "next": "Tell him where you really are: “I wrote it down, but I don’t get it yet. Can you watch me try the next one myself?”",
     "close": "A finished page isn’t the same as understanding it."
    },
    {
     "id": "notes",
     "kind": "strong",
     "act": "share",
     "label": "Say, “Can I show you my notes? I need to do it Ms. Tran’s way.”",
     "impact": "Now Dad can see the method your class is using, and he can help with the exact step where you get lost. You’re telling him what you need instead of making him guess. Most helpers are glad to be pointed in the right direction.",
     "next": "Open your notes to the example from class and point to the step where it stops making sense. If you’re both stuck, circle it and ask Ms. Tran tomorrow.",
     "close": "Good help starts with saying what you need."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are stuck on your math, so Dad sits down to help. He solves the problem in a way you have never seen. “That’s how I learned it,” he says. It is not how Ms. Tran does it. Now you are even more confused, and your jaw feels tight.",
     "ask": "Dad slides the pencil back to you. What do you do?",
     "talk": "Who helps you with confusing homework? What if their way is different from your teacher’s?",
     "choices": {
      "snap": {
       "label": "Say, “That’s wrong! You’re not helping,” and close your notebook",
       "impact": "Two ways at once is confusing, and you are tired. But Dad’s way is probably not wrong, just different. Closing the notebook stops the help.",
       "next": "Take a breath and try again. “Sorry, I got frustrated. Can we look at my notes from class?”",
       "close": "Different is not the same as wrong."
      },
      "nod": {
       "label": "Nod, copy what Dad writes and say, “Got it,” to be done",
       "impact": "The page gets done, and nobody argues. But the steps are Dad’s, not yours. Tomorrow’s problems could feel just as hard.",
       "next": "Tell Dad where you really are. “I wrote it down, but I don’t get it yet. Can you watch me try one?”",
       "close": "A finished page is not the same as getting it."
      },
      "notes": {
       "label": "Say, “Can I show you my notes? We do it a different way.”",
       "impact": "Now Dad can see the way your class does it. He can help with the step where you get lost. You told him what you need, so he doesn’t have to guess.",
       "next": "Open your notes and point to the confusing step. If you are both stuck, ask Ms. Tran tomorrow.",
       "close": "Good help starts with saying what you need."
      }
     }
    },
    "early": {
     "text": "You are stuck on your math. Dad sits down to help. He does it a new way. It is not how Ms. Tran does it. Now you feel mixed up.",
     "ask": "Dad gives you the pencil. What do you do?",
     "talk": "Who helps you with your homework? How do they help?",
     "choices": {
      "snap": {
       "label": "Yell, “That’s wrong!” and close your book",
       "impact": "Two ways at once is hard. But Dad’s way is not wrong. Now he cannot help you.",
       "next": "Say, “Sorry, Dad. Can I show you my way?”",
       "close": "A new way is not a wrong way."
      },
      "nod": {
       "label": "Nod and write what Dad writes",
       "impact": "Your page gets done. But you still feel mixed up. Dad thinks you get it.",
       "next": "Say, “I don’t get it yet. Can I try one?”",
       "close": "It’s okay to say, “I don’t get it.”"
      },
      "notes": {
       "label": "Say, “Can I show you how my class does it?”",
       "impact": "Now Dad sees your class’s way. He can help with the tricky part. You feel less mixed up.",
       "next": "Show Dad the page from class. Point to the tricky part.",
       "close": "Tell helpers what you need."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-lunchhelp",
   "title": "Nodding since Monday",
   "place": "Science room · just before lunch",
   "text": "Mr. Haddad wraps up the lesson on density, and you realize you’ve been nodding along since Monday without getting it. “I’m here at lunch if anyone wants help,” he says. Samira is staying. Your other friends are already heading outside, and your stomach sinks.",
   "ask": "The bell rings for lunch. What do you do?",
   "alt": "In a science room, your teacher talks kindly with one hand out while a classmate holds her book and smiles, and you hug your arms.",
   "talk": "How long do you usually wait before asking for help? What makes asking easier or harder for you?",
   "adult": "teacher",
   "scene": {
    "bg": "lab",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "teacher",
      "caring",
      "half"
     ],
     [
      "k6",
      "smile",
      "hold",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "secondhand",
     "kind": "mixed",
     "act": "ask",
     "to": 1,
     "label": "Go outside, and ask Samira to fill you in after lunch",
     "impact": "Asking someone is better than asking no one, and a friend’s words can sometimes click. But Samira will be sorting out her own questions, not yours. A secondhand answer to a week of confusion may leave holes.",
     "next": "Take what Samira tells you and check it with Mr. Haddad. Even five minutes before class counts: “Can you see if I’ve got this right?”",
     "close": "A friend is a good start. Your teacher can do the rest."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "tell",
     "label": "Stay and tell Mr. Haddad, “I got lost around Monday. Can we start there?”",
     "impact": "A week is a normal amount to fall behind, and most teachers would much rather hear it now than find out later. Naming where you got lost gives Mr. Haddad a place to start. One lunch inside could save you hours of being stuck.",
     "next": "Bring your notes and point to the last thing that made sense. Before you leave, try one problem on your own so you know it stuck.",
     "close": "Saying “I’m lost” is how getting found starts."
    },
    {
     "id": "reread",
     "kind": "risky",
     "act": "silent",
     "label": "Head outside and plan to reread your notes at home tonight",
     "impact": "Lunch with friends is the best part of the day, and working it out alone feels less awkward. But notes you didn’t understand in class usually don’t explain themselves at home. Each new lesson builds on this one, so the gap could keep growing.",
     "next": "It’s not too late. Find Mr. Haddad before or after class and say, “I’ve been lost since Monday. When could I come in for help?”",
     "close": "Confusion is easier to clear up while it’s still small."
    }
   ],
   "levels": {
    "upper": {
     "place": "Classroom · just before recess",
     "text": "Mr. Haddad finishes the science lesson. You have been lost since Monday, but you kept nodding. “I’ll be here at recess if anyone wants help,” he says. Samira is staying. Your other friends are heading outside. Your stomach sinks.",
     "ask": "The bell rings for recess. What do you do?",
     "talk": "How long do you wait before you ask for help? What makes asking hard?",
     "choices": {
      "secondhand": {
       "label": "Go outside, and ask Samira to tell you about it after recess",
       "impact": "Asking a friend is better than asking no one. But Samira will be working on her own questions, not yours. Her answer may leave some holes.",
       "next": "Check what Samira tells you with Mr. Haddad. “Can you see if I’ve got this right?”",
       "close": "A friend is a good start. Your teacher can do the rest."
      },
      "stay": {
       "label": "Stay and say, “I got lost on Monday. Can we start there?”",
       "impact": "Most teachers would much rather hear it now than later. Telling him where you got lost gives him a place to start. One recess inside could save you days of being stuck.",
       "next": "Bring your notes and point to the last part that made sense. Then try one problem on your own.",
       "close": "Saying “I’m lost” is how you get found."
      },
      "reread": {
       "label": "Go outside and plan to read your notes at home",
       "impact": "Recess with friends is fun, and working alone feels less awkward. But notes you didn’t understand in class are hard to understand at home. The next lesson builds on this one.",
       "next": "It’s not too late. Tell Mr. Haddad, “I’ve been lost since Monday. When can I come for help?”",
       "close": "Mix-ups are easier to fix while they are small."
      }
     }
    },
    "early": {
     "title": "Nodding along",
     "place": "Classroom · before recess",
     "text": "Mr. Haddad is teaching how to tell time. You nod, but you do not get it. “I can help at recess,” he says. Samira stays. Your other friends run out to play.",
     "ask": "It is recess time. What do you do?",
     "talk": "Is it hard for you to ask for help? Why?",
     "choices": {
      "secondhand": {
       "label": "Go play and ask Samira to tell you later",
       "impact": "Asking a friend is a good start. But Samira asks about her own mix-ups. She may not know yours.",
       "next": "Then ask Mr. Haddad, “Did I get it right?”",
       "close": "Friends can help. Teachers can too."
      },
      "stay": {
       "label": "Stay and say, “I don’t get it. Can you help?”",
       "impact": "Now Mr. Haddad knows you need help. He can show you again. It starts to make sense.",
       "next": "Show him the part that mixes you up.",
       "close": "Asking for help is smart."
      },
      "reread": {
       "label": "Go out to play and try again later",
       "impact": "Recess is fun. But you still do not get it. Tomorrow it may be even harder.",
       "next": "Tomorrow tell Mr. Haddad, “I need help with this.”",
       "close": "Small mix-ups are easy to fix. Ask soon."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-whisper",
   "title": "Funny at the wrong time",
   "place": "Classroom · while the project is explained",
   "text": "Mrs. Bell is explaining Friday’s map project, and Leilani keeps leaning over to whisper jokes about the squeaky projector cart. They’re funny. You’ve already missed which countries your table has, and Mrs. Bell glances your way. A laugh is climbing up your throat.",
   "ask": "Leilani leans in with another one. What do you do?",
   "alt": "In a classroom, a classmate with a cheeky grin whispers behind her hand while you stand tense, and laughter hangs in the air.",
   "talk": "What pulls your attention away most in class? What helps you get it back without hurting a friendship?",
   "scene": {
    "bg": "classroom",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k10",
      "cheeky",
      "mouthCover"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "lunch",
     "kind": "strong",
     "act": "calm",
     "label": "Whisper, “Save it for lunch. I want to hear it,” and turn back to the board",
     "impact": "Leilani hears that you like her jokes and that now isn’t the time. That’s a limit without a put-down. You catch the rest of the directions, and the friendship is fine because you gave her a when, not just a no.",
     "next": "At lunch, really do ask for the joke. Then find out which countries your table has, from a tablemate or from Mrs. Bell.",
     "close": "“Not now” lands softer when it comes with “later.”"
    },
    {
     "id": "shoulder",
     "kind": "mixed",
     "act": "ignore",
     "label": "Turn your shoulder to her and stare at the board without a word",
     "impact": "You got your focus back, and that matters. But Leilani can’t tell if you’re mad at her or just busy, and a cold shoulder can sting more than a few words would. She may even try harder to get a laugh.",
     "next": "Add one quick line so she knows where she stands: “I want to hear it, just not during directions.”",
     "close": "A few kind words explain what a turned back can’t."
    },
    {
     "id": "join",
     "kind": "risky",
     "act": "joke",
     "label": "Whisper a joke back and figure out the directions afterward",
     "impact": "A funny friend is one of the best parts of school, and laughing along feels harmless. But directions you miss now have to come from somewhere later. You could end up guessing, redoing work, or being moved away from Leilani.",
     "next": "Reset now. Face the front and whisper, “Tell me at lunch.” Later, ask Mrs. Bell, “Could you repeat the part about the countries?”",
     "close": "You can only really listen to one voice at a time."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Bell is explaining the map project. Leilani keeps whispering jokes about the squeaky cart. They are really funny. You already missed which countries your table has, and Mrs. Bell looks your way. A laugh is trying to get out.",
     "ask": "Leilani leans in with another joke. What do you do?",
     "talk": "What pulls your attention away in class? What helps you get it back?",
     "choices": {
      "lunch": {
       "label": "Whisper, “Save it for lunch. I want to hear it,” and face the board",
       "impact": "Leilani knows you like her jokes. She also knows now is not the time. You hear the rest of the directions, and you are still friends.",
       "next": "At lunch, ask for the joke. Then ask someone at your table which countries you have.",
       "close": "“Not now” is kinder with “later.”"
      },
      "shoulder": {
       "label": "Turn away from her and stare at the board without a word",
       "impact": "You are paying attention again, and that is good. But Leilani can’t tell if you are mad at her. A cold shoulder can sting.",
       "next": "Add a few words so she knows. “I want to hear it, just not right now.”",
       "close": "A few kind words say more than a turned back."
      },
      "join": {
       "label": "Whisper a joke back and figure out the directions later",
       "impact": "A funny friend is one of the best parts of school. But you are missing the directions. You may have to guess or do your work over.",
       "next": "Look at the board and whisper, “Tell me at lunch.” Later, ask Mrs. Bell to repeat the part you missed.",
       "close": "You can only listen to one voice at a time."
      }
     }
    },
    "early": {
     "place": "Classroom · carpet time",
     "text": "Mrs. Bell is telling the class what to do. Leilani keeps whispering funny jokes to you. You want to laugh. You missed what Mrs. Bell said.",
     "ask": "Leilani whispers again. What do you do?",
     "talk": "What makes it hard to listen in class?",
     "choices": {
      "lunch": {
       "label": "Whisper, “Tell me at recess,” and look at Mrs. Bell",
       "impact": "Leilani knows you like her jokes. Now you can hear Mrs. Bell. You are still friends.",
       "next": "At recess, ask Leilani for the joke.",
       "close": "Jokes can wait for recess."
      },
      "shoulder": {
       "label": "Turn away and do not say a word",
       "impact": "Now you can listen. That is good. But Leilani may think you are mad.",
       "next": "Tell her, “I like your jokes. Tell me at recess.”",
       "close": "Kind words help a friend know."
      },
      "join": {
       "label": "Whisper a joke back to Leilani",
       "impact": "Jokes are fun. But you cannot hear Mrs. Bell. Now you do not know what to do.",
       "next": "Look at Mrs. Bell. Ask, “Can you say it again, please?”",
       "close": "Ears can hear one voice at a time."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-flashcards",
   "title": "It all looked familiar",
   "place": "Your room · night before the test",
   "text": "The history test is tomorrow. You’ve read your highlighted notes twice, and it all looks familiar. Then your sister Amara picks up your flash cards. “I’ll quiz you.” You miss the first three in a row. Your ears burn, because you were sure you knew this.",
   "ask": "Amara holds up the next card. What do you do?",
   "alt": "In a bedroom at night, your sister holds up a card with a friendly smile while you grab at your hair, caught off guard.",
   "talk": "How do you usually study for a test? How can you tell “this looks familiar” from “I really know it”?",
   "scene": {
    "bg": "room",
    "me": [
     "embarrassed",
     "hairGrab"
    ],
    "them": [
     [
      "k1",
      "smile",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "takeback",
     "kind": "risky",
     "act": "grab",
     "label": "Say, “I know it, I just blanked,” take the cards back and reread your notes",
     "impact": "Missing three in a row is embarrassing, and rereading feels safer because the page always looks familiar. But recognizing an answer isn’t the same as pulling it out of your own head. The test will ask you to pull it out.",
     "next": "Use the sting as information. Cover your notes, say each answer out loud, then check. The ones you miss are tonight’s study list.",
     "close": "Familiar isn’t the same as known."
    },
    {
     "id": "keepgoing",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Keep going, and make a pile of the ones I miss.”",
     "impact": "Being quizzed feels worse than rereading, and it works better. Each miss shows you exactly what to study, so you’re not spending time on what you already know. Getting it wrong tonight, with Amara, costs you nothing.",
     "next": "Go through the miss pile until each card comes out right twice. Then stop and sleep, because a rested brain remembers more.",
     "close": "Better to find the gaps tonight than tomorrow."
    },
    {
     "id": "allnight",
     "kind": "mixed",
     "act": "worry",
     "label": "Thank her, then stay up past midnight going over every single page",
     "impact": "Deciding to work harder is a good instinct. But going over everything spends most of your time on what you already know, and a short night makes all of it harder to remember. Tired brains blank more easily.",
     "next": "Trade hours for aim. Have Amara quiz you for twenty minutes, study only the misses, and be in bed on time.",
     "close": "Sleep is part of studying, not time taken from it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your science test is tomorrow. You read your notes two times, and they look easy. Then your sister Amara picks up your flash cards. “I’ll quiz you.” You miss the first three. Your ears feel hot, because you thought you knew this.",
     "ask": "Amara holds up the next card. What do you do?",
     "talk": "How do you study for a test? How do you know when you really know something?",
     "choices": {
      "takeback": {
       "label": "Say, “I know it, I just forgot,” and take the cards back",
       "impact": "Missing three is embarrassing, and reading notes feels safer. But seeing an answer is not the same as remembering it yourself. The test will ask you to remember.",
       "next": "Cover your notes and say each answer out loud. Then check. The ones you miss are what to study.",
       "close": "“It looks familiar” is not “I know it.”"
      },
      "keepgoing": {
       "label": "Say, “Keep going, and make a pile of the ones I miss.”",
       "impact": "Being quizzed feels harder than reading, but it works better. Each miss shows you what to study. Getting it wrong tonight costs you nothing.",
       "next": "Go through the miss pile until you get each card right twice. Then go to sleep.",
       "close": "It’s better to find the hard ones tonight."
      },
      "allnight": {
       "label": "Thank her, then stay up very late reading every page again",
       "impact": "Wanting to work harder is a good idea. But most of that time goes to things you already know. And a tired brain forgets more easily.",
       "next": "Let Amara quiz you for twenty minutes. Study only the ones you miss, then go to bed on time.",
       "close": "Good sleep is part of studying."
      }
     }
    },
    "early": {
     "title": "The words looked easy",
     "text": "Your spelling test is tomorrow. You looked at your words, and they look easy. Then your sister Amara says, “I’ll quiz you.” You miss three words. Your face feels hot.",
     "ask": "Amara has one more word. What do you do?",
     "talk": "How do you get ready for a spelling test?",
     "choices": {
      "takeback": {
       "label": "Say, “I know them!” and take the cards back",
       "impact": "Missing words feels bad. Looking at them feels easy. But looking is not the same as knowing.",
       "next": "Hide a word. Spell it out loud. Then check.",
       "close": "Try it with the word hidden."
      },
      "keepgoing": {
       "label": "Say, “Keep going. I want to try again.”",
       "impact": "Now you know which words are tricky. You can practice just those. Missing them tonight is okay.",
       "next": "Practice the tricky words two more times. Then go to bed.",
       "close": "Misses show you what to practice."
      },
      "allnight": {
       "label": "Stay up late and look at every word",
       "impact": "You want to work hard. That is good. But a sleepy brain forgets more.",
       "next": "Practice only the tricky words. Then go to sleep.",
       "close": "Sleep helps you remember."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-blankpage",
   "title": "Every pencil is sharp",
   "place": "Kitchen table · Sunday afternoon",
   "text": "Your report on sea turtles is due Friday. You sat down to start it an hour ago. Since then you’ve sharpened every pencil, sorted your markers by color and made a snack. The page is still blank, and your stomach drops a little each time you look at it.",
   "ask": "You reach for another pencil. What do you do?",
   "alt": "In a kitchen, you sit alone at the table holding a pencil and looking down at an empty page.",
   "talk": "What do you do when you don’t want to start something? What helps you get going?",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "hold",
     "pencil"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "thursday",
     "kind": "risky",
     "act": "walk",
     "label": "Tell yourself you work better under pressure and save it all for Thursday night",
     "impact": "Putting it off brings relief right away, and Thursday feels far off. But the report won’t shrink by then, and the dread usually comes along for the whole week. One night leaves no room for a question, a missing book or a slow start.",
     "next": "Before you leave the table, write one sentence about sea turtles. Any sentence. Starting tonight makes Thursday a finish line instead of a start line.",
     "close": "Waiting doesn’t make a job smaller. It makes the time smaller."
    },
    {
     "id": "bigplan",
     "kind": "mixed",
     "act": "think",
     "label": "Make a detailed plan for every day this week, then call it done for today",
     "impact": "A plan really does help, and breaking a big job into days is a smart move. But making the plan can feel so much like working that the real start slips to tomorrow. Tomorrow’s first step is still the hardest one.",
     "next": "Do the first item on your plan right now, even for five minutes. A plan with one box already checked is much easier to follow.",
     "close": "A plan is a map. You still have to take the first step."
    },
    {
     "id": "timer",
     "kind": "strong",
     "act": "write",
     "label": "Set a timer for ten minutes and write one messy sentence about sea turtles",
     "impact": "Starting is usually the hardest part, and ten minutes is short enough to feel doable. A messy sentence gives you something to fix, which is much easier than a blank page. Once you’re moving, you may want to keep going.",
     "next": "When the timer rings, decide: stop for today or set it again. Either way, write tomorrow’s first small step at the top of the page.",
     "close": "You don’t have to feel ready to start. Starting helps you feel ready."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your report on sea turtles is due Friday. You sat down to start it an hour ago. Since then you sharpened every pencil, sorted your markers and made a snack. The page is still empty. Your stomach drops when you look at it.",
     "ask": "You reach for another pencil. What do you do?",
     "talk": "What do you do when you don’t want to start something? What helps you get going?",
     "choices": {
      "thursday": {
       "label": "Tell yourself you work best at the last minute and wait until Thursday",
       "impact": "Waiting feels good right now. But the report will still be big on Thursday. And that worried feeling may follow you all week.",
       "next": "Before you leave the table, write one sentence about sea turtles. Then Thursday is for finishing, not starting.",
       "close": "Waiting doesn’t make a job smaller."
      },
      "bigplan": {
       "label": "Make a plan for every day this week, then stop for today",
       "impact": "A plan helps, and splitting a big job into days is smart. But the plan can feel like work, so the real start slips to tomorrow.",
       "next": "Do the first thing on your plan right now, even for five minutes. Then check it off.",
       "close": "A plan is a map. You still have to take a step."
      },
      "timer": {
       "label": "Set a timer for ten minutes and write one messy sentence",
       "impact": "Starting is often the hardest part. Ten minutes feels doable. A messy sentence is easier to fix than an empty page.",
       "next": "When the timer rings, stop or set it again. Write tomorrow’s first small step at the top.",
       "close": "You don’t have to feel ready. Starting helps you get ready."
      }
     }
    },
    "early": {
     "title": "Not started yet",
     "text": "You need to draw and write about your pet for school. You sit at the table. You sharpen your pencil. You get a snack. Your page is still empty.",
     "ask": "You look at the page. What do you do?",
     "talk": "What helps you start a job you don’t want to do?",
     "choices": {
      "thursday": {
       "label": "Get up and do it another day",
       "impact": "Playing feels good now. But the page will still be empty later. You may keep thinking about it.",
       "next": "Draw one thing now. Just one. Then you have started.",
       "close": "A job does not go away by waiting."
      },
      "bigplan": {
       "label": "Think about what to draw, then stop",
       "impact": "Thinking first is smart. But the page is still empty. Starting is still waiting for you.",
       "next": "Draw the first thing you thought of. Do it now.",
       "close": "Thinking is good. Doing is next."
      },
      "timer": {
       "label": "Ask for a timer and draw for five minutes",
       "impact": "Five minutes is short. You draw your pet’s ears. Now the page is not empty.",
       "next": "When the timer rings, take a break or keep going.",
       "close": "Small starts are still starts."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-busride",
   "title": "Twenty problems, one bus ride",
   "place": "School bus · morning",
   "text": "On the bus, you open your folder and see the math worksheet you forgot all about. It’s due first period, and it has twenty problems. “Just do it now,” says Tomás, scooting over to give you room. The bus bumps, and your heart starts racing.",
   "ask": "Your stop is twelve minutes away. What do you do?",
   "alt": "On a school bus, a friend points helpfully at the paper you are holding, and you look worried.",
   "talk": "What helps you remember your homework? What could you say to a teacher when you forget something?",
   "adult": "teacher",
   "scene": {
    "bg": "bus",
    "me": [
     "worried",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k5",
      "caring",
      "point"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "tellfirst",
     "kind": "strong",
     "act": "tell",
     "label": "Do a few problems carefully, then tell Mr. Lindqvist, “I forgot this one. Could I finish it tonight?”",
     "impact": "A few careful answers show what you know, and telling him first means he hears it from you, not from a blank page. Many teachers will work something out when a student is upfront. Even if he can’t, you’ve been honest and done real work.",
     "next": "Tonight, finish the sheet. Then pick one place to write down homework every day, like a planner or the inside of your folder, and check it before bed.",
     "close": "Forgetting happens. What you do next is what people remember."
    },
    {
     "id": "halfdone",
     "kind": "mixed",
     "act": "write",
     "label": "Do the problems you can on the bus and turn in the rest blank without a word",
     "impact": "You used the ride well, and the answers you wrote are your own. But a half-empty page with no explanation can look like you skipped it on purpose. Mr. Lindqvist can’t help with what he doesn’t know about.",
     "next": "Add one short line at the top before you hand it in, or say it out loud: “I forgot this until this morning. Can I finish the rest tonight?”",
     "close": "A few words can explain what a blank space can’t."
    },
    {
     "id": "tuckaway",
     "kind": "risky",
     "act": "hide",
     "label": "Slide the sheet back into your folder and hope he forgets to collect it",
     "impact": "Twenty problems in twelve bumpy minutes feels impossible, so hoping it slips by makes sense. But teachers usually do collect work. If he does, you’ll have nothing to hand in and no plan, which feels much worse than speaking up.",
     "next": "It’s not too late. Before class starts, find Mr. Lindqvist and say, “I forgot my math sheet. Could I bring it in tomorrow?”",
     "close": "Hoping nobody notices is harder than just saying it."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus, you open your folder and see a math sheet you forgot about. It is due first thing this morning. It has twenty problems. “Do it now,” says Tomás, moving over to give you room. The bus bumps, and your heart beats fast.",
     "ask": "Your stop is twelve minutes away. What do you do?",
     "talk": "What helps you remember your homework? What can you say when you forget?",
     "choices": {
      "tellfirst": {
       "label": "Do a few problems, then tell Mr. Lindqvist, “I forgot. Can I finish tonight?”",
       "impact": "A few careful answers show what you know. Telling him first means he hears it from you. Teachers often help students who are honest about forgetting.",
       "next": "Finish the sheet tonight. Then pick one place to write your homework every day, and check it before bed.",
       "close": "Everyone forgets sometimes. What you do next matters."
      },
      "halfdone": {
       "label": "Do the problems you can and hand in the rest blank without saying anything",
       "impact": "You used the ride well, and the answers are yours. But a half-empty page with no note can look like you skipped it on purpose.",
       "next": "Add a note at the top, or tell him, “I forgot until this morning. Can I finish the rest tonight?”",
       "close": "A few words explain what a blank space can’t."
      },
      "tuckaway": {
       "label": "Put the sheet back in your folder and hope he doesn’t ask for it",
       "impact": "Twenty problems on a bumpy bus feels like too much. But teachers usually do collect homework. Then you would have nothing to hand in and no plan.",
       "next": "Find Mr. Lindqvist before class and say, “I forgot my math sheet. Can I bring it tomorrow?”",
       "close": "Hiding it is harder than saying it."
      }
     }
    },
    "early": {
     "title": "The page in your folder",
     "text": "You are on the bus. You open your folder. Your counting page is there. You forgot to do it. Tomás says, “Do it now.” The bus bumps and shakes.",
     "ask": "What do you do?",
     "talk": "What helps you remember your homework?",
     "choices": {
      "tellfirst": {
       "label": "Do a little, then tell Mr. Lindqvist you forgot",
       "impact": "You did some of it. Then you told the truth. Mr. Lindqvist can help you make a plan.",
       "next": "Finish it at home. Ask a grown-up to help you remember.",
       "close": "It’s okay to say, “I forgot.”"
      },
      "halfdone": {
       "label": "Do a little and do not say anything",
       "impact": "You did some of it. That is good. But Mr. Lindqvist does not know why the rest is empty.",
       "next": "Tell him, “I forgot. Can I finish at home?”",
       "close": "Tell your teacher what happened."
      },
      "tuckaway": {
       "label": "Hide the page in your folder",
       "impact": "You feel worried, so you hide it. But Mr. Lindqvist may still ask for it. Then you feel worse.",
       "next": "Tell Mr. Lindqvist, “I forgot my page.”",
       "close": "Hiding it makes the worry bigger."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-numberten",
   "title": "Number ten won’t budge",
   "place": "Library · homework club after school",
   "text": "At homework club, you’ve been stuck on the last word problem for ten minutes. You’ve erased so many times the paper is going thin. Jun zips up his bag. “Just skip it. Mr. Osei never checks the last one.” Your shoulders feel tight, and you really want to be done.",
   "ask": "Jun is waiting for you by the door. What do you do?",
   "alt": "In a library, a friend shrugs with his bag ready to go while you hold your head over a worksheet.",
   "talk": "What do you do when a problem won’t make sense? How do you know when to keep trying and when to ask?",
   "adult": "teacher",
   "scene": {
    "bg": "library",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "k11",
      "smile",
      "shrug"
     ]
    ]
   },
   "choices": [
    {
     "id": "skip",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Yeah, forget it,” shove the sheet in your bag and leave with Jun",
     "impact": "Ten minutes stuck is tiring, and walking out with a friend feels like relief. But the problem is practice for something you’ll need again. Skipping it means the stuck feeling is waiting for you on the next test.",
     "next": "Take one more look at home tonight. If it still won’t budge, write a question mark and a note beside it so Mr. Osei knows you tried.",
     "close": "Skipping the hard one skips the part that helps you grow."
    },
    {
     "id": "justtell",
     "kind": "mixed",
     "act": "ask",
     "to": "adult",
     "label": "Ask Ms. Farah, the homework club helper, to just tell you the answer",
     "impact": "Asking for help is a good move, and Ms. Farah is right there for that. But an answer by itself fills the blank without showing you the way there. Next time a problem like this shows up, you could be stuck in the same spot.",
     "next": "Ask for a hint instead: “Can you help me see the first step? I want to try the rest myself.”",
     "close": "A hint helps you more than an answer."
    },
    {
     "id": "drawit",
     "kind": "strong",
     "act": "breathe",
     "label": "Tell Jun, “Go ahead,” take a slow breath and try drawing the problem as a picture",
     "impact": "A breath loosens the stuck feeling, and a picture shows the problem a new way. Sometimes that is all it takes to see it. Even if it still doesn’t click, you’ll know exactly where you’re stuck, which makes asking much easier.",
     "next": "Give the picture five minutes. If it’s still stuck, show Ms. Farah your drawing and say, “This is as far as I got.”",
     "close": "Trying a new way is not the same as starting over."
    }
   ],
   "levels": {
    "upper": {
     "text": "At homework club, you have been stuck on the last word problem for ten minutes. You erased so much the paper is getting thin. Jun packs his bag. “Just skip it. Mr. Osei never checks the last one.” Your shoulders feel tight.",
     "ask": "Jun is waiting by the door. What do you do?",
     "talk": "What do you do when a problem won’t make sense? When do you ask for help?",
     "choices": {
      "skip": {
       "label": "Say, “Yeah, forget it,” put the sheet away and leave with Jun",
       "impact": "Being stuck is tiring, and leaving feels like a relief. But this problem is practice. The same kind of problem may show up on a test.",
       "next": "Look at it one more time tonight. If you are still stuck, write a note so Mr. Osei knows you tried.",
       "close": "The hard one is the one that helps you grow."
      },
      "justtell": {
       "label": "Ask Ms. Farah, the homework club helper, for the answer",
       "impact": "Asking for help is smart, and Ms. Farah is there to help. But just getting the answer won’t show you how to find it next time.",
       "next": "Ask for a hint instead. “Can you help me with the first step? I want to try the rest.”",
       "close": "A hint helps more than an answer."
      },
      "drawit": {
       "label": "Tell Jun, “Go ahead,” take a slow breath and draw the problem",
       "impact": "A breath helps you calm down. A picture shows the problem in a new way. Even if it still doesn’t click, you will know where you are stuck.",
       "next": "Try for five more minutes. Then show Ms. Farah your picture and say, “This is as far as I got.”",
       "close": "Trying a new way is a smart way to keep going."
      }
     }
    },
    "early": {
     "title": "The tricky last one",
     "text": "You are at the library after school. You are stuck on the last math problem. Jun says, “Just skip it. Let’s go.” You feel tired and grumpy.",
     "ask": "Jun is waiting. What do you do?",
     "talk": "What do you do when something is tricky?",
     "choices": {
      "skip": {
       "label": "Say, “Okay,” and go with Jun",
       "impact": "Leaving feels good. But the tricky problem is still not done. You did not learn how to do it.",
       "next": "Look at it again at home. Ask a grown-up for a hint.",
       "close": "Tricky problems help you learn."
      },
      "justtell": {
       "label": "Ask Ms. Farah to tell you the answer",
       "impact": "Asking for help is good. But now you only know this one answer. You still do not know how.",
       "next": "Ask, “Can you give me a hint?”",
       "close": "A hint helps you learn how."
      },
      "drawit": {
       "label": "Take a big breath and draw the problem",
       "impact": "The breath helps you feel calm. The picture helps you see it. Now it makes more sense.",
       "next": "If you are still stuck, show your picture to Ms. Farah.",
       "close": "A picture can help you think."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-kickball",
   "title": "One more for kickball",
   "place": "Front door · after school",
   "text": "You have eight spelling sentences left when Aiko knocks. “We need one more for kickball. Come on!” Mom’s rule is homework first. You could write eight super short sentences in about two minutes. Through the window you can hear the ball thump against the street.",
   "ask": "Aiko is bouncing on her toes. What do you do?",
   "alt": "At the front door of a home, a neighbor waves you outside with a big smile while you hold your homework paper, thinking.",
   "talk": "What makes you want to rush through homework? How can you tell the difference between done and done well?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k8",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "afterdinner",
     "kind": "mixed",
     "act": "walk",
     "label": "Run out now and promise yourself you’ll finish after dinner",
     "impact": "Playing while your friends are out makes sense, and you do mean to finish. But after dinner you’ll be more tired, and homework usually feels heavier then. It also skips Mom’s rule, which could mean a harder talk later.",
     "next": "If you want to play first, ask Mom instead of deciding alone: “Can I play for thirty minutes and do the rest right after?” Then set a timer and keep your word.",
     "close": "A plan works best when everyone knows about it."
    },
    {
     "id": "savespot",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Save me a spot! I’ll be out in fifteen minutes,” and finish the sentences properly",
     "impact": "Aiko knows you want to play, so she won’t think you’re saying no. Fifteen minutes is enough time for real sentences, and you get to go outside with nothing hanging over you. The game will likely still be going.",
     "next": "Write each sentence so it shows the spelling word’s meaning. When you’re done, put the sheet in your bag right away so it’s ready for tomorrow.",
     "close": "Play feels better with nothing left to do."
    },
    {
     "id": "speedrun",
     "kind": "risky",
     "act": "write",
     "label": "Scribble eight of the shortest sentences you can and race out the door",
     "impact": "Wanting to be outside with friends is completely normal, and the page will look done. But sentences like “I see a dog” don’t practice the words, and messy work could come back to be redone. Two minutes now might cost twenty later.",
     "next": "Next time, try giving yourself a short, fair deadline: “Ten minutes, my best work, then I go.” A little extra time is usually all it takes.",
     "close": "Done fast isn’t the same as done."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have eight spelling sentences left when Aiko knocks. “We need one more for kickball. Come on!” Mom’s rule is homework first. You could write eight really short sentences in two minutes. You can hear the ball outside.",
     "ask": "Aiko is bouncing on her toes. What do you do?",
     "talk": "What makes you want to rush your homework? What does it look like when it’s done well?",
     "choices": {
      "afterdinner": {
       "label": "Run out now and tell yourself you’ll finish after dinner",
       "impact": "You want to play while your friends are out, and you mean to finish. But you’ll be tired after dinner. You also skipped Mom’s rule without asking.",
       "next": "Ask Mom first. “Can I play for thirty minutes and do the rest right after?” Then keep your word.",
       "close": "A plan works best when everyone knows it."
      },
      "savespot": {
       "label": "Say, “Save me a spot! I’ll be out in fifteen minutes,” and finish",
       "impact": "Aiko knows you want to play. Fifteen minutes is enough for real sentences. Then you can go out with nothing left to do.",
       "next": "Make each sentence show what the word means. Then put the sheet in your bag for tomorrow.",
       "close": "Play feels better when your work is done."
      },
      "speedrun": {
       "label": "Write the shortest sentences you can and race out the door",
       "impact": "Wanting to play is normal, and the page looks done. But tiny sentences don’t help you learn the words. You might have to do them again.",
       "next": "Next time, give yourself ten minutes for your best work. Then go play.",
       "close": "Done fast is not the same as done well."
      }
     }
    },
    "early": {
     "text": "You have four words left to write. Aiko knocks on the door. “Come play kickball!” Mom says homework comes first. You could write them really fast and messy.",
     "ask": "Aiko is waiting. What do you do?",
     "talk": "Do you ever rush your work? Why?",
     "choices": {
      "afterdinner": {
       "label": "Go play now and do it after dinner",
       "impact": "Playing is fun. But after dinner you are tired. And you did not ask Mom.",
       "next": "Ask Mom, “Can I play first and finish after?”",
       "close": "Ask before you change the plan."
      },
      "savespot": {
       "label": "Say, “Wait for me!” and write your words neatly",
       "impact": "Aiko waits for you. Your words look neat. Then you go play with nothing left to do.",
       "next": "Put your page in your bag. Then go play.",
       "close": "Finish, then play. It feels good."
      },
      "speedrun": {
       "label": "Write the words super fast and run out",
       "impact": "You get to play fast. But your words are hard to read. You may have to do them again.",
       "next": "Next time, take your time. Your friend can wait a little.",
       "close": "Fast and messy is not done."
      }
     }
    }
   }
  },
  {
   "id": "schoolwork-catchup",
   "title": "A folder full of missed work",
   "place": "Hallway · first day back after being sick",
   "text": "You’re back after three days home with the flu. Before you reach your locker, Ms. Okonkwo hands you a thick folder. “Here’s what you missed. No rush, but let’s get you caught up.” There are worksheets, a lab and a reading quiz. Your arms feel heavy holding it.",
   "ask": "Ms. Okonkwo is still standing there. What do you do?",
   "alt": "In a school hallway, your teacher kindly holds out a stack of papers while you hug your arms, overwhelmed.",
   "talk": "What do you do when there’s too much to do at once? Who could help you sort out what comes first?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "overwhelmed",
     "hug"
    ],
    "them": [
     [
      "teacher",
      "caring",
      "offer",
      "papers"
     ]
    ]
   },
   "choices": [
    {
     "id": "whichfirst",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Which of these matter most? Could we make a plan for when each one is due?”",
     "impact": "Not every page in a folder counts the same, and Ms. Okonkwo knows which ones do. A plan turns one big pile into a few small steps with dates. Most teachers are glad to help a student who wants to catch up.",
     "next": "Write the plan on the front of the folder and cross off each piece as you finish. If you fall behind, tell her early so you can adjust it together.",
     "close": "A big pile gets smaller one piece at a time."
    },
    {
     "id": "allofit",
     "kind": "mixed",
     "act": "worry",
     "label": "Say, “Thanks, I’ll have it all done by tomorrow,” and plan to stay up late",
     "impact": "Wanting to catch up fast shows you care about your work. But a whole folder in one night is a lot, especially when you’re still getting your energy back. Rushing it could mean tired mistakes and a slower recovery.",
     "next": "Go back and ask her, “Which parts should I do first?” Then do one or two tonight and get a good night’s sleep.",
     "close": "Caring about your work includes caring for yourself."
    },
    {
     "id": "stuffit",
     "kind": "risky",
     "act": "silent",
     "label": "Nod, say nothing, and push the folder to the bottom of your backpack",
     "impact": "When something feels too big, putting it out of sight is a very human reaction. But the work doesn’t go away in the backpack, and new work keeps arriving on top of it. The longer it waits, the heavier it gets.",
     "next": "Tonight, take the folder out and sort it into two piles: quick and long. Tomorrow, show Ms. Okonkwo and ask, “Which should I start with?”",
     "close": "Out of sight isn’t the same as out of mind."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are back at school after three days home sick. Ms. Okonkwo hands you a thick folder. “Here’s what you missed. Let’s get you caught up.” There are worksheets, a science page and a reading quiz. The folder feels so heavy.",
     "ask": "Ms. Okonkwo is still standing there. What do you do?",
     "talk": "What do you do when you have too much to do? Who can help you choose what comes first?",
     "choices": {
      "whichfirst": {
       "label": "Ask, “Which ones matter most? Can we make a plan?”",
       "impact": "Not every page counts the same, and Ms. Okonkwo knows which ones do. A plan turns one big pile into small steps. Teachers like helping students catch up.",
       "next": "Write the plan on the folder and cross off each page when you finish. If you fall behind, tell her early.",
       "close": "A big pile gets smaller one page at a time."
      },
      "allofit": {
       "label": "Say, “I’ll do it all by tomorrow,” and plan to stay up late",
       "impact": "Wanting to catch up shows you care. But that is a lot for one night, and you are still getting better. Tired work can have mistakes.",
       "next": "Ask her, “Which parts should I do first?” Do one or two tonight, then get some sleep.",
       "close": "Taking care of yourself is part of doing good work."
      },
      "stuffit": {
       "label": "Nod, say nothing, and push the folder deep into your backpack",
       "impact": "When something feels too big, hiding it makes sense. But the work is still there. New work will pile on top, and it gets harder.",
       "next": "Tonight, sort the pages into quick ones and long ones. Then ask Ms. Okonkwo which to start with.",
       "close": "Hiding work doesn’t make it go away."
      }
     }
    },
    "early": {
     "title": "Lots of pages",
     "place": "School hallway · first day back",
     "text": "You were home sick for three days. Now you are back at school. Ms. Okonkwo gives you a big stack of pages. “This is what you missed.” It looks like so much.",
     "ask": "What do you do?",
     "talk": "What do you do when a job feels too big?",
     "choices": {
      "whichfirst": {
       "label": "Ask, “Which one should I do first?”",
       "impact": "Ms. Okonkwo picks one page for today. Now it does not feel so big. You can do one page.",
       "next": "Do one page. Then ask, “What is next?”",
       "close": "One page at a time is enough."
      },
      "allofit": {
       "label": "Say, “I will do them all tonight.”",
       "impact": "You want to catch up. That is good. But that is too much for one night. You will be very tired.",
       "next": "Ask, “Which pages should I do first?”",
       "close": "Rest is important too."
      },
      "stuffit": {
       "label": "Say nothing and hide the pages in your bag",
       "impact": "The pages feel too big. So you hide them. But they are still there tomorrow.",
       "next": "Take them out. Ask Ms. Okonkwo, “Can you help me start?”",
       "close": "Asking for help makes big jobs small."
      }
     }
    }
   }
  }
 ]
});
