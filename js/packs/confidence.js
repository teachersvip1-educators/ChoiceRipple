/* ChoiceLabs — Confidence and self-talk (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js confidence */
CRData.pack({
 "topic": "confidence",
 "scenarios": [
  {
   "id": "confidence-readaloud",
   "title": "Such great voices",
   "place": "Living room · after dinner",
   "text": "You just read a dragon book to your little brother Kofi, with a growly voice for the dragon. Grandma smiles. “You read that so well. Those voices were wonderful.” Your cheeks go warm. You tripped over three words, and that’s all you can think about.",
   "ask": "Grandma is waiting for you to answer. What do you say?",
   "alt": "In a living room, Grandma smiles and talks kindly while your little brother holds a book, and you rub the back of your neck.",
   "talk": "What do you usually say when someone praises you? Why can a compliment feel hard to accept?",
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
      "happy",
      "half"
     ],
     [
      "k5",
      "smile",
      "hold",
      "book"
     ]
    ],
    "extra": "heart"
   },
   "choices": [
    {
     "id": "nope",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “No, I messed up a bunch. It was bad.”",
     "impact": "It makes sense to point out the mistakes before anyone else can. But Grandma might feel her kind words got pushed away, and Kofi just heard that his story time was bad. Saying it out loud can also make the mistakes feel bigger to you.",
     "next": "Try again in a minute: “Actually, thanks, Grandma. The dragon voice was fun to do.”",
     "close": "A few stumbles don’t cancel out a good story."
    },
    {
     "id": "thanks",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Thanks, Grandma. The dragon voice was my favorite part.”",
     "impact": "A simple thank-you lets Grandma’s kind words land. Naming the part you liked helps you notice what went well, not just the three tricky words. Kofi also sees that it’s okay to feel good about something you did.",
     "next": "Next time a compliment makes you squirm, stop at “Thank you.” You don’t have to add anything else.",
     "close": "You can be proud of something that wasn’t perfect."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shrug, mumble “I guess,” and look back down at the book",
     "impact": "You didn’t argue with Grandma, and you didn’t put yourself down out loud. But a mumble can sound like you didn’t care what she said. Inside, the voice about the three words keeps going, and her compliment slips right past you.",
     "next": "Look up and add, “Thanks. I almost didn’t do the dragon voice.” Then let yourself enjoy it for a second.",
     "close": "Letting kind words in is a skill you can practice."
    }
   ],
   "levels": {
    "upper": {
     "text": "You just read a dragon book to your little brother Kofi, with a growly dragon voice. Grandma smiles. “You read that so well! Those voices were great.” Your cheeks feel warm. You mixed up three words, and that’s all you can think about.",
     "ask": "Grandma is waiting. What do you say?",
     "talk": "What do you say when someone tells you that you did a good job? Is it easy or hard?",
     "choices": {
      "nope": {
       "label": "Say, “No, I messed up a bunch. It was bad.”",
       "impact": "It makes sense to point out mistakes first. But Grandma may feel her kind words got pushed away. And Kofi hears that story time was bad.",
       "next": "Try again: “Actually, thanks, Grandma. The dragon voice was fun.”",
       "close": "A few mix-ups don’t ruin a good story."
      },
      "thanks": {
       "label": "Say, “Thanks, Grandma. The dragon voice was my favorite part.”",
       "impact": "A simple thank-you lets Grandma’s kind words in. Naming your favorite part helps you notice what went well. Kofi sees it’s okay to feel proud.",
       "next": "When a compliment feels strange, just say “Thank you.” You don’t need to add anything.",
       "close": "You can be proud of something that wasn’t perfect."
      },
      "shrug": {
       "label": "Shrug, mumble “I guess,” and look back at the book",
       "impact": "You didn’t argue, and you didn’t put yourself down. But a mumble can sound like you don’t care. Grandma’s kind words slip right past you.",
       "next": "Look up and add, “Thanks. I almost didn’t do the dragon voice.”",
       "close": "Letting kind words in takes practice."
      }
     }
    },
    "early": {
     "text": "You read a dragon book to your little brother Kofi. You do a big dragon voice. Grandma says, “You read so well!” But you got three words wrong.",
     "ask": "What do you say to Grandma?",
     "talk": "What do you say when someone says nice things to you?",
     "choices": {
      "nope": {
       "label": "Say, “No, it was bad.”",
       "impact": "You wanted it to be just right. But Grandma was being nice. Now she feels a little sad.",
       "next": "Say, “Oops. I mean, thank you, Grandma!”",
       "close": "A few wrong words is okay."
      },
      "thanks": {
       "label": "Say, “Thank you! I liked the dragon voice.”",
       "impact": "Grandma smiles. You feel proud. Kofi asks for one more story.",
       "next": "When someone says nice things, say “Thank you.”",
       "close": "It does not have to be perfect to be good."
      },
      "shrug": {
       "label": "Shrug and look down at the book",
       "impact": "You did not say anything mean. But Grandma does not know you heard her. Her nice words get lost.",
       "next": "Look up and say, “Thanks, Grandma.”",
       "close": "Let nice words in."
      }
     }
    }
   }
  },
  {
   "id": "confidence-seven",
   "title": "Pretty sure it’s seven",
   "place": "Math class · Tuesday morning",
   "text": "Mr. Haddad writes a problem on the board and asks who can solve it. You worked it out, and you’re pretty sure it’s seven. Nobody else raises a hand. Your heart thumps. A voice in your head says, “What if you’re wrong in front of everyone?”",
   "ask": "The room is quiet. What do you do?",
   "alt": "In a classroom, your teacher waits with one hand out while a classmate thinks next to you, and you hold your hands together.",
   "talk": "What do you tell yourself before you raise your hand? What would you say to a friend who was scared of being wrong?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "nervous",
     "together"
    ],
    "them": [
     [
      "teacher",
      "curious",
      "half"
     ],
     [
      "k3",
      "thinking",
      "chin"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "raise",
     "kind": "strong",
     "act": "calm",
     "label": "Raise your hand and say, “I think it’s seven, but I’m not totally sure”",
     "impact": "Saying “I think” is honest, and it takes the pressure off being perfect. If you’re right, you’ll know your thinking works. If you’re wrong, Mr. Haddad can show where it slipped, and others probably needed that too.",
     "next": "Notice how it felt afterward. Most of the time, being wrong out loud is smaller than it seemed a minute before.",
     "close": "Trying an answer is how you find out what you know."
    },
    {
     "id": "whisper",
     "kind": "mixed",
     "act": "share",
     "to": 1,
     "label": "Whisper “seven” to Mei and let her raise her hand instead",
     "impact": "Sharing your thinking with Mei is a start, and it’s easier than speaking to the whole class. But if she says it and it’s right, you won’t get to feel that you knew it. The voice that said “What if you’re wrong?” wins this round.",
     "next": "Make a deal with yourself: when you’re pretty sure, you raise your own hand at least once that class.",
     "close": "Your answer counts more when you say it yourself."
    },
    {
     "id": "stayquiet",
     "kind": "risky",
     "act": "hide",
     "label": "Keep your hand down and stare at your notebook until he moves on",
     "impact": "It feels safer to stay out of sight, and lots of people do it. But hiding means you never find out if you were right. And each time you stay quiet, that worried voice tends to get a little louder.",
     "next": "Try a small step: catch Mr. Haddad after class and say, “I got seven. Was that right?”",
     "close": "Being unsure is okay. It doesn’t have to keep you quiet."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Haddad writes a math problem on the board. “Who can solve it?” You worked it out. You think the answer is seven. Nobody raises a hand. Your heart thumps. A voice in your head says, “What if you’re wrong?”",
     "ask": "The room is quiet. What do you do?",
     "talk": "What do you tell yourself before you raise your hand? What helps you feel brave?",
     "choices": {
      "raise": {
       "label": "Raise your hand and say, “I think it’s seven, but I’m not sure”",
       "impact": "Saying “I think” is honest, and it takes off the pressure. If you’re right, great. If not, Mr. Haddad can show you where it went wrong.",
       "next": "Notice how it feels after. Being wrong out loud is usually smaller than it seemed.",
       "close": "Trying an answer helps you find out what you know."
      },
      "whisper": {
       "label": "Whisper “seven” to Mei and let her raise her hand",
       "impact": "Telling Mei is a start, and it feels easier. But if she gets it right, you won’t feel that you knew it. The worried voice wins this time.",
       "next": "Next time you are pretty sure, raise your own hand at least once.",
       "close": "Your answer counts more when you say it."
      },
      "stayquiet": {
       "label": "Keep your hand down and stare at your notebook",
       "impact": "Hiding feels safer, and lots of kids do it. But you never find out if you were right. The worried voice may get louder next time.",
       "next": "After class, ask Mr. Haddad, “I got seven. Was that right?”",
       "close": "Not being sure is okay. You can still try."
      }
     }
    },
    "early": {
     "text": "Mr. Haddad asks, “What is three plus four?” You think it is seven. No one puts a hand up. Your tummy feels jumpy. What if you are wrong?",
     "ask": "What do you do?",
     "talk": "How do you feel when you put your hand up?",
     "choices": {
      "raise": {
       "label": "Put your hand up and say, “Seven?”",
       "impact": "You might be right. If not, Mr. Haddad helps you. Either way, you learn.",
       "next": "Next time you think you know, put your hand up.",
       "close": "Trying is how you learn."
      },
      "whisper": {
       "label": "Tell Mei, “It’s seven,” and let her say it",
       "impact": "Mei says it. She is right. But you knew it too, and no one heard you.",
       "next": "Next time, put up your own hand.",
       "close": "Your answer is worth saying."
      },
      "stayquiet": {
       "label": "Keep your hand down and look at your desk",
       "impact": "It feels safe. But you do not find out if you were right. Next time may feel even harder.",
       "next": "Ask Mr. Haddad after, “Was it seven?”",
       "close": "It is okay to not be sure."
      }
     }
    }
   }
  },
  {
   "id": "confidence-score",
   "title": "Eighty-one looked good",
   "place": "School bus · ride home",
   "text": "On the bus, you pull out your science test. An 81, your best grade this year, after a week of studying. Then Lucía holds up hers, a 98. “Ugh, I missed one,” she groans. Suddenly your 81 looks tiny, and your stomach sinks.",
   "ask": "Lucía leans over to see yours. What do you do?",
   "alt": "On a school bus, a friend holds up a paper with a pout while you sit with your arms hugged tight.",
   "talk": "When is it hard not to compare yourself with a friend? What helps you remember your own progress?",
   "scene": {
    "bg": "bus",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "k10",
      "pout",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "stuff",
     "kind": "risky",
     "act": "hide",
     "label": "Stuff the test in your bag and say, “Science is pointless anyway”",
     "impact": "It makes sense to want to hide something that suddenly feels small. But calling science pointless doesn’t take away the sting, and you stop feeling proud of a week of real studying. Lucía might also wonder why you went cold.",
     "next": "Later, set this test next to your last one and tell yourself what changed: “I studied, and it worked.”",
     "close": "Someone else’s score doesn’t change what you learned."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “Nice job,” then spend the ride thinking, “I’m just not smart like her”",
     "impact": "Congratulating Lucía is kind, and she probably liked hearing it. But inside, you turned her 98 into proof about you. That thought isn’t true, and it can make studying feel pointless next time.",
     "next": "Catch the thought and swap it: “She’s strong in science. I’m getting stronger. Both can be true.”",
     "close": "Comparing can hide your own progress from you."
    },
    {
     "id": "both",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Nice job! I got an 81. That’s my best one yet, so I’m happy.”",
     "impact": "You cheered for Lucía and for yourself at the same time. Saying your score with pride keeps your focus on your own progress. Lucía might even ask how you studied, since friends usually notice when someone is trying.",
     "next": "Tonight, jot down what you did differently this week, so you can do it again before the next test.",
     "close": "The best measure is how far you’ve come."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus, you look at your science test. You got an 81. That’s your best grade this year! Then Lucía holds up hers. It says 98. “Ugh, I missed one,” she groans. Now your 81 looks tiny.",
     "ask": "Lucía wants to see yours. What do you do?",
     "talk": "When do you compare yourself with a friend? How does it make you feel?",
     "choices": {
      "stuff": {
       "label": "Stuff the test in your bag and say, “Science is pointless anyway”",
       "impact": "It makes sense to want to hide it. But calling science pointless doesn’t help the sting. And you stop feeling proud of all your studying.",
       "next": "Later, put this test next to your last one. Say, “I studied, and it worked.”",
       "close": "Her score doesn’t change what you learned."
      },
      "quiet": {
       "label": "Say, “Nice job,” then think, “I’m just not smart like her”",
       "impact": "Saying “nice job” is kind. But inside, you used her 98 to feel bad about you. That thought isn’t true, and it can make you want to stop trying.",
       "next": "Change the thought: “She’s good at science. I’m getting better. Both are true.”",
       "close": "Comparing can hide how much you’ve grown."
      },
      "both": {
       "label": "Say, “Nice job! I got an 81. That’s my best one yet!”",
       "impact": "You cheered for Lucía and for yourself. Saying your score with pride keeps you thinking about your own progress. Friends usually like that.",
       "next": "Tonight, write down how you studied, so you can do it again.",
       "close": "The best measure is how far you’ve come."
      }
     }
    },
    "early": {
     "title": "Seven stars",
     "text": "On the bus, you look at your spelling test. You got seven stars. That is your most ever! Then Lucía shows you hers. She got ten stars. Now seven looks small.",
     "ask": "Lucía wants to see. What do you do?",
     "talk": "What is something you can do better now than before?",
     "choices": {
      "stuff": {
       "label": "Hide your paper and say, “Spelling is no fun.”",
       "impact": "You feel sad, so you hide it. But now you forget you did your best ever. That was a big deal.",
       "next": "At home, show your paper. Say, “Seven is my best!”",
       "close": "Your stars are still yours."
      },
      "quiet": {
       "label": "Say, “Good job,” but think, “I’m bad at spelling.”",
       "impact": "Saying “good job” is kind. But you are not bad at spelling. You just got your best score.",
       "next": "Think, “Lucía did great. I did great too.”",
       "close": "You can both do well."
      },
      "both": {
       "label": "Say, “Good job! I got seven. My best!”",
       "impact": "Lucía smiles. You feel proud too. You both had a good day.",
       "next": "At home, show your family your seven stars.",
       "close": "Look how much you have grown."
      }
     }
    }
   }
  },
  {
   "id": "confidence-wall",
   "title": "The first handhold",
   "place": "Climbing gym · Saturday afternoon",
   "text": "It’s your first time at a climbing gym, for Arjun’s birthday. He scrambles up like he’s done it a hundred times. Coach Brennan checks your harness and points to the first handhold. Your hands feel sweaty. “I’m going to be terrible at this,” you think.",
   "ask": "Coach Brennan says, “Ready when you are.” What do you do?",
   "alt": "At a climbing gym, a coach talks to you kindly while your friend waves from nearby, and you hold your hands together.",
   "talk": "What is something you tried for the first time? What did you tell yourself before you started?",
   "adult": "coach",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "together"
    ],
    "them": [
     [
      "coach",
      "smile",
      "half"
     ],
     [
      "k2",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "twoholds",
     "kind": "mixed",
     "act": "joke",
     "to": 1,
     "label": "Climb two holds, hop down, and joke, “Guess I’m not a climber!”",
     "impact": "You did get on the wall, and that took real courage. But the joke turns one try into a whole story about who you are. Almost nobody climbs well on a first visit, and two holds was a beginning, not an ending.",
     "next": "Go back and aim for one more hold than last time. Tell yourself, “Three this time.”",
     "close": "A first try is a starting point, not a final answer."
    },
    {
     "id": "beginner",
     "kind": "strong",
     "act": "ask",
     "label": "Tell Coach Brennan, “I’m new. What should I do with my feet?” and start climbing",
     "impact": "Saying you’re new takes away the pressure of pretending you know how. Coaches usually like beginner questions, and one tip about your feet can make the wall feel much easier. Getting partway up still counts as climbing.",
     "next": "Pick a small goal, like reaching the blue handhold, and let yourself feel good when you get there.",
     "close": "Everybody who’s good at something started as a beginner."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “I don’t really feel like climbing,” and sit on the bench all party",
     "impact": "Not wanting to look bad in front of people is a very normal feeling. But sitting out means the scary thought never gets tested, and you miss a fun afternoon with Arjun. The next new thing can feel even harder to try.",
     "next": "It isn’t too late. Ask Coach Brennan, “Can I just try the first two holds?” and start there.",
     "close": "You don’t have to be good at something to try it."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s your first time at a climbing gym, for Arjun’s birthday. He scrambles up like it’s easy. Coach Brennan checks your harness and points to the first handhold. Your hands feel sweaty. “I’m going to be terrible,” you think.",
     "ask": "Coach Brennan says, “Ready?” What do you do?",
     "talk": "What is something new you tried? What did you tell yourself first?",
     "choices": {
      "twoholds": {
       "label": "Climb two holds, hop down, and joke, “Guess I’m not a climber!”",
       "impact": "Getting on the wall took courage. But the joke turns one try into a story about you. Almost nobody climbs well the first time.",
       "next": "Go back and try one more hold than before. Say, “Three this time.”",
       "close": "A first try is a start, not an ending."
      },
      "beginner": {
       "label": "Tell Coach Brennan, “I’m new. What do I do with my feet?” and start",
       "impact": "Saying you’re new takes off the pressure. Coaches like beginner questions, and one tip can make it easier. Getting partway up still counts.",
       "next": "Pick a small goal, like the blue handhold. Feel proud when you reach it.",
       "close": "Everyone who is good at something started as a beginner."
      },
      "skip": {
       "label": "Say, “I don’t feel like it,” and sit on the bench",
       "impact": "Not wanting to look bad is normal. But sitting out means you never find out what you can do. You also miss the fun with Arjun.",
       "next": "Ask Coach Brennan, “Can I just try the first two holds?”",
       "close": "You don’t have to be good at something to try it."
      }
     }
    },
    "early": {
     "text": "You are at a climbing wall for Arjun’s party. Arjun climbs up fast. Coach Brennan helps you get ready. Your hands feel sweaty. You think, “I can’t do this.”",
     "ask": "Coach Brennan says, “Ready?” What do you do?",
     "talk": "What new thing did you try? How did it go?",
     "choices": {
      "twoholds": {
       "label": "Climb a little, then say, “I’m bad at this.”",
       "impact": "You were brave to start. But you only tried once. No one is good the first time.",
       "next": "Try again. Go one step higher this time.",
       "close": "First tries are for learning."
      },
      "beginner": {
       "label": "Ask, “I’m new. Can you help me?” and start",
       "impact": "Coach shows you where to put your feet. You climb a little way up. You feel proud.",
       "next": "Pick a spot on the wall. Try to touch it.",
       "close": "Everyone starts out new."
      },
      "skip": {
       "label": "Say, “No thanks,” and sit on the bench",
       "impact": "It is okay to feel scared. But now you just watch. You miss the fun with Arjun.",
       "next": "Ask Coach, “Can I just try a little?”",
       "close": "You can try even if it feels hard."
      }
     }
    }
   }
  },
  {
   "id": "confidence-replay",
   "title": "The wave that wasn’t yours",
   "place": "Your bedroom · bedtime",
   "text": "The lights are off, but your brain won’t stop. Today you waved back at Priya, then saw she was waving at someone behind you. You keep replaying it. Your face gets hot all over again. A voice in your head says, “You’re so awkward. Everyone saw.”",
   "ask": "It’s late and you can’t sleep. What do you do?",
   "alt": "In a bedroom at night, you hold your head in both hands while a small storm cloud hangs overhead.",
   "talk": "What does the voice in your head say after an embarrassing moment? What would you say to a friend instead?",
   "scene": {
    "bg": "room",
    "me": [
     "embarrassed",
     "headHold"
    ],
    "them": [],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "replay",
     "kind": "risky",
     "act": "worry",
     "label": "Keep replaying it and plan to avoid Priya for the rest of the week",
     "impact": "Your brain is trying to protect you from feeling that way again, which makes sense. But replaying it makes the moment feel bigger, and avoiding Priya could make tomorrow more awkward than the wave ever was. It also keeps you awake.",
     "next": "Tomorrow, try laughing it off with Priya: “I totally waved at you when you were waving at someone else.”",
     "close": "Most people forget your awkward moments much faster than you do."
    },
    {
     "id": "distract",
     "kind": "mixed",
     "act": "read",
     "label": "Turn on the lamp and read until you’re too sleepy to think about it",
     "impact": "Reading is a gentle way to calm down, and it might help you fall asleep. But the voice that called you awkward never got an answer. It could be waiting the next time something small goes wrong.",
     "next": "Before you turn off the lamp, answer the voice once: “That was a tiny mistake. Everybody does that.”",
     "close": "A thought you answer loses some of its power."
    },
    {
     "id": "friendvoice",
     "kind": "strong",
     "act": "think",
     "label": "Ask yourself, “What would I tell a friend who did this?” and say that to yourself",
     "impact": "You would never call a friend awkward for a wave, so this helps you hear how harsh your own voice is being. Talking to yourself like a friend calms the embarrassment down. Falling asleep usually gets easier, too.",
     "next": "In the morning, if it still bugs you, make it a joke with Priya: “Did you see me wave at you by mistake?”",
     "close": "Talk to yourself the way you’d talk to a friend."
    }
   ],
   "levels": {
    "upper": {
     "text": "The lights are off, but your brain won’t stop. Today you waved at Priya. Then you saw she was waving at someone behind you. You keep replaying it. Your face gets hot again. A voice in your head says, “You’re so weird. Everyone saw.”",
     "ask": "You can’t fall asleep. What do you do?",
     "talk": "What does the voice in your head say when you feel embarrassed? Is it fair?",
     "choices": {
      "replay": {
       "label": "Keep replaying it and plan to stay away from Priya",
       "impact": "Your brain wants to keep you from feeling that again. But replaying makes it feel bigger. Avoiding Priya could make tomorrow more awkward.",
       "next": "Tomorrow, laugh about it: “I waved at you by mistake!” Lots of people have done that.",
       "close": "Others forget your awkward moments faster than you do."
      },
      "distract": {
       "label": "Turn on the lamp and read until you feel sleepy",
       "impact": "Reading can help you calm down and fall asleep. But the mean voice in your head never got an answer. It may come back next time.",
       "next": "Before lights out, answer it: “That was a tiny mistake. Everyone does that.”",
       "close": "Answering a mean thought makes it smaller."
      },
      "friendvoice": {
       "label": "Ask yourself, “What would I tell a friend?” and say it to yourself",
       "impact": "You would never call a friend weird for a wave. This helps you hear how harsh your own voice is being. Being kind to yourself helps you relax.",
       "next": "In the morning, if it still bugs you, joke with Priya about it.",
       "close": "Talk to yourself like you talk to a friend."
      }
     }
    },
    "early": {
     "text": "It is bedtime. You keep thinking about today. You waved at Priya. But she was waving at someone else! You feel silly. You think, “Everyone saw.”",
     "ask": "You can’t sleep. What do you do?",
     "talk": "What do you tell yourself when you feel silly?",
     "choices": {
      "replay": {
       "label": "Keep thinking about it, over and over",
       "impact": "Your brain keeps going. You feel worse and worse. Now it is hard to sleep.",
       "next": "Think, “Oops. That’s okay.” Then close your eyes.",
       "close": "Little oops moments are okay."
      },
      "distract": {
       "label": "Turn on the light and look at a book",
       "impact": "The book helps you feel calm. But the silly feeling is still there. It may come back.",
       "next": "Say to yourself, “Everyone does that sometimes.”",
       "close": "Kind words to yourself help."
      },
      "friendvoice": {
       "label": "Think, “What would I tell a friend?”",
       "impact": "You would tell a friend, “It’s okay.” So you tell yourself that too. You feel better.",
       "next": "Tomorrow, you can laugh about it with Priya.",
       "close": "Be kind to yourself, like a friend."
      }
     }
    }
   }
  },
  {
   "id": "confidence-comic",
   "title": "The art show sign-up",
   "place": "School hallway · before homeroom",
   "text": "Your friend Kenji taps the sign-up sheet for the school art show. “You have to enter your comic. It’s so good.” You love making comics, but you picture yours next to the eighth graders’ paintings. Your stomach flips. “Mine’s just doodles,” you think.",
   "ask": "Kenji is holding out a pencil. What do you do?",
   "alt": "In a school hallway, your friend holds out a pencil with a hopeful smile while you rub the back of your neck.",
   "talk": "Is there something you love doing but feel shy about showing? What helps you share it?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k9",
      "hopeful",
      "offer",
      "pencil"
     ]
    ]
   },
   "choices": [
    {
     "id": "signup",
     "kind": "strong",
     "act": "honest",
     "label": "Take the pencil, write your name, and say, “Okay. It’s scary, but I’ll try it.”",
     "impact": "Saying it’s scary out loud makes the feeling smaller, and signing up means you get to find out what happens. Your comic doesn’t have to be the best thing on the wall. It just has to be yours, and people who love comics will notice it.",
     "next": "This week, pick your favorite page and ask Kenji, “Which panel do you think is the strongest?”",
     "close": "You don’t have to be the best to be worth showing."
    },
    {
     "id": "nah",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Nah, art shows are kind of corny,” and head to homeroom",
     "impact": "Calling it corny protects you from feeling small, and that makes sense. But Kenji might feel silly for cheering you on, and you lose a chance to share something you love. The doubt gets to decide for you.",
     "next": "Catch Kenji later: “Actually, I said no because I was nervous. Is the sheet still up?”",
     "close": "Sometimes “I don’t care” really means “I’m scared.”"
    },
    {
     "id": "maybe",
     "kind": "mixed",
     "act": "think",
     "label": "Say, “Maybe. I’ll think about it,” and quietly hope the sign-up closes first",
     "impact": "You didn’t shut the idea down, and needing time is okay. But hoping it closes lets the doubt decide quietly. If the deadline passes, you might feel relieved for a day and then wish you had tried.",
     "next": "Give yourself a real deadline: “I’ll decide by Friday lunch, and I’ll tell Kenji my answer.”",
     "close": "Waiting it out is still a choice."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Kenji points to the art show sign-up sheet. “You should enter your comic! It’s so good.” You love making comics. But you picture yours next to the older kids’ paintings. Your stomach flips. “Mine is just doodles,” you think.",
     "ask": "Kenji holds out a pencil. What do you do?",
     "talk": "What do you love doing but feel shy about showing? Who could you show it to?",
     "choices": {
      "signup": {
       "label": "Write your name and say, “Okay. It’s scary, but I’ll try.”",
       "impact": "Saying it’s scary makes the feeling smaller. Your comic doesn’t have to be the best one there. It just has to be yours.",
       "next": "This week, pick your favorite page. Ask Kenji which part he likes best.",
       "close": "You don’t have to be the best to share your work."
      },
      "nah": {
       "label": "Say, “Nah, art shows are boring,” and walk away",
       "impact": "Saying it’s boring keeps you safe from feeling small. But Kenji may feel silly for cheering you on. And you miss a chance to share something you love.",
       "next": "Later, tell Kenji, “I said no because I was nervous. Can I still sign up?”",
       "close": "Sometimes “I don’t care” means “I’m scared.”"
      },
      "maybe": {
       "label": "Say, “Maybe,” and hope the sign-up ends first",
       "impact": "Needing time is okay. But hoping it ends lets your worry choose for you. You might feel glad for a day, then wish you had tried.",
       "next": "Pick a day to decide, like Friday. Then tell Kenji your answer.",
       "close": "Waiting it out is still a choice."
      }
     }
    },
    "early": {
     "place": "School hallway · before class",
     "text": "Kenji points to a paper. “Put your drawing in the art show!” You love to draw. But the big kids draw so well. You think, “Mine is not good enough.”",
     "ask": "Kenji has a pencil. What do you do?",
     "talk": "What do you love to make? Who do you show it to?",
     "choices": {
      "signup": {
       "label": "Write your name and say, “I’ll try!”",
       "impact": "You feel a little scared. You do it anyway. Your drawing goes up on the wall.",
       "next": "Pick your best drawing. Show it to Kenji.",
       "close": "Your drawing is worth sharing."
      },
      "nah": {
       "label": "Say, “No, art shows are boring,” and walk off",
       "impact": "You said boring, but you felt scared. Kenji feels sad. Your drawing stays home.",
       "next": "Tell Kenji, “I was scared. Can I still sign up?”",
       "close": "You can feel scared and still try."
      },
      "maybe": {
       "label": "Say, “Maybe later”",
       "impact": "You do not have to pick right now. But if you wait too long, it will be too late.",
       "next": "Pick a day to decide. Tell Kenji your answer.",
       "close": "Waiting is a choice too."
      }
     }
    }
   }
  },
  {
   "id": "confidence-chess",
   "title": "The chess club door",
   "place": "Public library · Wednesday after school",
   "text": "You’ve practiced chess at home for weeks, and today you finally came to the library’s chess club. Through the door, kids are already playing fast games. Ms. Lindqvist spots you and waves. Your feet feel stuck. “They’re all better than me,” you think.",
   "ask": "Ms. Lindqvist is waving you in. What do you do?",
   "alt": "In a library, a club leader waves you over while a kid at a table looks up curiously, and you stand with your arms hugged tight.",
   "talk": "When have you walked into a room where everyone seemed to know more than you? What helped?",
   "adult": "leader",
   "scene": {
    "bg": "library",
    "me": [
     "nervous",
     "hug"
    ],
    "them": [
     [
      "leader",
      "smile",
      "wave"
     ],
     [
      "k11",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "leave",
     "kind": "risky",
     "act": "walk",
     "label": "Pretend you were just looking for a book and head for the exit",
     "impact": "Feeling outmatched before you even sit down is really common. But leaving means you never find out that some of those kids started out just like you. Next week, walking through that door will probably feel even harder.",
     "next": "Come back next week a few minutes early, when it’s quieter, and tell Ms. Lindqvist, “I’m new and kind of nervous.”",
     "close": "Everyone in that room was new once."
    },
    {
     "id": "imnew",
     "kind": "strong",
     "act": "ask",
     "label": "Walk in and say, “Hi, I’m new. Is there anyone who’d play a slow game with me?”",
     "impact": "Saying you’re new sets things up honestly, so nobody expects you to play like an expert. Ms. Lindqvist can pair you with someone like Rafi, who enjoys teaching. You might lose, and you’ll learn something either way.",
     "next": "After your game, ask your partner, “What’s one thing I should practice?” and try it at home this week.",
     "close": "Being a beginner is how every good player started."
    },
    {
     "id": "watch",
     "kind": "mixed",
     "act": "silent",
     "to": 1,
     "label": "Go in, sit at the edge, and just watch the whole time without playing",
     "impact": "Walking in was the hardest part, and you did it. Watching can teach you a lot, too. But if you only watch, the thought that you’re not good enough never gets tested, and the club stays something you look at instead of join.",
     "next": "Before you leave, ask Ms. Lindqvist, “Can I play a game next week?” Then you have a plan.",
     "close": "Showing up counts. Joining in counts even more."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve practiced chess at home for weeks. Today you finally came to chess club at the library. Kids are already playing fast games. Ms. Lindqvist sees you and waves. Your feet feel stuck. “They’re all better than me,” you think.",
     "ask": "Ms. Lindqvist waves you in. What do you do?",
     "talk": "When did you walk into a new place where others knew more than you? What helped?",
     "choices": {
      "leave": {
       "label": "Pretend you were looking for a book and leave",
       "impact": "Feeling behind is really common. But if you leave, you never find out that others started just like you. Next week, walking in may feel harder.",
       "next": "Come back early next week. Tell Ms. Lindqvist, “I’m new and a bit nervous.”",
       "close": "Everyone in that room was new once."
      },
      "imnew": {
       "label": "Walk in and say, “Hi, I’m new. Can someone play a slow game with me?”",
       "impact": "Saying you’re new means nobody expects you to be an expert. Ms. Lindqvist can pair you with Rafi, who likes to teach. Win or lose, you learn.",
       "next": "After the game, ask, “What’s one thing I should practice?”",
       "close": "Every good player started as a beginner."
      },
      "watch": {
       "label": "Go in, sit at the side, and only watch",
       "impact": "Walking in was the hardest part, and you did it. Watching teaches you some things. But you never find out if you can play with them.",
       "next": "Before you go, ask Ms. Lindqvist, “Can I play a game next week?”",
       "close": "Showing up counts. Joining in counts more."
      }
     }
    },
    "early": {
     "text": "You like chess. Today is your first chess club at the library. The other kids play fast. Your feet feel stuck. You think, “They are better than me.”",
     "ask": "Ms. Lindqvist waves at you. What do you do?",
     "talk": "What new place did you go to? How did you feel?",
     "choices": {
      "leave": {
       "label": "Say, “I just want a book,” and go",
       "impact": "You feel scared, so you leave. But the other kids were new once too. Now you miss the fun.",
       "next": "Come back next week. Say, “Hi, I’m new.”",
       "close": "Everyone is new at first."
      },
      "imnew": {
       "label": "Go in and say, “Hi! I’m new.”",
       "impact": "Ms. Lindqvist smiles. Rafi says he will play with you. He shows you a new move.",
       "next": "Ask Rafi, “Can we play again next time?”",
       "close": "It is okay to be new."
      },
      "watch": {
       "label": "Go in and just watch",
       "impact": "You went in. That was brave. But you do not get to play.",
       "next": "Ask, “Can I play next time?”",
       "close": "Going in was a good start."
      }
     }
    }
   }
  },
  {
   "id": "confidence-ribbons",
   "title": "Your sister’s ribbons",
   "place": "Living room · Sunday evening",
   "text": "Mom hangs up another blue ribbon for your sister Amara, right next to her swim medals and spelling trophy. Everyone claps. You clap too, but inside you feel heavy. “She’s good at everything,” you think. “I’m not good at anything.”",
   "ask": "Later, Mom asks if you’re okay. What do you say?",
   "alt": "In a living room, Mom happily holds up a paper while your sister smiles beside her, and you stand quietly with your arms at your sides.",
   "talk": "Who do you sometimes compare yourself with? What is something you’re good at, or getting better at?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "sad",
     "down"
    ],
    "them": [
     [
      "mom",
      "happy",
      "hold",
      "paper"
     ],
     [
      "k1",
      "happy",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "fine",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “I’m fine,” and go to your room, thinking, “Nobody would notice anyway”",
     "impact": "Saying “fine” is easier than explaining a heavy feeling, and lots of people do it. But Mom can’t help with something she doesn’t know about. Alone in your room, the thought “I’m not good at anything” has nobody to argue with it.",
     "next": "Go find Mom later and try, “Actually, I wasn’t fine. Can we talk?”",
     "close": "Hard feelings get lighter when you share them."
    },
    {
     "id": "joke",
     "kind": "mixed",
     "act": "joke",
     "label": "Laugh and say, “Well, someone has to be the regular one in this family”",
     "impact": "A joke lets out a little of the feeling, and it’s a gentle way to hint at it. But Mom might just laugh along and miss what you meant. The real thought stays hidden, and it’s a harsh thing to believe about yourself.",
     "next": "Follow the joke with the true part: “I guess I feel kind of left behind sometimes.”",
     "close": "A joke can open the door. Honest words walk through it."
    },
    {
     "id": "truth",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Say, “Kind of. Sometimes I feel like Amara is good at everything and I’m not”",
     "impact": "Saying the real feeling lets Mom help, and she might remind you of strengths you’ve stopped noticing. It also turns a quiet, heavy thought into something you can look at together. Amara’s ribbons don’t take anything away from you.",
     "next": "Ask Mom to help you pick one thing you want to get better at, just for you and not to match Amara.",
     "close": "Your sister’s wins aren’t a measure of you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom hangs up another blue ribbon for your sister Amara. It goes next to her swim medals and spelling trophy. Everyone claps, and so do you. But inside you feel heavy. “She’s good at everything,” you think. “I’m not good at anything.”",
     "ask": "Later, Mom asks if you’re okay. What do you say?",
     "talk": "Who do you compare yourself with? What are you getting better at?",
     "choices": {
      "fine": {
       "label": "Say, “I’m fine,” and go to your room",
       "impact": "Saying “fine” is easier than explaining. But Mom can’t help if she doesn’t know. Alone, the unkind thought has nobody to argue with it.",
       "next": "Find Mom later. Say, “Actually, I wasn’t fine. Can we talk?”",
       "close": "Hard feelings get lighter when you share them."
      },
      "joke": {
       "label": "Laugh and say, “Well, someone has to be the normal one”",
       "impact": "A joke lets out a little of the feeling. But Mom might laugh and miss what you meant. The hard thought stays hidden.",
       "next": "Add the true part: “I feel kind of left out sometimes.”",
       "close": "A joke can hint. Words can explain."
      },
      "truth": {
       "label": "Say, “Sometimes I feel like Amara is good at everything and I’m not”",
       "impact": "Saying the real feeling lets Mom help. She might remind you of things you’re good at. Amara’s ribbons don’t take anything from you.",
       "next": "Ask Mom to help you pick one thing to work on, just for you.",
       "close": "Her wins don’t make you any less."
      }
     }
    },
    "early": {
     "text": "Mom hangs up a new ribbon for your sister Amara. Amara has lots of ribbons. Everyone claps. You feel sad inside. You think, “I am not good at anything.”",
     "ask": "Mom asks, “Are you okay?” What do you say?",
     "talk": "What is something you are good at?",
     "choices": {
      "fine": {
       "label": "Say, “I’m fine,” and go to your room",
       "impact": "It is hard to say sad things. But now Mom does not know. You stay sad by yourself.",
       "next": "Go find Mom. Say, “I was not fine.”",
       "close": "Sad feelings get smaller when you share."
      },
      "joke": {
       "label": "Laugh and say, “I don’t get ribbons.”",
       "impact": "Mom laughs too. She does not know you feel sad. The sad feeling stays.",
       "next": "Tell Mom, “I feel sad. I want to be good at things too.”",
       "close": "Say the true feeling."
      },
      "truth": {
       "label": "Say, “I feel like Amara is good at everything.”",
       "impact": "Mom gives you a hug. She tells you what you are good at. You feel better.",
       "next": "Pick one thing to practice, just for you.",
       "close": "You are good at things too."
      }
     }
    }
   }
  },
  {
   "id": "confidence-yet",
   "title": "Not a math person",
   "place": "Kitchen table · Thursday night",
   "text": "You’ve been stuck on the same fraction problem for ten minutes. You erase so hard the paper tears a little. Dad sets down a glass of water and asks how it’s going. Your throat feels tight. “I’m just not a math person,” you say, and you mean it.",
   "ask": "Dad pulls up a chair. What do you do next?",
   "alt": "In a kitchen, Dad sits at the table and talks kindly while you hold your head over your homework.",
   "talk": "What do you say to yourself when something is hard? How could you turn “I can’t” into something kinder?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "dad",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "yet",
     "kind": "strong",
     "act": "calm",
     "label": "Take a breath and say, “Okay, I don’t get it yet. Can you watch me do one?”",
     "impact": "Adding “yet” turns a fact about you into a step you’re on. Having Dad watch you work lets him see exactly where it slips, which helps more than explaining from scratch. Fractions usually click one small piece at a time.",
     "next": "When you finish one problem with Dad, try the next one alone and say each step out loud.",
     "close": "One small word, “yet,” changes what “I can’t” means."
    },
    {
     "id": "doit",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Let Dad work the problem out for you, then copy what he did",
     "impact": "Accepting help is a good move, and the page gets finished. But watching Dad solve it isn’t the same as solving it, so tomorrow’s problems might feel just as stuck. The thought “I’m not a math person” never gets proven wrong.",
     "next": "Ask Dad to do only the first step, then take the pencil back: “Let me try the rest.”",
     "close": "Help works best when your hand stays on the pencil."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "label": "Shove the paper away and say, “I’m done. I’ll never get this.”",
     "impact": "After ten stuck minutes, wanting to quit is very human. But saying “never” tells your brain to stop trying, and the homework is still due tomorrow. Dad might also feel shut out when he only wanted to help.",
     "next": "Take a five-minute break, get some water, then come back and say, “Okay, I’ll try one with you.”",
     "close": "A hard problem says nothing about how smart you are."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve been stuck on the same fraction problem for ten minutes. You erase so hard the paper tears. Dad asks how it’s going. Your throat feels tight. “I’m just bad at math,” you say, and you mean it.",
     "ask": "Dad sits down next to you. What do you do?",
     "talk": "What do you tell yourself when something is hard? What could you say instead?",
     "choices": {
      "yet": {
       "label": "Take a breath and say, “I don’t get it yet. Can you watch me try one?”",
       "impact": "Adding “yet” means you are still learning. If Dad watches, he can see where you get stuck. Fractions usually make sense one small step at a time.",
       "next": "After one problem with Dad, try the next one by yourself.",
       "close": "One little word, “yet,” can change how you feel."
      },
      "doit": {
       "label": "Let Dad do the problem, then copy what he wrote",
       "impact": "Getting help is good, and the page gets done. But watching isn’t the same as doing. Tomorrow’s problems may feel just as hard.",
       "next": "Ask Dad to do only the first step. Then say, “Let me try the rest.”",
       "close": "Help works best when you hold the pencil."
      },
      "quit": {
       "label": "Push the paper away and say, “I’ll never get this!”",
       "impact": "Wanting to quit after ten minutes makes sense. But saying “never” tells your brain to stop trying. And the homework is still due tomorrow.",
       "next": "Take a short break and get some water. Then say, “Okay, let’s try one together.”",
       "close": "A hard problem doesn’t mean you’re not smart."
      }
     }
    },
    "early": {
     "title": "Stuck on adding",
     "text": "You are doing adding homework. One problem is hard. You erase and erase. Dad asks, “How is it going?” You say, “I’m bad at math.”",
     "ask": "Dad sits down. What do you do?",
     "talk": "What do you say to yourself when something is hard?",
     "choices": {
      "yet": {
       "label": "Say, “I don’t get it yet. Can you help?”",
       "impact": "Dad shows you how to count on your fingers. You try it. Now it makes sense.",
       "next": "Try the next one all by yourself.",
       "close": "Say “not yet.” You are still learning."
      },
      "doit": {
       "label": "Let Dad do it for you",
       "impact": "Now the page is done. But you did not learn how. The next one is still hard.",
       "next": "Say, “Show me one. I’ll do the next.”",
       "close": "You learn by trying."
      },
      "quit": {
       "label": "Push the paper away and say, “I can’t!”",
       "impact": "You feel mad and stuck. That is okay. But you stop trying, so it stays hard.",
       "next": "Get a drink of water. Then try one with Dad.",
       "close": "Hard does not mean you can’t."
      }
     }
    }
   }
  },
  {
   "id": "confidence-fox",
   "title": "Why did they pick me?",
   "place": "Community center · first rehearsal",
   "text": "Your name is on the cast list next to the lead part, the fox. Mr. Delacroix grins. “Your audition was the best one we saw.” Leila, who wanted the part too, says, “Congrats.” Instead of feeling happy, you think, “They must have made a mistake.”",
   "ask": "Everyone is looking at you. What do you say?",
   "alt": "In a community center, a director smiles and talks while another kid smiles and holds a script, and you stand with your hand on your chin.",
   "talk": "What do you think when good news happens to you? Is it easier to believe the kind things or the unkind things people say about you?",
   "adult": "leader",
   "scene": {
    "bg": "plain",
    "me": [
     "confused",
     "chin"
    ],
    "them": [
     [
      "leader",
      "happy",
      "half"
     ],
     [
      "k6",
      "smile",
      "hold",
      "paper"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "shrink",
     "kind": "mixed",
     "act": "share",
     "to": 1,
     "label": "Say, “Leila would be way better at it. Maybe she should have it”",
     "impact": "Thinking of Leila is generous, and it shows you care about her feelings. But Mr. Delacroix chose you on purpose, and pushing the part away tells everyone you don’t trust his choice or yourself. It can also put Leila in an awkward spot.",
     "next": "Try again: “Sorry, I was just surprised. Thank you. Leila, I’d love your help running lines.”",
     "close": "Being chosen isn’t a mistake to fix."
    },
    {
     "id": "thankyou",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Thank you. I’m surprised, but I’m really excited to try”",
     "impact": "Saying thanks lets the good news in, and naming your surprise is honest. You don’t have to feel ready to accept a chance. Mr. Delacroix saw something in your audition, and rehearsals are where you get to grow into the part.",
     "next": "When the “mistake” thought shows up, answer it with a fact: “I auditioned, and they picked me.” Then go learn your first scene.",
     "close": "You can feel unsure and still say yes."
    },
    {
     "id": "doom",
     "kind": "risky",
     "act": "worry",
     "label": "Say, “I’m going to ruin the whole play,” and stare at the floor",
     "impact": "Expecting the worst can feel like a way to protect yourself from being let down. But Mr. Delacroix might wonder if you even want the part, and Leila hears the role she hoped for treated like a burden. It also gives the doubt a head start.",
     "next": "Turn it around: “Sorry, I’m just nervous. Thank you for picking me. I’m going to work hard.”",
     "close": "Nerves aren’t proof that you don’t belong."
    }
   ],
   "levels": {
    "upper": {
     "text": "The cast list is up, and your name is next to the lead part, the fox. Mr. Delacroix grins. “Your audition was the best one!” Leila wanted the part too. She says, “Congrats.” But instead of feeling happy, you think, “They made a mistake.”",
     "ask": "Everyone is looking at you. What do you say?",
     "talk": "When good things happen to you, do you believe them? Why or why not?",
     "choices": {
      "shrink": {
       "label": "Say, “Leila would be better. Maybe she should have it”",
       "impact": "Thinking about Leila is kind. But Mr. Delacroix picked you on purpose. Pushing the part away can make things awkward for Leila too.",
       "next": "Try again: “Sorry, I was surprised. Thank you! Leila, will you help me practice?”",
       "close": "Being picked is not a mistake to fix."
      },
      "thankyou": {
       "label": "Say, “Thank you! I’m surprised, but I’m excited to try”",
       "impact": "Saying thanks lets the good news in. Saying you’re surprised is honest. You don’t have to feel ready to say yes to a chance.",
       "next": "When the “mistake” thought shows up, tell yourself, “I tried out, and they picked me.”",
       "close": "You can feel unsure and still say yes."
      },
      "doom": {
       "label": "Say, “I’m going to ruin the whole play,” and look at the floor",
       "impact": "Expecting the worst can feel safer. But Mr. Delacroix may wonder if you want the part. And Leila hears the part she wanted treated like a chore.",
       "next": "Try again: “Sorry, I’m nervous. Thank you for picking me.”",
       "close": "Feeling nervous doesn’t mean you don’t belong."
      }
     }
    },
    "early": {
     "text": "You get to be the fox in the play! Mr. Delacroix says, “You did a great job trying out.” Leila wanted to be the fox too. You think, “They picked wrong.”",
     "ask": "What do you say?",
     "talk": "How do you feel when something good happens?",
     "choices": {
      "shrink": {
       "label": "Say, “Leila should be the fox, not me.”",
       "impact": "That is kind to Leila. But Mr. Delacroix picked you. He thinks you will do well.",
       "next": "Say, “Thank you! Leila, can you help me practice?”",
       "close": "You were picked for a reason."
      },
      "thankyou": {
       "label": "Say, “Thank you! I will try my best.”",
       "impact": "Mr. Delacroix smiles. You feel happy and a little scared. That is okay.",
       "next": "Practice your fox lines at home.",
       "close": "You can feel scared and still say yes."
      },
      "doom": {
       "label": "Say, “I will mess it up.”",
       "impact": "You feel scared, and that is okay. But saying it makes you feel worse. You have not even tried yet.",
       "next": "Say, “I feel scared. But I will practice.”",
       "close": "Scared does not mean you can’t."
      }
     }
    }
   }
  }
 ]
});
