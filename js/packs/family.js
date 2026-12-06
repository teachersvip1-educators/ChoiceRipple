/* ChoiceLabs — Family and siblings (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js family */
CRData.pack({
 "topic": "family",
 "scenarios": [
  {
   "id": "family-desk",
   "title": "Her stuff, your desk",
   "place": "Shared bedroom · school night",
   "text": "You walk into the room you share with your sister Noor. Her beads, markers and half-made bracelets cover your desk again, for the third time this week. Noor is at practice until six, and you have math to start. Your jaw goes tight.",
   "ask": "Her things are all over your space. What do you do?",
   "alt": "In a bedroom in the evening, you stand by yourself with your arms crossed, annoyed, under a small storm cloud.",
   "talk": "What is hard about sharing a space at home? What agreement would make it easier for everyone who shares it?",
   "scene": {
    "bg": "room",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "sweep",
     "kind": "risky",
     "act": "grab",
     "label": "Sweep it all onto her bed in one big pile",
     "impact": "Being fed up the third time makes sense, and you do need your desk. But beads spill and bracelets tangle, so Noor may come home to ruined work. Then the argument is about what you did, not about the desk.",
     "next": "Tell her before she finds it: “I was mad and I dumped your stuff. I’m sorry. I’ll help you sort it. Can we talk about the desk?”",
     "close": "A fair point gets lost when it shows up as a mess."
    },
    {
     "id": "stack",
     "kind": "mixed",
     "act": "silent",
     "label": "Stack it neatly on her shelf again and say nothing",
     "impact": "You treated her things with care, and you get your desk back tonight. But Noor never learns that it bothers you, so it will probably keep happening. Quietly cleaning up after someone can slowly turn into resentment.",
     "next": "Keep the careful part and add words. When she gets home, say, “I moved your bracelet stuff. I need the desk clear on school nights.”",
     "close": "People can’t fix what they don’t know about."
    },
    {
     "id": "talk",
     "kind": "strong",
     "act": "calm",
     "label": "Move it to her shelf with care, then talk to her when she’s home",
     "impact": "Her bracelets stay safe, so she has no reason to feel attacked. When you say what you need in a calm voice, she can actually hear it. A clear ask gives the two of you something to agree on.",
     "next": "Try, “Noor, I need the desk clear on school nights. Where could your bracelet stuff live instead?” Then help her find a spot.",
     "close": "Say what you need, and take care of what’s hers."
    }
   ],
   "levels": {
    "upper": {
     "text": "You walk into the room you share with your sister Noor. Her beads and markers cover your desk again. It is the third time this week. Noor is at practice, and you have math to do. Your jaw feels tight.",
     "ask": "Her things are all over your desk. What do you do?",
     "talk": "What is hard about sharing a space at home? What would make it easier?",
     "choices": {
      "sweep": {
       "label": "Sweep it all onto her bed in a big pile",
       "impact": "You need your desk, and you are fed up. But beads can spill and bracelets can tangle. Then Noor is upset about her things, and nobody talks about the desk.",
       "next": "Tell her before she finds it. “I was mad and I dumped your stuff. I’m sorry. I’ll help you sort it.”",
       "close": "A fair point gets lost in a mess."
      },
      "stack": {
       "label": "Stack it neatly on her shelf and say nothing",
       "impact": "You were careful with her things, and you get your desk back. But Noor never finds out it bothers you. So it will probably happen again.",
       "next": "Add words when she gets home. “I moved your beads. I need the desk clear on school nights.”",
       "close": "People can’t fix what they don’t know about."
      },
      "talk": {
       "label": "Move it with care, then talk to her when she’s home",
       "impact": "Her things stay safe, so she has no reason to get mad. When you ask in a calm voice, she can listen. Now you two can make a plan.",
       "next": "Try, “Noor, I need the desk clear on school nights. Where else could your beads go?” Then help her find a spot.",
       "close": "Say what you need. Take care of what’s hers."
      }
     }
    },
    "early": {
     "text": "You share a room with your sister Noor. Her beads are all over your desk again. Noor is not home. You want to draw at your desk. You feel mad.",
     "ask": "Her beads are on your desk. What do you do?",
     "talk": "What is hard about sharing a room or a table?",
     "choices": {
      "sweep": {
       "label": "Push all her beads onto her bed",
       "impact": "You are mad, and you need your desk. But the beads spill and get mixed up. Noor feels sad about her beads.",
       "next": "Say, “I was mad. I’m sorry. I will help you sort them.”",
       "close": "Mad hands can make a new mess."
      },
      "stack": {
       "label": "Put her beads away and say nothing",
       "impact": "You are careful with her beads. That is kind. But Noor does not know you are upset.",
       "next": "Tell her, “I need my desk. Please keep your beads off it.”",
       "close": "Use your words so she knows."
      },
      "talk": {
       "label": "Move her beads gently, then talk to her",
       "impact": "Her beads stay safe. You tell her what you need. Now she can help fix it.",
       "next": "Say, “Noor, I need my desk. Where can your beads go?”",
       "close": "Be gentle. Then say what you need."
      }
     }
    }
   }
  },
  {
   "id": "family-tagalong",
   "title": "Little brother wants in",
   "place": "Driveway · Saturday afternoon",
   "text": "Your friend Oskar is finally over, and the two of you are in the middle of a one-on-one basketball game in the driveway. Your little brother Tevita runs out for the fourth time. “Can I play now?” Oskar sighs and looks at you. Your shoulders tense up.",
   "ask": "Tevita is waiting, and so is Oskar. What do you do?",
   "alt": "On a driveway by a brick wall, you hold a ball while your little brother pleads with his hands together and your friend waits with his arms crossed.",
   "talk": "When has a younger child wanted to join you and your friends? How could you be fair to them and still have time of your own?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "hold",
     "ball"
    ],
    "them": [
     [
      "k9",
      "plead",
      "together"
     ],
     [
      "k4",
      "annoyed",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "deal",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Say, “You’re in for this game, Tevita. Then Oskar and I get the court until four”",
     "impact": "Tevita gets a real turn instead of another no, so he has less reason to keep asking. Oskar hears that your time with him matters too. A clear plan with an end to it is easier for a little kid to accept than “later.”",
     "next": "Stick to both halves of the deal. Give Tevita a fair game, and when it ends say, “That was fun. Now it’s our turn, like we said.”",
     "close": "Including someone and keeping time for yourself can both fit."
    },
    {
     "id": "goaway",
     "kind": "risky",
     "act": "yell",
     "to": 0,
     "label": "Snap, “Go away, Tevita! Nobody wants you out here”",
     "impact": "Wanting time alone with your friend is fair, and four asks would wear on anyone. But those words tell Tevita more than “not now.” He may go inside hurt or come back louder, and the afternoon gets tense for all three of you.",
     "next": "Find him and repair it: “I shouldn’t have said nobody wants you. I wanted time with Oskar. Want to shoot around with me after he leaves?”",
     "close": "“Not right now” and “not wanted” are very different messages."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Mutter, “Fine, whatever,” and let him play the rest of the afternoon",
     "impact": "Letting him in is generous, and it stops the asking. But you gave up your whole visit with Oskar without saying what you needed. If you spend the afternoon annoyed, Tevita will feel it, and nobody really has fun.",
     "next": "Give your yes a limit: “You can play two games with us. Then Oskar and I are going to play on our own for a while.”",
     "close": "A yes with a limit is kinder than a grumpy yes."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Oskar is over, and you two are playing basketball in the driveway. Your little brother Tevita runs out again. “Can I play now?” It is the fourth time he has asked. Oskar sighs and looks at you.",
     "ask": "Tevita is waiting, and so is Oskar. What do you do?",
     "talk": "When has a younger kid wanted to join you and your friends? What did you do?",
     "choices": {
      "deal": {
       "label": "Say, “Play this game with us. Then Oskar and I get the court”",
       "impact": "Tevita gets a real turn, not another no. Oskar hears that your time with him matters too. A clear plan is easier for a little kid than “later.”",
       "next": "Keep both parts of the deal. When the game ends, say, “That was fun. Now it’s our turn, like we said.”",
       "close": "You can include him and still have your time."
      },
      "goaway": {
       "label": "Snap, “Go away, Tevita! Nobody wants you here”",
       "impact": "You want time with your friend, and that is fair. But those words say more than “not now.” Tevita may go inside hurt, or come back even louder.",
       "next": "Go find him. “I shouldn’t have said that. I wanted time with Oskar. Want to play after he leaves?”",
       "close": "“Not now” is very different from “not wanted.”"
      },
      "fine": {
       "label": "Mutter, “Fine, whatever,” and let him play all day",
       "impact": "Letting him play is kind, and the asking stops. But you gave up your whole visit with Oskar. If you stay grumpy, Tevita will feel it.",
       "next": "Give it a limit. “You can play two games with us. Then Oskar and I play on our own.”",
       "close": "A yes with a limit beats a grumpy yes."
      }
     }
    },
    "early": {
     "text": "Your friend Oskar is at your house. You two are playing ball outside. Your little brother Tevita runs out. “Can I play too?” He has asked four times.",
     "ask": "Tevita wants to play. What do you do?",
     "talk": "When did a little kid want to play with you?",
     "choices": {
      "deal": {
       "label": "Say, “Play one game. Then it’s our turn.”",
       "impact": "Tevita gets a turn. He feels happy. Then you and Oskar get your time too.",
       "next": "After the game, say, “That was fun. Now it’s our turn.”",
       "close": "A turn for him. A turn for you."
      },
      "goaway": {
       "label": "Yell, “Go away! Nobody wants you!”",
       "impact": "You want time with your friend. That is okay. But those words hurt, and Tevita feels sad.",
       "next": "Say, “I’m sorry I yelled. Want to play later?”",
       "close": "“Not now” is kinder than “go away.”"
      },
      "fine": {
       "label": "Say, “Fine,” and stay grumpy all day",
       "impact": "It is kind to let him play. But you feel grumpy the whole time. Then no one has much fun.",
       "next": "Say, “You can play two games. Then it’s our turn.”",
       "close": "Say yes, and make a plan."
      }
     }
    }
   }
  },
  {
   "id": "family-bedtime",
   "title": "He gets to stay up",
   "place": "Living room · Friday, 9 p.m.",
   "text": "It’s nine on Friday night, and Mom says it’s time for you to head up. Your brother Mateo, who is fifteen, stays on the couch with the popcorn because his bedtime is ten thirty. He doesn’t even look up. “It’s not fair,” you think, and your stomach knots.",
   "ask": "Mom is waiting by the stairs. What do you do?",
   "alt": "In a living room, Mom talks to you kindly with one hand out while your older brother stands nearby looking relaxed, and you cross your arms.",
   "talk": "Which rule at home feels different for you than for a brother, sister or cousin? What do you think the reason for it is?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "mom",
      "caring",
      "half"
     ],
     [
      "k11",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "walk",
     "to": 0,
     "label": "Go up without a word and thump every stair on the way",
     "impact": "You did follow the rule, and that counts. But stomping says “I’m mad” without saying why, so Mom can only guess. The unfair feeling goes to bed with you, and nothing about next Friday changes.",
     "next": "Tomorrow, turn the stomp into a sentence: “I felt left out last night. Can we talk about my bedtime on weekends?”",
     "close": "Feelings change more when they’re said than when they’re stomped."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask, “What would I need to show you to earn a later Friday bedtime?”",
     "impact": "This treats the rule as something with a reason, which is how Mom sees it. She can tell you what she’s looking for, like getting up on time without a fight. You may not get a yes tonight, but you’ve started a real conversation.",
     "next": "Whatever she says, go up tonight without arguing. Following through is the best proof that you’re ready for more.",
     "close": "Fair doesn’t always mean the same. It can mean what fits each person."
    },
    {
     "id": "argue",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Say, “You always let Mateo do everything!” and stay on the couch",
     "impact": "Watching him stay up stings, and it’s natural to compare. But “always” and “everything” can make Mom feel blamed, and refusing to move turns it into a standoff. She may hold the line even harder.",
     "next": "Reset it: “Sorry, that came out wrong. I’m going up. Can we talk tomorrow about what it would take to stay up later on Fridays?”",
     "close": "Showing you’re ready works better than arguing that you are."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s nine on Friday night. Mom says it’s your bedtime. Your big brother Mateo stays on the couch with the popcorn. He is fifteen, and his bedtime is later. “It’s not fair,” you think. Your stomach feels tight.",
     "ask": "Mom is waiting by the stairs. What do you do?",
     "talk": "Which rule at home is different for you than for someone else? Why might that be?",
     "choices": {
      "sulk": {
       "label": "Go up without a word and stomp on every stair",
       "impact": "You followed the rule, and that counts. But stomping says “I’m mad” without saying why. Mom can only guess, and next Friday will be the same.",
       "next": "Tomorrow, use words. “I felt left out last night. Can we talk about my bedtime on weekends?”",
       "close": "Feelings change more when you say them."
      },
      "ask": {
       "label": "Ask, “What can I do to earn a later bedtime on Fridays?”",
       "impact": "Mom has a reason for the rule. Now she can tell you what she is looking for. You may not get a yes tonight, but you started a real talk.",
       "next": "Go up tonight without a fuss. Doing that shows you are ready for more.",
       "close": "Fair doesn’t always mean the same."
      },
      "argue": {
       "label": "Say, “You always let Mateo do everything!” and stay put",
       "impact": "Watching him stay up stings. But “always” and “everything” can make Mom feel blamed. She may hold the rule even tighter.",
       "next": "Start over. “Sorry, that came out wrong. I’m going up. Can we talk about Fridays tomorrow?”",
       "close": "Showing you’re ready beats arguing about it."
      }
     }
    },
    "early": {
     "text": "It is bedtime. Mom says, “Time to go up.” Your big brother Mateo gets to stay up. He is older. You think, “That’s not fair!”",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What rule is different for big kids at your house?",
     "choices": {
      "sulk": {
       "label": "Go up and stomp on the stairs",
       "impact": "You go to bed. That is good. But Mom does not know why you are mad.",
       "next": "Tomorrow say, “I felt sad when Mateo stayed up.”",
       "close": "Words work better than stomps."
      },
      "ask": {
       "label": "Ask, “When can I stay up later?”",
       "impact": "Mom can tell you why. She can tell you when. Now you know what to wait for.",
       "next": "Then go up to bed without a fuss.",
       "close": "Mateo had an early bedtime once too."
      },
      "argue": {
       "label": "Yell, “Mateo gets everything!” and stay put",
       "impact": "It is hard to watch him stay up. But yelling makes Mom upset. Bedtime gets harder for everyone.",
       "next": "Say, “Sorry I yelled. I’m going up now.”",
       "close": "Fair is not always the same."
      }
     }
    }
   }
  },
  {
   "id": "family-mess",
   "title": "Half of the mess",
   "place": "Living room · before dinner",
   "text": "Couch cushions and popcorn cover the floor from the fort you built with your little sister Anya. You’ve just stepped into the hall when Dad comes in. “Anya, clean this up before dinner.” He hasn’t seen you. Anya looks your way, and your feet stop.",
   "ask": "Dad thinks it was only Anya. What do you do?",
   "alt": "In a living room, Dad points firmly at the floor while your little sister looks sad, and you rub the back of your neck.",
   "talk": "Has someone at home ever been blamed for something you were part of? What makes it hard to speak up in that moment?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "dad",
      "firm",
      "point"
     ],
     [
      "k3",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "slip",
     "kind": "risky",
     "act": "walk",
     "to": 1,
     "label": "Keep walking to your room before Dad sees you",
     "impact": "Nobody wants a chore right before dinner, and Dad didn’t ask you. But Anya knows you built that fort too. Leaving her with the whole job and the whole blame tells her you’ll let her take the fall when it’s easy.",
     "next": "Turn around while there’s still a mess to share. “Dad, I built it too. I’ll help.” If it’s done already, tell Anya you’re sorry and take her next cleanup.",
     "close": "Fair still counts when unfair would work in your favor."
    },
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "to": 0,
     "label": "Say, “Dad, I built half of that. I’ll clean up with her”",
     "impact": "The blame lands where it belongs, on both of you, and the job takes half as long. Anya sees that you won’t leave her stuck. Dad learns he can count on you to be straight with him, even when staying quiet was easy.",
     "next": "Split it so it’s really half: “You grab the cushions, I’ll get the popcorn.” Next time you build a fort, agree on the cleanup first.",
     "close": "Owning your half is how a sister learns to trust you."
    },
    {
     "id": "sneak",
     "kind": "mixed",
     "act": "help",
     "to": 1,
     "label": "Wait until Dad leaves, then slip back and help her pick up",
     "impact": "Helping is real, and Anya won’t be stuck doing it all. But Dad still thinks the mess was only hers. She carries the blame while you carry cushions, and that part isn’t even yet.",
     "next": "Finish the job by fixing the story. “Dad, the fort was both of us. I should have said so when you came in.”",
     "close": "Sharing the work is good. Sharing the blame makes it fair."
    }
   ],
   "levels": {
    "upper": {
     "text": "Couch cushions and popcorn cover the floor from the fort you and your little sister Anya built. You have just stepped into the hall when Dad comes in. “Anya, clean this up before dinner.” He doesn’t see you. Anya looks your way.",
     "ask": "Dad thinks it was only Anya. What do you do?",
     "talk": "Has someone been blamed for something you helped do? What did you do?",
     "choices": {
      "slip": {
       "label": "Keep walking to your room before Dad sees you",
       "impact": "Nobody wants to clean up before dinner. But Anya knows you built the fort too. Now she has the whole job and all the blame.",
       "next": "Turn around. “Dad, I built it too. I’ll help.” If it’s too late, tell Anya you’re sorry.",
       "close": "Be fair even when unfair would help you."
      },
      "own": {
       "label": "Say, “Dad, I built half of that. I’ll help clean up”",
       "impact": "Now the blame is shared, and the job goes twice as fast. Anya sees you won’t leave her stuck. Dad sees you tell the truth.",
       "next": "Split the job. “You get the cushions, and I’ll get the popcorn.”",
       "close": "Owning your half helps your sister trust you."
      },
      "sneak": {
       "label": "Wait until Dad leaves, then come back and help",
       "impact": "Helping is good, and Anya isn’t stuck alone. But Dad still thinks the mess was only hers. She still has all the blame.",
       "next": "Fix the story too. “Dad, the fort was both of us. I should have said so.”",
       "close": "Share the work, and share the blame."
      }
     }
    },
    "early": {
     "text": "You and your sister Anya made a fort. Pillows and popcorn are all over. Dad comes in. “Anya, clean this up!” He does not see you. Anya looks at you.",
     "ask": "Dad thinks only Anya did it. What do you do?",
     "talk": "Did someone get blamed for a thing you did too?",
     "choices": {
      "slip": {
       "label": "Sneak away to your room",
       "impact": "You do not want to clean up. But you made the fort too. Now Anya has to do it all.",
       "next": "Go back. Say, “I made it too. I will help.”",
       "close": "It is not fair to leave her."
      },
      "own": {
       "label": "Say, “Dad, I made it too. I’ll help.”",
       "impact": "Now you both clean up. It goes fast. Anya is glad you told the truth.",
       "next": "Say, “You get the pillows. I’ll get the popcorn.”",
       "close": "You made it together. Clean it together."
      },
      "sneak": {
       "label": "Wait for Dad to go, then help",
       "impact": "Helping is kind. But Dad still thinks Anya made the mess alone. That is not fair to her.",
       "next": "Tell Dad, “I made the fort too.”",
       "close": "Help her, and tell the truth too."
      }
     }
    }
   }
  },
  {
   "id": "family-incharge",
   "title": "Camila’s in charge",
   "place": "Kitchen · Mom’s late shift",
   "text": "Mom works late on Thursdays, so your older sister Camila is in charge. You’re having a snack in the kitchen with your music up loud when she walks in. “Turn it down and start your homework. Mom said by seven.” She sounds bossy, and your face gets hot.",
   "ask": "Camila is standing there, waiting. What do you do?",
   "alt": "In a kitchen at home, your older sister stands with her hands on her hips, looking bossy, while you cross your arms.",
   "talk": "Who is in charge at home when a parent is out? What makes it easy or hard to listen to that person?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k10",
      "bossy",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "notmom",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “You’re not my mom,” and turn the music up",
     "impact": "Taking orders from a sister feels different than hearing them from Mom, so the urge to push back is real. But Camila didn’t invent the rule, and she has to answer for it. She may get louder or call Mom, and the evening turns into a fight.",
     "next": "Turn it down and say, “Sorry. I know Mom put you in charge.” If her tone bugs you, bring that up with Mom later, not in the middle of it.",
     "close": "The message can be right even when the messenger annoys you."
    },
    {
     "id": "text",
     "kind": "mixed",
     "act": "phone",
     "label": "Start your homework, but text Mom, “Camila is being so bossy”",
     "impact": "You did what was asked, which is the main thing. But Mom is at work and can’t sort out a tone of voice from there. The text may worry her or make Camila feel told on, and the two of you still haven’t talked.",
     "next": "Save it for when Mom is home, or tell Camila yourself: “I’ll do it. It’s easier to hear when you ask instead of order.”",
     "close": "Some things can wait for the right time and the right person."
    },
    {
     "id": "okay",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Okay. Can I finish this song first? Then I’ll start”",
     "impact": "You respect that Camila is in charge tonight, and you still ask for one small thing in a fair way. That is easy for her to say yes to. Working with her also means a good report for Mom, and next Thursday may go smoother.",
     "next": "When the song ends, start without being asked again. If something about Thursdays feels unfair, tell Mom calmly on the weekend.",
     "close": "Cooperating isn’t losing. It’s how a busy family gets through the night."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom works late on Thursdays, so your big sister Camila is in charge. You are playing your music loud when she walks in. “Turn it down and start your homework. Mom said by seven.” She sounds bossy. Your face gets hot.",
     "ask": "Camila is standing there, waiting. What do you do?",
     "talk": "Who is in charge when a parent is out? Is it easy or hard to listen to them?",
     "choices": {
      "notmom": {
       "label": "Say, “You’re not my mom,” and turn the music up",
       "impact": "It is hard to take orders from a sister. But Camila didn’t make the rule. Mom did. Camila may get louder or call Mom, and the night turns into a fight.",
       "next": "Turn it down and say, “Sorry. I know Mom put you in charge.” Tell Mom later if her tone bugs you.",
       "close": "The rule can be right even if the tone bugs you."
      },
      "text": {
       "label": "Start your homework, but text Mom, “Camila is so bossy”",
       "impact": "You did what was asked, and that matters most. But Mom is at work and can’t fix it from there. Camila may feel told on.",
       "next": "Wait until Mom is home. Or tell Camila, “I’ll do it. It’s easier when you ask nicely.”",
       "close": "Some things can wait for the right time."
      },
      "okay": {
       "label": "Say, “Okay. Can I finish this song first?”",
       "impact": "You show Camila you know she is in charge tonight. You also ask for one small thing in a fair way. That is easy for her to say yes to.",
       "next": "When the song ends, start your homework without being asked again.",
       "close": "Working together makes the night go better."
      }
     }
    },
    "early": {
     "text": "Mom is at work. Your big sister Camila is in charge. Your music is loud. Camila says, “Turn it down. It’s time for pajamas. Mom said so.” You feel mad.",
     "ask": "Camila is waiting. What do you do?",
     "talk": "Who is in charge when your grown-up is out?",
     "choices": {
      "notmom": {
       "label": "Say, “You’re not my mom!”",
       "impact": "It is hard when a sister tells you what to do. But Mom put Camila in charge. Now there is a fight.",
       "next": "Say, “Sorry. I know Mom put you in charge.”",
       "close": "Mom’s rule is still Mom’s rule."
      },
      "text": {
       "label": "Do it, then call Mom to tell on her",
       "impact": "You did what Camila said. That is good. But Mom is busy at work, and Camila feels sad.",
       "next": "Wait for Mom to come home. Then tell her how you feel.",
       "close": "Some things can wait for Mom."
      },
      "okay": {
       "label": "Say, “Okay. Can I finish this song?”",
       "impact": "Camila sees you are listening. You asked in a nice way. She can say yes.",
       "next": "When the song ends, go put on your pajamas.",
       "close": "Listening helps the whole night."
      }
     }
    }
   }
  },
  {
   "id": "family-six",
   "title": "Home by six",
   "place": "Park · ten minutes to six",
   "text": "The game at the park is tied, and your family’s rule is home by six for dinner. Your watch says 5:50. “Don’t leave now,” Kwame groans, and Lani holds the ball out to you. “Next point wins.” Your heart is pounding.",
   "ask": "It’s a ten-minute walk home. What do you do?",
   "alt": "At a park in the evening, one friend pleads with his hands together and another holds out a ball to you with a smile while you rub your neck.",
   "talk": "Which family rule is hardest to keep when you’re with friends? What could you say that keeps the rule and the friendship?",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k5",
      "plead",
      "together"
     ],
     [
      "k12",
      "smile",
      "offer",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "go",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Say, “I’ve got to be home by six. Same time tomorrow?” and head out",
     "impact": "Leaving a tied game is hard, and your friends may groan for a second. But you gave them a plan for tomorrow, so nobody feels ditched. At home, walking in on time makes the next yes easier to get.",
     "next": "If six keeps ending your games early, ask at home on a calm day: “Could I stay until 6:15 on Fridays if I check with you first?”",
     "close": "Keeping your word at home is what earns you more room."
    },
    {
     "id": "onemore",
     "kind": "mixed",
     "act": "calm",
     "to": 0,
     "label": "Say, “One more point, then I’m gone,” and play it out",
     "impact": "Setting a limit with your friends takes some nerve, and you mean it. But one point can take a while, and you still walk in late without anyone at home knowing why. You bent the rule on your own instead of asking.",
     "next": "If you want more time, ask before it runs out. Call home and say, “The game is tied. Can I have ten more minutes?” Then go with the answer.",
     "close": "Asking first is what keeps the trust."
    },
    {
     "id": "stay",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Take the ball and keep playing. You can explain when you get home",
     "impact": "It’s a great game, and nobody wants to be the one who ends it. But dinner is waiting, and no one at home knows why you’re late. Worry can turn into frustration fast, and the next yes to the park may come slower.",
     "next": "Head home now and own it at the door: “I stayed for the end of the game, and I should have come home. I’m sorry I made you wait.”",
     "close": "A few more minutes of fun can cost a lot of trust."
    }
   ],
   "levels": {
    "upper": {
     "text": "The game at the park is tied. Your family’s rule is home by six for dinner, and it is 5:50. “Don’t leave now,” Kwame groans. Lani holds out the ball. “Next point wins. Come on!” Your heart is pounding.",
     "ask": "It’s a ten-minute walk home. What do you do?",
     "talk": "Which family rule is hard to keep when you are with friends? What could you say?",
     "choices": {
      "go": {
       "label": "Say, “I have to be home by six. Same time tomorrow?”",
       "impact": "Leaving a tied game is hard, and your friends may groan. But you gave them a plan for tomorrow. At home, being on time makes the next yes easier.",
       "next": "If six feels too early, ask at home on a calm day. “Could I stay until 6:15 on Fridays?”",
       "close": "Keeping your word at home earns you more room."
      },
      "onemore": {
       "label": "Say, “One more point, then I’m gone,” and play it",
       "impact": "It takes nerve to set a limit with friends. But one point can take a while. You still get home late, and you changed the rule without asking.",
       "next": "Ask before time is up. “The game is tied. Can I have ten more minutes?” Then go with the answer.",
       "close": "Asking first keeps the trust."
      },
      "stay": {
       "label": "Take the ball and keep playing. You can explain later",
       "impact": "It’s a great game, and nobody wants to end it. But dinner is waiting, and nobody knows why you are late. Your family may worry, then get upset.",
       "next": "Go home now and say, “I stayed for the game. I should have come home. I’m sorry you had to wait.”",
       "close": "A few more minutes can cost a lot of trust."
      }
     }
    },
    "early": {
     "title": "Time to come in",
     "place": "Front yard · dinner time",
     "text": "You are playing ball out front with Kwame and Lani. The rule is to come in when Dad calls. Dad calls, “Dinner!” Kwame says, “One more game! Please?”",
     "ask": "Dad called you for dinner. What do you do?",
     "talk": "What rule is hard to keep when you are playing?",
     "choices": {
      "go": {
       "label": "Say, “I have to go in. Play tomorrow?”",
       "impact": "It is hard to stop a fun game. But you come in on time. Dad is glad he can count on you.",
       "next": "Wave and say, “See you tomorrow!”",
       "close": "You can play again tomorrow."
      },
      "onemore": {
       "label": "Say, “One more turn, then I’ll go.”",
       "impact": "You tell your friends you have to go. That is good. But Dad is still waiting for you.",
       "next": "Ask first. “Dad, can I have one more turn?”",
       "close": "Ask first. Then do what Dad says."
      },
      "stay": {
       "label": "Keep playing and act like you did not hear",
       "impact": "The game is so fun. But Dad is waiting, and dinner is ready. He has to call again and again.",
       "next": "Go in now. Say, “Sorry I did not come, Dad.”",
       "close": "Come when your grown-up calls."
      }
     }
    }
   }
  },
  {
   "id": "family-pancakes",
   "title": "Saturday pancakes",
   "place": "Kitchen · Saturday morning",
   "text": "Saturday pancakes used to be just you and Dad. Now your stepbrother Kenji is here every other weekend, and this morning he is on your stool, flipping pancakes while Dad laughs. “Morning!” Dad calls. “Kenji’s on flipping duty.” Your chest feels tight.",
   "ask": "Dad and Kenji are both looking at you. What do you do?",
   "alt": "In a kitchen, Dad waves happily from behind a table and your stepbrother smiles beside him while you hug your own arms.",
   "talk": "What is something in your family that used to be one way and is different now? What part do you miss, and what part is good?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "hurt",
     "hug"
    ],
    "them": [
     [
      "dad",
      "happy",
      "wave"
     ],
     [
      "k2",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "seat",
     "kind": "risky",
     "act": "yell",
     "to": 1,
     "label": "Say, “That’s my seat, and that’s my job. You’re just visiting”",
     "impact": "Missing how Saturdays used to be is a real feeling, and it makes sense that it came out sharp. But Kenji didn’t choose the schedule either. Being called a visitor could make him feel unwelcome in a home he’s still getting used to.",
     "next": "Repair it soon: “Kenji, that wasn’t fair. I’m sorry.” Then tell Dad what’s under it: “I miss when Saturday was just us.”",
     "close": "The feeling is fair. Kenji isn’t the one to aim it at."
    },
    {
     "id": "join",
     "kind": "strong",
     "act": "tell",
     "label": "Join in, then tell Dad later, “I miss when Saturdays were just us”",
     "impact": "You don’t have to pretend the change is easy, and you don’t have to make Kenji pay for it. Joining in keeps the morning warm. Telling Dad in private gives him a chance to act, like saving some time for just the two of you.",
     "next": "Pick a calm moment and be specific: “Could you and I do something on our own on the weekends Kenji isn’t here?”",
     "close": "Making room for someone new doesn’t mean giving up your place."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Eat quickly without saying much, then go back to your room",
     "impact": "You didn’t take it out on Kenji, and that shows restraint. But Dad can’t read your mind, so he may think you’re tired or just in a mood. The lonely feeling stays yours to carry, and next Saturday will probably look the same.",
     "next": "Let Dad in on it: “Can I tell you something? Saturdays feel different now, and I miss when it was just us sometimes.”",
     "close": "Quiet keeps the peace, but it also keeps you alone with it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Saturday pancakes used to be just you and Dad. Now your stepbrother Kenji is here every other weekend. Today he is on your stool, flipping pancakes, and Dad is laughing with him. “Morning!” Dad calls. Your chest feels tight.",
     "ask": "Dad and Kenji are looking at you. What do you do?",
     "talk": "What in your family used to be one way and is different now? What do you miss?",
     "choices": {
      "seat": {
       "label": "Say, “That’s my seat and my job. You’re just visiting”",
       "impact": "You miss how Saturdays used to be, and that is a real feeling. But Kenji didn’t pick this plan either. Those words could make him feel unwelcome.",
       "next": "Fix it soon. “Kenji, that wasn’t fair. I’m sorry.” Then tell Dad, “I miss when Saturday was just us.”",
       "close": "The feeling is fair. Kenji didn’t cause it."
      },
      "join": {
       "label": "Join in, then tell Dad later, “I miss our Saturdays”",
       "impact": "You keep the morning warm, and Kenji feels welcome. Later, Dad hears how you really feel. Then he can plan some time for just you two.",
       "next": "Pick a calm time. “Dad, could you and I do something on our own some weekends?”",
       "close": "Making room for Kenji doesn’t take your place away."
      },
      "quiet": {
       "label": "Eat fast without talking, then go to your room",
       "impact": "You didn’t take it out on Kenji, and that is good. But Dad can’t read your mind. The lonely feeling stays with you.",
       "next": "Let Dad in. “Can I tell you something? I miss when Saturday was just us.”",
       "close": "Staying quiet leaves you alone with it."
      }
     }
    },
    "early": {
     "text": "You and Dad make pancakes every Saturday. Now your stepbrother Kenji comes too. Today Kenji is on your stool. Dad laughs with him. You feel left out.",
     "ask": "Dad says, “Good morning!” What do you do?",
     "talk": "What is new in your family? What do you miss?",
     "choices": {
      "seat": {
       "label": "Say, “That’s my seat! Get off!”",
       "impact": "You miss pancakes with just Dad. That is okay to feel. But your words make Kenji feel sad.",
       "next": "Say, “Sorry, Kenji.” Tell Dad, “I miss our pancake time.”",
       "close": "Kenji did not do anything wrong."
      },
      "join": {
       "label": "Sit down, then tell Dad how you feel",
       "impact": "Kenji feels welcome. Dad hears how you feel. He can plan time with just you.",
       "next": "Say, “Dad, can we have some time for just us?”",
       "close": "There is room for you and Kenji."
      },
      "quiet": {
       "label": "Eat fast and go to your room",
       "impact": "You are not mean to Kenji. That is good. But Dad does not know you feel sad.",
       "next": "Tell Dad, “I feel left out. I miss our time.”",
       "close": "Tell Dad how you feel inside."
      }
     }
    }
   }
  },
  {
   "id": "family-sideline",
   "title": "Good news, bad timing",
   "place": "Soccer field · your brother’s game",
   "text": "The letter says you made the regional art show, and you’ve held the news since lunch. At your brother Rohan’s soccer game, you start to tell Mom. “Hold on, watch this!” she says, eyes on the field. It’s the second time today, and your throat gets thick.",
   "ask": "The letter is still folded in your hand. What do you do?",
   "alt": "On a sports field, Mom points happily toward the game while you stand beside her holding a folded paper.",
   "talk": "When have you had news and nobody seemed to have time for it? How do you ask for someone’s full attention?",
   "adult": "mom",
   "scene": {
    "bg": "field",
    "me": [
     "hurt",
     "hold",
     "paper"
    ],
    "them": [
     [
      "mom",
      "happy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "forget",
     "kind": "mixed",
     "act": "silent",
     "label": "Put the letter away and decide it’s not worth telling",
     "impact": "You don’t make a scene, and Rohan’s game stays about Rohan. But Mom never finds out there was something to celebrate, and you’re left feeling invisible. One distracted moment isn’t the same as not caring.",
     "next": "Give the news another chance. In the car, say, “Mom, I’ve been waiting all day to tell you something. Can I have a minute?”",
     "close": "Good news is still good, even if it has to wait."
    },
    {
     "id": "never",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “You never listen to me. All you care about is Rohan’s games”",
     "impact": "Feeling brushed aside twice hurts, and it’s honest to be upset. But “never” and “all you care about” are bigger than what happened, so Mom may defend herself instead of hearing you. Your good news gets buried under an argument.",
     "next": "Bring it back down: “I’m sorry I snapped. I had something big to tell you and I felt brushed off. Can I tell you after the game?”",
     "close": "Say the hurt at its real size, and it’s easier to hear."
    },
    {
     "id": "halftime",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “I have big news. Can I have two minutes at halftime, just us?”",
     "impact": "Mom isn’t ignoring you on purpose. Her attention is on the field. Asking for a specific time tells her this matters and gives her a way to show up for it. She’s far more likely to listen fully when she isn’t watching a game.",
     "next": "At halftime, hand her the letter and let her read it. If she forgets, a gentle reminder is fine: “It’s halftime. Ready for my news?”",
     "close": "You’re allowed to ask for attention. Asking well helps you get it."
    }
   ],
   "levels": {
    "upper": {
     "text": "A letter says you got picked for the big art show! You waited all day to tell Mom. At your brother Rohan’s soccer game, you start to tell her. “Hold on, watch this!” she says. That’s the second time today. Your throat feels tight.",
     "ask": "The letter is still in your hand. What do you do?",
     "talk": "When did you have news and nobody had time to listen? What did you do?",
     "choices": {
      "forget": {
       "label": "Put the letter away and decide not to tell her",
       "impact": "You don’t make a scene, and that is thoughtful. But Mom never finds out there was good news. You end up feeling invisible.",
       "next": "Give your news another chance. In the car, say, “Mom, I’ve waited all day to tell you something.”",
       "close": "Good news is still good after a wait."
      },
      "never": {
       "label": "Say, “You never listen! You only care about Rohan”",
       "impact": "Being brushed off twice hurts. But “never” and “only” are bigger than what happened. Mom may argue back, and your good news gets lost.",
       "next": "Calm it down. “Sorry I snapped. I had big news and felt brushed off. Can I tell you after the game?”",
       "close": "Say the hurt at its real size."
      },
      "halftime": {
       "label": "Say, “I have big news. Can I tell you at halftime?”",
       "impact": "Mom isn’t ignoring you on purpose. She is watching the game. When you ask for a time, she knows it matters and can really listen.",
       "next": "At halftime, hand her the letter. If she forgets, say, “It’s halftime. Ready for my news?”",
       "close": "It’s okay to ask for attention."
      }
     }
    },
    "early": {
     "text": "Your picture got picked for the art show! You want to tell Mom. But Mom is watching your brother Rohan play soccer. “Wait, watch this!” she says.",
     "ask": "You still have your news. What do you do?",
     "talk": "When did you have news and no one listened?",
     "choices": {
      "forget": {
       "label": "Decide not to tell your news",
       "impact": "You do not make a fuss. But Mom does not know your good news. You feel sad and alone.",
       "next": "Try again in the car. Say, “Mom, I have good news!”",
       "close": "Your news is still good."
      },
      "never": {
       "label": "Yell, “You never listen to me!”",
       "impact": "It hurts to wait and wait. But yelling starts a fight. Then nobody hears your good news.",
       "next": "Say, “Sorry I yelled. Can I tell you my news soon?”",
       "close": "Big feelings need calm words."
      },
      "halftime": {
       "label": "Say, “I have big news. When can I tell you?”",
       "impact": "Mom is busy watching. She is not ignoring you. Now she knows your news matters.",
       "next": "When the game stops, tell Mom your news.",
       "close": "You can ask someone to listen."
      }
     }
    }
   }
  },
  {
   "id": "family-askmom",
   "title": "Dad already said no",
   "place": "Front hall · Mom just got home",
   "text": "An hour ago you asked Dad about Saturday’s sleepover at Mina’s. He said no, because the family leaves early Sunday for your cousin’s birthday. Now Mom walks in from work, and she hasn’t talked to Dad yet. You could ask her right now. Your pulse picks up.",
   "ask": "Mom is hanging up her coat. What do you do?",
   "alt": "In the front hall at home, Mom smiles and waves as she comes in while you rest your chin on your hand, thinking.",
   "talk": "When one grown-up says no, why is it tempting to ask another? What could you do instead when a no feels unfair?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "mom",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "backtodad",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Go back to Dad and ask, “What if I come home by nine instead of sleeping over?”",
     "impact": "You take your case to the person who made the call, with a new idea instead of the same request. That shows you heard his reason. He may still say no, but he is more likely to bend for someone who works with him than around him.",
     "next": "If the answer stays no, say, “Okay. Thanks for thinking about it,” and tell Mina you’d love to come another weekend.",
     "close": "A fair ask to the right person is never sneaky."
    },
    {
     "id": "askmom",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Ask Mom about the sleepover and leave out that Dad said no",
     "impact": "A no is hard to sit with, and a possible yes just walked in. But Mom and Dad usually compare notes. Then the problem isn’t the sleepover. It’s that you played one parent against the other, and both may double-check you for a while.",
     "next": "Come clean before they find out: “Mom, I should tell you Dad already said no. I asked you because I wanted a different answer.”",
     "close": "A yes you had to trick someone for won’t feel like a yes."
    },
    {
     "id": "accept",
     "kind": "mixed",
     "act": "ignore",
     "to": "adult",
     "label": "Drop it, but give Dad one-word answers for the rest of the night",
     "impact": "You respected the no, and you didn’t go around him. That matters. But the cold shoulder says “I’m mad” without giving Dad anything he can answer. The evening gets heavy for everyone, and you still don’t get to say what you wanted.",
     "next": "Trade the silence for one honest line: “I’m disappointed about Saturday. Could I have Mina over next weekend instead?”",
     "close": "You can accept a no and still say it’s disappointing."
    }
   ],
   "levels": {
    "upper": {
     "text": "You asked Dad if you could sleep over at Mina’s on Saturday. He said no, because your family leaves early Sunday. Now Mom walks in from work, smiling. She doesn’t know Dad said no. You could ask her right now.",
     "ask": "Mom is hanging up her coat. What do you do?",
     "talk": "When one grown-up says no, why is it tempting to ask another one?",
     "choices": {
      "backtodad": {
       "label": "Go back to Dad and ask, “What if I come home by nine?”",
       "impact": "You bring Dad a new idea, not the same ask again. That shows you heard his reason. He may still say no, but he knows you work with him.",
       "next": "If it’s still no, say, “Okay. Thanks for thinking about it.” Ask Mina about another weekend.",
       "close": "A fair ask to the right person is not sneaky."
      },
      "askmom": {
       "label": "Ask Mom, and leave out that Dad said no",
       "impact": "A no is hard, and Mom might say yes. But Mom and Dad talk to each other. When they find out, they may check everything you ask for a while.",
       "next": "Tell her before they find out. “Mom, Dad already said no. I wanted a different answer.”",
       "close": "A tricked yes doesn’t feel like a real yes."
      },
      "accept": {
       "label": "Drop it, but barely talk to Dad all night",
       "impact": "You respected the no, and that matters. But the silent treatment doesn’t tell Dad anything he can answer. The whole night feels heavy.",
       "next": "Use one honest line. “I’m disappointed about Saturday. Could Mina come over next weekend?”",
       "close": "You can take a no and still say you’re sad."
      }
     }
    },
    "early": {
     "text": "You asked Dad, “Can I play at Mina’s house?” Dad said, “No, not today.” Now Mom comes home. Mom does not know Dad said no. You could ask her.",
     "ask": "Mom says hello. What do you do?",
     "talk": "What do you do when a grown-up says no?",
     "choices": {
      "backtodad": {
       "label": "Ask Dad, “Can I go another day?”",
       "impact": "Dad hears a new idea. He sees you listened. He may say yes to another day.",
       "next": "If Dad still says no, say, “Okay, Dad.”",
       "close": "Ask the grown-up who said no."
      },
      "askmom": {
       "label": "Ask Mom, and don’t say Dad said no",
       "impact": "You want a yes so much. But Mom and Dad talk. Then they both feel tricked.",
       "next": "Tell Mom, “Dad said no. I’m sorry I asked you too.”",
       "close": "A tricky yes is not a real yes."
      },
      "accept": {
       "label": "Stop asking, but don’t talk to Dad",
       "impact": "You did not trick anyone. That is good. But Dad does not know why you are quiet.",
       "next": "Tell Dad, “I am sad I can’t go today.”",
       "close": "It is okay to say you are sad."
      }
     }
    }
   }
  },
  {
   "id": "family-music",
   "title": "Who picks the music?",
   "place": "Grandma’s car · ride to school",
   "text": "Grandma has barely started the car when your sister Amara calls, “My pick!” and grabs the phone to choose the music. She picked yesterday, and the day before. “Work it out, you two,” Grandma says. Amara’s song starts, and your hands curl into fists.",
   "ask": "It’s a fifteen-minute ride. What do you do?",
   "alt": "In Grandma’s car, your sister grins and holds a phone while Grandma speaks calmly with one hand out, and you clench your fists.",
   "talk": "What do you and your brothers, sisters or cousins argue about most? What system would make it fair without a grown-up stepping in?",
   "adult": "grandma",
   "scene": {
    "bg": "plain",
    "me": [
     "annoyed",
     "fists"
    ],
    "them": [
     [
      "k1",
      "cheeky",
      "hold",
      "phone"
     ],
     [
      "grandma",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "grandma",
     "kind": "mixed",
     "act": "tell",
     "label": "Say, “Grandma, tell her it’s my turn! She always picks”",
     "impact": "You’re right that it’s your turn, and going to Grandma beats grabbing the phone. But she already asked you two to work it out, and she’s driving. If she has to referee, she may just turn the music off, and nothing is settled for tomorrow.",
     "next": "Try Amara first: “You picked the last two days. How about I pick today, and we trade off from now on?” Go to Grandma only if that fails.",
     "close": "A grown-up can settle today. A system settles every day."
    },
    {
     "id": "trade",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Say, “You’ve had two days. Finish this song, then it’s my pick. Let’s trade off”",
     "impact": "You name what’s unfair without attacking her, and you let her finish her song, which makes it easier for her to agree. A simple pattern, like trading days, can end the fight before tomorrow’s ride even starts.",
     "next": "Make the rule easy to remember, like “You pick on the way there, I pick on the way home.” Then keep it, even on days it doesn’t favor you.",
     "close": "A fair system beats winning the same argument every morning."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "grab",
     "to": 0,
     "label": "Reach over and skip her song the second it starts",
     "impact": "Three days in a row would annoy anyone, and it really is your turn. But grabbing turns a fair complaint into a wrestling match in a moving car. Grandma may turn the music off for both of you, and now Amara feels wronged too.",
     "next": "Hand it back and try words: “Sorry I grabbed. You’ve picked for two days. Can I pick after this song?”",
     "close": "Being right about the turn doesn’t make grabbing right."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma starts the car. Your sister Amara yells, “My pick!” and grabs the phone to choose the music. She picked yesterday, and the day before. “Work it out, you two,” Grandma says. Amara’s song starts. Your hands make fists.",
     "ask": "It’s a fifteen-minute ride. What do you do?",
     "talk": "What do you and your brothers, sisters or cousins argue about most? What would make it fair?",
     "choices": {
      "grandma": {
       "label": "Say, “Grandma, tell her it’s my turn! She always picks”",
       "impact": "It is your turn, and asking Grandma beats grabbing. But she asked you two to work it out, and she is driving. She may just turn the music off.",
       "next": "Try Amara first. “You picked the last two days. Can I pick today? Then we trade off.”",
       "close": "A system settles it every day."
      },
      "trade": {
       "label": "Say, “Finish this song, then it’s my pick. Let’s trade off”",
       "impact": "You say what is unfair without being mean. Letting her finish her song makes it easier for her to agree. Trading days stops the fight before it starts.",
       "next": "Make an easy rule. “You pick on the way there. I pick on the way home.” Then keep it.",
       "close": "A fair plan beats a fight every morning."
      },
      "skip": {
       "label": "Reach over and skip her song as soon as it starts",
       "impact": "Three days in a row would bug anyone. But grabbing turns a fair point into a fight in a moving car. Grandma may turn the music off for both of you.",
       "next": "Hand it back. “Sorry I grabbed. You picked two days. Can I pick after this song?”",
       "close": "Being right doesn’t make grabbing right."
      }
     }
    },
    "early": {
     "text": "You are in Grandma’s car. Your sister Amara yells, “I pick the song!” She picked yesterday too. Grandma says, “Work it out, you two.” You feel mad.",
     "ask": "Amara’s song starts. What do you do?",
     "talk": "What is hard to share fairly at your house?",
     "choices": {
      "grandma": {
       "label": "Say, “Grandma! Tell her it’s my turn!”",
       "impact": "It is your turn. But Grandma is driving. She might turn the music off.",
       "next": "Ask Amara first. “You picked. Can I pick next?”",
       "close": "Try to work it out first."
      },
      "trade": {
       "label": "Say, “Your song, then my song. Okay?”",
       "impact": "Amara gets her song. Then you get yours. That is fair for both of you.",
       "next": "Say, “Let’s take turns every day.”",
       "close": "Taking turns stops the fight."
      },
      "skip": {
       "label": "Grab the phone and stop her song",
       "impact": "It is your turn, and you are mad. But grabbing starts a fight. Grandma might turn the music off.",
       "next": "Give it back. Say, “Sorry I grabbed. Can I pick next?”",
       "close": "Use words, not grabbing hands."
      }
     }
    }
   }
  }
 ]
});
