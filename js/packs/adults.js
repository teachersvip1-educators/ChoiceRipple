/* ChoiceLabs — Teachers, coaches and other adults (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js adults */
CRData.pack({
 "topic": "adults",
 "scenarios": [
  {
   "id": "adults-sub",
   "title": "The sub’s quiet rule",
   "place": "Classroom · Friday with a sub",
   "text": "Ms. Ibarra is out, and the sub, Ms. Lindqvist, writes “Silent work” on the board. On Fridays you always do this sheet with a partner. Noor groans and nudges you to back her up. Your shoulders tense as Ms. Lindqvist looks your way.",
   "ask": "Ms. Lindqvist is looking at your table. What do you do?",
   "alt": "In a classroom, the substitute teacher stands with her arms crossed while a classmate pouts beside you and you hold your arms tight.",
   "talk": "When a grown-up does things differently from what you are used to, what helps you adjust? How can you ask about it kindly?",
   "scene": {
    "bg": "classroom",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "teacher",
      "firm",
      "crossed"
     ],
     [
      "k3",
      "pout",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "groan",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Groan along with Noor, “Ms. Ibarra always lets us work together!”",
     "impact": "It feels good to have Noor on your side, and you are right about the usual routine. But a groaning table can sound like a challenge to a sub who is new here. She may get stricter, and the day starts off tense for everyone.",
     "next": "Try again in a calm voice: “Sorry for groaning. We usually work in pairs on Fridays. Is that okay today?”",
     "close": "The same request lands differently when it’s asked instead of groaned."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Raise your hand and ask, “We usually do this with partners. Would that be okay today?”",
     "impact": "A new grown-up can’t know your class routines unless someone tells her. Asking kindly gives her the information and still leaves the choice with her. She might say yes, or she might have a reason for quiet work today.",
     "next": "Whatever she decides, go with it without a fuss. If it’s a no, you can tell Ms. Ibarra on Monday how the day went.",
     "close": "Helping a new grown-up understand is different from arguing with her."
    },
    {
     "id": "eyeroll",
     "kind": "mixed",
     "act": "silent",
     "label": "Work in silence, but roll your eyes at Noor every few minutes",
     "impact": "You followed the rule, which helps the day go smoothly. But the eye-rolls keep the grumbling going without a word, and Ms. Lindqvist may notice them. She also never hears the useful thing you know.",
     "next": "Drop the eye-rolls and try one question: “Are partners allowed today, or should we work alone?”",
     "close": "Going along works best when your face goes along too."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your teacher, Ms. Ibarra, is out today. The sub, Ms. Lindqvist, says, “Silent work time.” On Fridays you always do this sheet with a partner. Noor groans and nudges you. Your shoulders feel tight.",
     "ask": "Ms. Lindqvist is looking your way. What do you do?",
     "talk": "What helps you when a new grown-up does things differently? How could you ask about it?",
     "choices": {
      "groan": {
       "label": "Groan with Noor, “Ms. Ibarra always lets us work together!”",
       "impact": "You’re right about the usual routine. But groaning can sound rude to a new grown-up. She may get stricter, and the day starts off tense.",
       "next": "Try again calmly. “Sorry for groaning. We usually work in pairs on Fridays. Is that okay today?”",
       "close": "Asking works better than groaning."
      },
      "ask": {
       "label": "Raise your hand. “We usually use partners. Is that okay today?”",
       "impact": "A sub can’t know your class routine unless someone tells her. Asking kindly helps her, and she still gets to choose.",
       "next": "If she says no, go with it. You can tell Ms. Ibarra about the day on Monday.",
       "close": "Helping a new grown-up is not the same as arguing."
      },
      "eyeroll": {
       "label": "Work quietly, but roll your eyes at Noor",
       "impact": "You followed the rule, and that helps. But the eye-rolls keep the grumbling going. The sub never hears what you know.",
       "next": "Stop the eye-rolls and ask, “Are partners okay today, or should we work alone?”",
       "close": "Going along goes best when your face does too."
      }
     }
    },
    "early": {
     "place": "Classroom · a day with a new teacher",
     "text": "Your teacher is away today. A new teacher, Ms. Lindqvist, is here. She says, “No talking at work time.” But you always work with a buddy. Noor groans.",
     "ask": "Ms. Lindqvist looks at you. What do you do?",
     "talk": "What is hard about having a new teacher for a day?",
     "choices": {
      "groan": {
       "label": "Groan, “We always get buddies!”",
       "impact": "You miss your buddy. That is okay. But groaning sounds rude. The new teacher may get upset.",
       "next": "Try again. Say, “Sorry. Can we work with buddies today?”",
       "close": "Ask in a kind voice."
      },
      "ask": {
       "label": "Raise your hand and ask about buddies",
       "impact": "The new teacher did not know about buddies. Now she knows. She can say yes or no.",
       "next": "If she says no, that is okay. Work on your own today.",
       "close": "New grown-ups need help to learn our ways."
      },
      "eyeroll": {
       "label": "Work quietly, but make a mad face",
       "impact": "You follow the rule. That is good. But your mad face says you are upset. No one knows why.",
       "next": "Raise your hand. Ask, “Can we work with buddies?”",
       "close": "Use kind words, not a mad face."
      }
     }
    }
   }
  },
  {
   "id": "adults-laps",
   "title": "Laps for being late",
   "place": "Soccer field · Tuesday practice",
   "text": "You jog onto the field four minutes late because Mr. Ruiz kept you to finish a quiz. Coach Reyes doesn’t ask why. “Late means a lap,” he says, pointing at the fence. The whole team is watching, and your cheeks burn.",
   "ask": "Coach is pointing at the fence. What do you do?",
   "alt": "On a soccer field, the coach points firmly toward the fence while you stand with your hands in fists at your sides.",
   "talk": "Has a grown-up ever made a call that felt unfair to you? What helped, or what would have helped?",
   "scene": {
    "bg": "field",
    "me": [
     "stung",
     "fists"
    ],
    "them": [
     [
      "coach",
      "firm",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "runfirst",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Run the lap, then after practice say, “Coach, I was late because Mr. Ruiz kept me after class.”",
     "impact": "Running first shows you respect his rule, even when it stings. Explaining later, one-on-one, gives Coach the full story at a moment when he can really listen. He might handle it differently next time.",
     "next": "Ask what he wants you to do if it happens again: “Should I bring a note from Mr. Ruiz?”",
     "close": "A calm word later can change more than an argument right now."
    },
    {
     "id": "argue",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Stay put and say, “That’s not fair! It wasn’t even my fault!”",
     "impact": "You have a real reason, so feeling wronged makes sense. But arguing in front of the team can make Coach feel challenged, and he may dig in. Your good reason gets lost in the standoff.",
     "next": "Reset it: “Sorry, Coach. I’ll run it.” Then after practice, explain what happened in a calm voice.",
     "close": "Being right is easier to hear when it’s said at the right time."
    },
    {
     "id": "mutter",
     "kind": "mixed",
     "act": "walk",
     "label": "Run the lap slowly, muttering, and never tell Coach why you were late",
     "impact": "You did what he asked, and that counts. But Coach still thinks you were careless, and the slow jog may look like attitude. The unfair feeling stays stuck inside you.",
     "next": "Before you leave practice, take one minute: “Coach, can I tell you why I was late today?”",
     "close": "Grown-ups can only see the reasons you tell them."
    }
   ],
   "levels": {
    "upper": {
     "text": "You run onto the field four minutes late. Mr. Ruiz kept you after class to finish a quiz. Coach Reyes says, “Late means a lap.” The whole team is watching. Your cheeks burn.",
     "ask": "Coach points at the fence. What do you do?",
     "talk": "Has a grown-up ever made a call that felt unfair to you? What helped?",
     "choices": {
      "runfirst": {
       "label": "Run the lap, then tell Coach after practice why you were late",
       "impact": "Running first shows you respect his rule. Explaining later, just the two of you, means he can really listen. He may handle it differently next time.",
       "next": "Ask, “If this happens again, should I bring a note from Mr. Ruiz?”",
       "close": "A calm word later beats an argument now."
      },
      "argue": {
       "label": "Stay put and say, “That’s not fair! It wasn’t my fault!”",
       "impact": "You have a real reason, so it’s fair to feel upset. But arguing in front of the team can make Coach dig in. Your good reason gets lost.",
       "next": "Try, “Sorry, Coach. I’ll run it.” Then explain after practice.",
       "close": "Good reasons work best at the right time."
      },
      "mutter": {
       "label": "Run the lap slowly, muttering, and never explain",
       "impact": "You did what Coach asked. But he still thinks you were careless. The unfair feeling stays stuck inside you.",
       "next": "Before you go home, ask, “Coach, can I tell you why I was late?”",
       "close": "Grown-ups only know the reasons you tell them."
      }
     }
    },
    "early": {
     "title": "Late to practice",
     "text": "You get to soccer late. Your teacher asked you to stay and finish your work. Coach Reyes says, “Late kids run one lap.” Your face feels hot.",
     "ask": "Coach points at the fence. What do you do?",
     "talk": "What do you do when a rule feels unfair?",
     "choices": {
      "runfirst": {
       "label": "Run the lap, then tell Coach why later",
       "impact": "You follow Coach’s rule. Later he hears why you were late. Now he knows the whole story.",
       "next": "Say, “Coach, my teacher asked me to stay after class.”",
       "close": "Tell your reason in a calm voice."
      },
      "argue": {
       "label": "Stay put and say, “It’s not my fault!”",
       "impact": "You had a good reason. But saying no in front of the team makes Coach upset. He does not hear your reason.",
       "next": "Say, “Sorry, Coach.” Run the lap. Then tell him why.",
       "close": "Say your reason at a calm time."
      },
      "mutter": {
       "label": "Run slowly and grumble the whole way",
       "impact": "You run the lap. That is good. But Coach thinks you were just late. He never hears why.",
       "next": "After practice, say, “Can I tell you why I was late?”",
       "close": "Grown-ups need to hear your reasons."
      }
     }
    }
   }
  },
  {
   "id": "adults-bus",
   "title": "Blamed from the front",
   "place": "School bus · ride home",
   "text": "A paper ball flies up the aisle, and Mr. Okonjo’s eyes find you in the mirror. “You, third seat on the left! Stop throwing!” It wasn’t you. It came from the seat behind. Your seatmate Zara whispers, “Say something,” and your face goes hot.",
   "ask": "The bus is still moving. What do you do?",
   "alt": "On a school bus, your seatmate leans in to whisper while you sit with your arms crossed tightly.",
   "talk": "Have you ever been blamed for something you didn’t do? What helped you speak up calmly?",
   "scene": {
    "bg": "bus",
    "me": [
     "embarrassed",
     "crossed"
    ],
    "them": [
     [
      "k6",
      "worried",
      "half"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "sink",
     "kind": "mixed",
     "act": "hide",
     "label": "Slide down in your seat and say nothing for the rest of the ride",
     "impact": "Staying quiet while the bus is moving keeps things calm, and that matters. But Mr. Okonjo may still think it was you, and the unfair feeling rides home with you. Tomorrow he might keep an eye on the wrong seat.",
     "next": "When you reach your stop, take ten seconds: “Mr. Okonjo, that wasn’t me throwing, but I’ll keep it calm back here.”",
     "close": "Waiting for the right moment is different from never speaking."
    },
    {
     "id": "shout",
     "kind": "risky",
     "act": "yell",
     "label": "Shout toward the front, “It wasn’t me! Why are you blaming me?”",
     "impact": "Being blamed for someone else’s mess stings, and wanting to clear your name is fair. But shouting at a driver pulls his attention off the road, and it can sound like the very trouble he was trying to stop. He may stay sure it was you.",
     "next": "When you get off, try again calmly: “Sorry I yelled. I wasn’t the one throwing.”",
     "close": "The truth carries further in a calm voice."
    },
    {
     "id": "atstop",
     "kind": "strong",
     "act": "calm",
     "to": "solo",
     "label": "Sit still, then at your stop say, “Mr. Okonjo, I wasn’t the one throwing.”",
     "impact": "Sitting still shows you weren’t the trouble, and it lets Mr. Okonjo keep his eyes on the road. A short, calm word at the stop gives him the truth when he can actually listen. He might even thank you for saying it kindly.",
     "next": "Tell Zara, “I’ll tell him at my stop.” If it keeps happening, let your family know so they can help.",
     "close": "A calm word at the right moment can clear your name."
    }
   ],
   "levels": {
    "upper": {
     "text": "A paper ball flies up the bus aisle. Mr. Okonjo, the driver, looks in his mirror. “You, third seat on the left! Stop throwing!” But it wasn’t you. Zara whispers, “Say something!” Your face gets hot.",
     "ask": "The bus is still moving. What do you do?",
     "talk": "Have you ever been blamed for something you didn’t do? What helped?",
     "choices": {
      "sink": {
       "label": "Slide down in your seat and say nothing",
       "impact": "Staying quiet on a moving bus keeps things calm. That matters. But Mr. Okonjo still thinks it was you, and the unfair feeling goes home with you.",
       "next": "At your stop, say, “Mr. Okonjo, that wasn’t me, but I’ll keep things calm.”",
       "close": "Waiting for the right time is not the same as never speaking."
      },
      "shout": {
       "label": "Shout, “It wasn’t me! Why are you blaming me?”",
       "impact": "Being blamed stings, and wanting to clear your name is fair. But shouting pulls the driver’s attention off the road. It can make him even more sure it was you.",
       "next": "At your stop, try again: “Sorry I yelled. I wasn’t the one throwing.”",
       "close": "The truth sounds clearer in a calm voice."
      },
      "atstop": {
       "label": "Sit still, then tell him calmly at your stop",
       "impact": "Sitting still shows you weren’t the trouble. It lets Mr. Okonjo watch the road. At the stop, he can really hear you.",
       "next": "Tell Zara, “I’ll tell him at my stop.” If it keeps happening, tell your family.",
       "close": "A calm word at the right time can clear your name."
      }
     }
    },
    "early": {
     "text": "On the bus, someone throws a paper ball. The driver, Mr. Okonjo, looks at you. “Stop throwing!” he says. But it was not you. Your face gets hot.",
     "ask": "The bus is moving. What do you do?",
     "talk": "What can you do when someone thinks you did something?",
     "choices": {
      "sink": {
       "label": "Slide down and say nothing",
       "impact": "You stay in your seat. That is safe. But Mr. Okonjo still thinks it was you.",
       "next": "At your stop, say, “It was not me, Mr. Okonjo.”",
       "close": "You can tell the truth at the right time."
      },
      "shout": {
       "label": "Shout, “It was not me!”",
       "impact": "You feel mad, and that makes sense. But yelling makes it hard for him to drive. He may still think it was you.",
       "next": "At your stop, say, “Sorry I yelled. It was not me.”",
       "close": "Calm words help grown-ups listen."
      },
      "atstop": {
       "label": "Sit still, then tell him at your stop",
       "impact": "Sitting still keeps the bus safe. At your stop, he can listen. He hears the truth.",
       "next": "Say, “Mr. Okonjo, I did not throw it.”",
       "close": "Calm and true is a good way to talk."
      }
     }
    }
   }
  },
  {
   "id": "adults-board",
   "title": "Fifty-four on the board",
   "place": "Classroom · math warm-up",
   "text": "Ms. Moreau writes 7 × 8 = 54 on the board and moves to the next problem. You’re pretty sure it’s 56. Ikaika snickers and whispers, “She got it wrong!” A few kids are already copying 54 into their notebooks. Your heart speeds up a little.",
   "ask": "Ms. Moreau is still writing. What do you do?",
   "alt": "In a classroom, your teacher writes on the board while a classmate laughs behind his hand and you rub your chin, thinking.",
   "talk": "How does it feel to tell a grown-up they made a mistake? What words make it easier?",
   "scene": {
    "bg": "classroom",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "teacher",
      "neutral",
      "write"
     ],
     [
      "k2",
      "laugh",
      "mouthCover"
     ]
    ]
   },
   "choices": [
    {
     "id": "callout",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Laugh with Ikaika and call out, “Uh, that’s wrong!”",
     "impact": "Catching the mistake is a real skill, and the moment does feel funny. But calling it out with a laugh can embarrass Ms. Moreau in front of everyone. The class may remember the laugh more than the math.",
     "next": "Fix it now: “Sorry, that came out rude. I think 7 times 8 is 56.” A quick, kind correction still helps.",
     "close": "Grown-ups make mistakes too, and they feel the laugh too."
    },
    {
     "id": "notebook",
     "kind": "mixed",
     "act": "write",
     "label": "Say nothing and quietly write 56 in your own notebook",
     "impact": "You didn’t embarrass anyone, and your own notes are right. But other kids are copying 54, and they might study the wrong fact. Ms. Moreau would probably want to know.",
     "next": "Raise your hand before the warm-up ends: “Can we check number one? I got 56.”",
     "close": "Pointing out a mistake kindly is a way to help."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Raise your hand and say, “Ms. Moreau, could you check the first one? I think it’s 56.”",
     "impact": "You fix the mistake without making it a show. Saying “I think” and asking her to check leaves room for her to look again. Most teachers are glad when a student catches an error kindly, and the class gets the right answer.",
     "next": "If she thanks you, just smile and keep going. If you turn out to be wrong, that’s fine too. Asking is how you both find out.",
     "close": "You can correct a grown-up and still show respect."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Moreau writes 7 × 8 = 54 on the board. You’re pretty sure it’s 56. Ikaika giggles and whispers, “She got it wrong!” Some kids are already copying 54. Your heart beats fast.",
     "ask": "Ms. Moreau starts the next problem. What do you do?",
     "talk": "How does it feel to tell a grown-up they made a mistake? What words help?",
     "choices": {
      "callout": {
       "label": "Laugh with Ikaika and call out, “That’s wrong!”",
       "impact": "Spotting the mistake is smart, and it does feel funny. But laughing can embarrass Ms. Moreau in front of everyone. The class remembers the laugh, not the math.",
       "next": "Fix it: “Sorry, that was rude. I think 7 times 8 is 56.”",
       "close": "Grown-ups make mistakes too, and laughing still hurts."
      },
      "notebook": {
       "label": "Say nothing and write 56 in your own notebook",
       "impact": "You didn’t embarrass anyone, and your notes are right. But other kids are copying 54. They might learn the wrong answer.",
       "next": "Raise your hand: “Can we check number one? I got 56.”",
       "close": "Pointing out a mistake kindly is a way to help."
      },
      "check": {
       "label": "Raise your hand. “Could you check that one? I think it’s 56.”",
       "impact": "You fix the mistake without making a show. Saying “I think” lets her look again. The whole class gets the right answer.",
       "next": "If she thanks you, smile and keep going. If you were wrong, that’s okay too.",
       "close": "You can correct a grown-up and still be respectful."
      }
     }
    },
    "early": {
     "title": "A mix-up on the board",
     "place": "Classroom · math time",
     "text": "Ms. Moreau writes 5 + 3 = 9 on the board. You count on your fingers. You get 8. Ikaika giggles. “She made a mistake!”",
     "ask": "Ms. Moreau keeps going. What do you do?",
     "talk": "How can you tell a grown-up about a mistake kindly?",
     "choices": {
      "callout": {
       "label": "Laugh and shout, “That’s wrong!”",
       "impact": "You found the mistake, and that is smart. But laughing can make Ms. Moreau feel bad. Other kids may laugh too.",
       "next": "Say, “Sorry I laughed. I think it is 8.”",
       "close": "Grown-ups make mistakes too."
      },
      "notebook": {
       "label": "Say nothing and write 8 on your paper",
       "impact": "Your paper is right. But other kids write 9. Now they have the wrong answer.",
       "next": "Raise your hand. Say, “I got 8. Can we check?”",
       "close": "Telling about a mistake can help."
      },
      "check": {
       "label": "Raise your hand. Say, “I think it is 8.”",
       "impact": "Ms. Moreau checks again. She fixes it. Now everyone has the right answer.",
       "next": "If she says thank you, smile. Then keep working.",
       "close": "Kind words can fix a mistake."
      }
     }
    }
   }
  },
  {
   "id": "adults-sitter",
   "title": "The new sitter’s bedtime",
   "place": "Living room · Saturday night",
   "text": "Mom and Dad are at a wedding, and your new sitter, Ms. Ferreira, says bedtime is eight. Mom told you eight thirty on weekends. You feel a flash of annoyance, and a thought pops up: you could just say Mom lets you stay up till ten.",
   "ask": "Ms. Ferreira is waiting by the hallway. What do you do?",
   "alt": "In a living room, a young babysitter talks with one hand out while you stand with your hands on your hips.",
   "talk": "What helps a new grown-up learn how things work at your house? How can you tell them without arguing?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "leader",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “I think Mom said eight thirty on weekends. Could we check her note or text her?”",
     "impact": "You give Ms. Ferreira what she needs to know and a quick way to check it. She doesn’t have to take your word for it, which makes it easier to say yes. If she was told eight, you’ll both know the real rule.",
     "next": "Whatever the answer, head to bed when she says. Tomorrow, you can ask Mom to add weekend bedtime to her note.",
     "close": "Offering a way to check makes your word easy to trust."
    },
    {
     "id": "sigh",
     "kind": "mixed",
     "act": "walk",
     "label": "Go to bed at eight, sighing loudly, and say nothing about Mom’s rule",
     "impact": "You listened to the grown-up in charge, and that matters. But the sigh tells her you’re upset without telling her why. She never learns the real rule, and the next sitter night may go the same way.",
     "next": "Tell Mom in the morning, “Ms. Ferreira said eight. Can you tell her eight thirty next time?”",
     "close": "A sigh says you’re upset. Words say why."
    },
    {
     "id": "ten",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Mom always lets me stay up till ten on Saturdays”",
     "impact": "Stretching the rule is tempting when no one can check right away. But Ms. Ferreira will likely mention bedtime to Mom, and the real story will come out. Next time, Mom and the sitter may trust your word less.",
     "next": "Fix it before it grows: “Actually, it’s eight thirty, not ten. Sorry.” Then you can still ask for the half hour.",
     "close": "A new grown-up’s trust starts with the first thing you tell her."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom and Dad are at a wedding. Your new sitter, Ms. Ferreira, says bedtime is eight. But Mom said eight thirty on weekends. You feel annoyed. You could just say Mom lets you stay up till ten.",
     "ask": "Ms. Ferreira is waiting. What do you do?",
     "talk": "How can you help a new grown-up learn how things work at your house?",
     "choices": {
      "check": {
       "label": "Say, “Mom said eight thirty on weekends. Can we check her note?”",
       "impact": "You tell Ms. Ferreira what she needs to know. You also give her a way to check. That makes it easy for her to say yes.",
       "next": "Whatever she decides, go to bed when she says. Tell Mom about it tomorrow.",
       "close": "A way to check makes your words easy to trust."
      },
      "sigh": {
       "label": "Go to bed at eight, sighing loudly, and say nothing",
       "impact": "You listened to the grown-up in charge. That matters. But your sigh doesn’t tell her the real rule, so next time will be the same.",
       "next": "In the morning, ask Mom, “Can you tell the sitter eight thirty next time?”",
       "close": "A sigh says you’re upset. Words say why."
      },
      "ten": {
       "label": "Say, “Mom lets me stay up till ten on Saturdays”",
       "impact": "It’s tempting when no one can check. But Ms. Ferreira will probably tell Mom. Then Mom and the sitter may not trust your words.",
       "next": "Fix it now: “Actually, it’s eight thirty, not ten. Sorry.”",
       "close": "A new grown-up’s trust starts with the first thing you say."
      }
     }
    },
    "early": {
     "title": "A new babysitter",
     "text": "Mom and Dad are out tonight. Your new babysitter is Ms. Ferreira. She says, “Bedtime is at eight.” But Mom said eight thirty. You feel grumpy.",
     "ask": "Ms. Ferreira is waiting. What do you do?",
     "talk": "What would you tell a new babysitter about your house?",
     "choices": {
      "check": {
       "label": "Say, “Mom said eight thirty. Can we check?”",
       "impact": "Ms. Ferreira did not know. Now she can check Mom’s note. You told the truth.",
       "next": "Go to bed when she says. Tell Mom tomorrow.",
       "close": "Kind, true words help new grown-ups."
      },
      "sigh": {
       "label": "Go to bed but stomp and sigh",
       "impact": "You listen to Ms. Ferreira. That is good. But she still does not know Mom’s rule.",
       "next": "Tomorrow, ask Mom to tell her eight thirty.",
       "close": "Use words, not sighs."
      },
      "ten": {
       "label": "Say, “Mom lets me stay up till ten!”",
       "impact": "That is not true. Ms. Ferreira may tell Mom. Then it is hard for them to believe you.",
       "next": "Say, “Sorry. It is really eight thirty.”",
       "close": "Tell the truth, even when no one checks."
      }
     }
    }
   }
  },
  {
   "id": "adults-excuse",
   "title": "Waiting to say excuse me",
   "place": "School library · five minutes to the bus",
   "text": "You finally found the book for your project, but the bus leaves in five minutes. Mr. Osei, the librarian, is deep in a conversation with Ms. Hale at the desk. You hold the book against your chest, and your foot keeps tapping. Nobody has noticed you yet.",
   "ask": "The clock keeps ticking. What do you do?",
   "alt": "In a library, the librarian talks with another teacher at the desk while you wait nearby holding a book.",
   "talk": "When a grown-up is busy and you need them, what works best for getting their attention?",
   "scene": {
    "bg": "library",
    "me": [
     "worried",
     "hold",
     "book"
    ],
    "them": [
     [
      "counselor",
      "talk",
      "half"
     ],
     [
      "teacher",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Put the book back on the shelf and run for the bus",
     "impact": "You didn’t interrupt, and you made your bus, which matters. But you leave without the book you need, and Mr. Osei never knew you were waiting. Tomorrow’s project time starts behind.",
     "next": "Tomorrow morning, ask Mr. Osei to hold the book for you. Next time, try a polite “excuse me” first.",
     "close": "Being polite doesn’t mean you can’t speak up."
    },
    {
     "id": "excuse",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Step where he can see you and say, “Excuse me, Mr. Osei. My bus leaves soon. Could you check this out?”",
     "impact": "You waited for a pause and kept it short, which respects the grown-ups who were talking. Mentioning the bus tells him why it can’t wait. Most adults are glad to help when someone asks this way.",
     "next": "Thank him, and tell Ms. Hale, “Sorry to interrupt.” Next time, try to come a few minutes earlier.",
     "close": "“Excuse me” opens the door. A short reason holds it open."
    },
    {
     "id": "callout",
     "kind": "risky",
     "act": "yell",
     "to": 0,
     "label": "Call out, “Mr. Osei! Mr. Osei! I need this right now!”",
     "impact": "Feeling rushed is real, and the bus won’t wait. But calling out over two grown-ups can sound rude, even with a good reason. Mr. Osei may ask you to wait your turn, which takes even longer.",
     "next": "Reset it: “Sorry for interrupting. My bus is leaving soon. Could you check this out?”",
     "close": "A calm “excuse me” is usually the fastest way through."
    }
   ],
   "levels": {
    "upper": {
     "text": "You found the book for your project, but your bus leaves in five minutes. Mr. Osei, the librarian, is talking with Ms. Hale at the desk. You hold the book tight. Your foot keeps tapping.",
     "ask": "The clock is ticking. What do you do?",
     "talk": "When a grown-up is busy and you need them, what works best?",
     "choices": {
      "leave": {
       "label": "Put the book back and run for the bus",
       "impact": "You didn’t interrupt, and you made your bus. But you leave without the book you need. Mr. Osei never knew you were waiting.",
       "next": "Tomorrow, ask Mr. Osei to save the book. Next time, try “excuse me” first.",
       "close": "Being polite doesn’t mean staying silent."
      },
      "excuse": {
       "label": "Say, “Excuse me, Mr. Osei. My bus leaves soon. Can you check this out?”",
       "impact": "You waited for a pause and kept it short. Telling him about the bus shows why it can’t wait. Most grown-ups are glad to help when asked this way.",
       "next": "Thank him, and tell Ms. Hale, “Sorry to interrupt.”",
       "close": "“Excuse me” plus a reason works well."
      },
      "callout": {
       "label": "Call out, “Mr. Osei! I need this right now!”",
       "impact": "Feeling rushed is real. But calling out over two grown-ups can sound rude. He may ask you to wait, which takes even longer.",
       "next": "Try, “Sorry for interrupting. My bus is leaving. Can you help me?”",
       "close": "A calm “excuse me” is usually the fastest way."
      }
     }
    },
    "early": {
     "place": "School library · almost home time",
     "text": "You want to take a book home. But it is almost bus time. Mr. Osei is talking to Ms. Hale. You hold your book and wait. You feel jumpy.",
     "ask": "Bus time is soon. What do you do?",
     "talk": "What can you say when a grown-up is busy?",
     "choices": {
      "leave": {
       "label": "Put the book back and go",
       "impact": "You did not interrupt. That is polite. But you do not get your book.",
       "next": "Tomorrow, say, “Excuse me. Can I take this book?”",
       "close": "You can be polite and still ask."
      },
      "excuse": {
       "label": "Say, “Excuse me, Mr. Osei. My bus is soon.”",
       "impact": "You wait for a quiet moment. You use kind words. Mr. Osei can help you fast.",
       "next": "Say thank you. Then go to your bus.",
       "close": "“Excuse me” helps grown-ups hear you."
      },
      "callout": {
       "label": "Shout, “Mr. Osei! I need this now!”",
       "impact": "You are in a hurry. That is hard. But shouting is rude. He may ask you to wait.",
       "next": "Say, “Sorry. Excuse me. My bus is soon.”",
       "close": "Calm words work faster than shouting."
      }
     }
    }
   }
  },
  {
   "id": "adults-dishes",
   "title": "Dish duty, week three",
   "place": "Cooking class · community center",
   "text": "At cooking class, Chef Mensah reads out the jobs. For the third week in a row, you’re on dishes while Haruto gets to knead the dough. You love this class, but your jaw tightens. Chef is already handing out aprons.",
   "ask": "Your name is on the dish card again. What do you do?",
   "alt": "In a kitchen classroom, the cooking teacher holds up a paper while a classmate smiles and you stand with your arms crossed.",
   "talk": "Have you ever needed to ask a grown-up for a fair turn? How did you ask, or how could you?",
   "scene": {
    "bg": "cafe",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "coach",
      "neutral",
      "hold",
      "paper"
     ],
     [
      "k9",
      "happy",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "swap",
     "kind": "risky",
     "act": "grab",
     "to": 1,
     "label": "Swap your dish card with Haruto’s while Chef’s back is turned",
     "impact": "Wanting a turn at the fun part makes sense after three weeks of dishes. But swapping cards in secret takes Haruto’s job without asking, and Chef may notice the switch. Then the talk becomes about sneaking, not fairness.",
     "next": "Put the cards back and ask out loud instead: “Chef, could I get a cooking job next week?”",
     "close": "Asking openly gets you further than switching quietly."
    },
    {
     "id": "robot",
     "kind": "mixed",
     "act": "joke",
     "to": 1,
     "label": "Do the dishes, joking to Haruto, “Guess I’m the dish robot forever”",
     "impact": "You do the job, and the joke keeps things light. But Chef Mensah never hears that you want a change, so the list may stay the same. By week four, the joke can turn into a grumble.",
     "next": "After class, tell Chef directly: “I’ve had dishes three weeks. Could I try the dough next time?”",
     "close": "A joke can hide what you really want."
    },
    {
     "id": "askchef",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Do the dishes, then after class ask, “I’ve had dishes three weeks. Could I try cooking next time?”",
     "impact": "Doing the job first shows you’re a good sport. Asking later, with the facts, helps Chef see something he may have missed. Grown-ups running a busy class don’t always notice who gets which job.",
     "next": "If he says yes, thank him. If he forgets, remind him kindly at the start of the next class.",
     "close": "Grown-ups can’t fix what they haven’t noticed."
    }
   ],
   "levels": {
    "upper": {
     "text": "At cooking class, Chef Mensah reads out the jobs. For the third week in a row, you’re on dishes. Haruto gets to knead the dough again. Your jaw feels tight.",
     "ask": "Your name is on the dish card again. What do you do?",
     "talk": "Have you ever asked a grown-up for a fair turn? How did it go?",
     "choices": {
      "swap": {
       "label": "Swap your dish card with Haruto’s when Chef isn’t looking",
       "impact": "Three weeks of dishes is a lot, so wanting a turn makes sense. But swapping in secret takes Haruto’s job. If Chef notices, the talk is about sneaking.",
       "next": "Swap the cards back and ask, “Chef, could I get a cooking job next week?”",
       "close": "Asking out loud works better than switching in secret."
      },
      "robot": {
       "label": "Do the dishes and joke, “I’m the dish robot forever”",
       "impact": "You do the job, and the joke keeps it light. But Chef never hears that you want a change. The list may stay the same.",
       "next": "After class, tell Chef, “I’d like to try the dough next time.”",
       "close": "A joke can hide what you really want."
      },
      "askchef": {
       "label": "Do the dishes, then ask Chef for a cooking job next time",
       "impact": "Doing the job first shows you’re a good sport. Asking later helps Chef see what he missed. Busy grown-ups don’t always notice who got which job.",
       "next": "If he forgets, remind him kindly at the start of the next class.",
       "close": "Grown-ups can’t fix what they haven’t noticed."
      }
     }
    },
    "early": {
     "title": "Bowls again",
     "text": "You are at cooking class. Chef Mensah says, “You wash the bowls.” You washed bowls last time too. Haruto gets to mix again. You feel grumpy.",
     "ask": "Chef hands out aprons. What do you do?",
     "talk": "How can you ask a grown-up for a turn?",
     "choices": {
      "swap": {
       "label": "Switch jobs with Haruto when Chef isn’t looking",
       "impact": "You want a turn. That is fair. But switching without asking is not fair to Haruto.",
       "next": "Switch back. Ask Chef, “Can I mix next time?”",
       "close": "Ask out loud for a turn."
      },
      "robot": {
       "label": "Wash bowls and joke, “I always get bowls!”",
       "impact": "You do your job. That is good. But Chef does not know you want to mix.",
       "next": "After class, ask Chef, “Can I mix next time?”",
       "close": "Say what you want in kind words."
      },
      "askchef": {
       "label": "Wash bowls, then ask Chef for a turn to mix",
       "impact": "You do your job first. Then you ask nicely. Now Chef knows you want a turn.",
       "next": "If Chef forgets, ask again next time.",
       "close": "Grown-ups help more when they know."
      }
     }
    }
   }
  },
  {
   "id": "adults-restroom",
   "title": "Stay with the group",
   "place": "Science museum · class field trip",
   "text": "Before the museum trip, Ms. Varga said nobody leaves the group. Now the guide is talking about fossils, and you really need the restroom. You shift from foot to foot. Amara points down the hall. “Just go. Nobody will notice.”",
   "ask": "The guide keeps talking. What do you do?",
   "alt": "In a museum, your teacher talks to the group with one hand out while a friend points down the hall and you stand stiffly.",
   "talk": "What makes it hard to ask a grown-up for something you need? Who could you ask in a new place?",
   "adult": "teacher",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "teacher",
      "talk",
      "half"
     ],
     [
      "k7",
      "cheeky",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "whisper",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Slip over to Ms. Varga and whisper, “I need the restroom. What should I do?”",
     "impact": "It can feel awkward to interrupt, but this is exactly what grown-ups on a trip want to know. Ms. Varga can send a buddy or walk you there, so she always knows where everyone is. You get what you need, and the group stays together.",
     "next": "Go the way she says, come straight back, and let her know you’re back.",
     "close": "Asking for what your body needs is never a bother."
    },
    {
     "id": "sneak",
     "kind": "risky",
     "act": "walk",
     "label": "Slip away while everyone is looking at the fossils",
     "impact": "It does look close, and asking can feel embarrassing. But in a busy museum, Ms. Varga could count heads and come up one short. A few minutes of not knowing where you are could really worry her.",
     "next": "If you already left, go straight back and tell her, “Sorry, I went to the restroom. I should have asked.”",
     "close": "Grown-ups on a trip need to know where you are."
    },
    {
     "id": "holdit",
     "kind": "mixed",
     "act": "silent",
     "label": "Hold it and try to listen, squirming until the tour ends",
     "impact": "You followed the rule, and that shows you take it seriously. But it’s hard to hear much about fossils while you squirm, and waiting too long is hard on your body. Ms. Varga would almost certainly say yes.",
     "next": "Don’t wait for the end. Whisper to Ms. Varga now: “I need the restroom, please.”",
     "close": "Rules have room for what you truly need."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the museum trip, Ms. Varga said, “Nobody leaves the group.” Now you really need the restroom. You shift from foot to foot. Amara points down the hall. “Just go. Nobody will notice.”",
     "ask": "The guide keeps talking. What do you do?",
     "talk": "What makes it hard to ask a grown-up for something you need?",
     "choices": {
      "whisper": {
       "label": "Whisper to Ms. Varga, “I need the restroom. What should I do?”",
       "impact": "It can feel awkward, but teachers on trips want to know. Ms. Varga can send a buddy with you. That way she always knows where everyone is.",
       "next": "Go the way she says, and tell her when you’re back.",
       "close": "Asking for what your body needs is never a bother."
      },
      "sneak": {
       "label": "Slip away while everyone looks at the fossils",
       "impact": "It looks close, and asking feels embarrassing. But Ms. Varga could count and find one missing. Not knowing where you are would worry her.",
       "next": "Go right back and say, “Sorry, I went to the restroom. I should have asked.”",
       "close": "Grown-ups on trips need to know where you are."
      },
      "holdit": {
       "label": "Hold it and squirm until the tour ends",
       "impact": "You followed the rule, and that’s good. But it’s hard to listen while you squirm. Ms. Varga would almost surely say yes.",
       "next": "Don’t wait. Whisper to Ms. Varga now, “I need the restroom, please.”",
       "close": "Rules have room for what you really need."
      }
     }
    },
    "early": {
     "place": "Museum · class trip",
     "text": "Your class is at the museum. Ms. Varga says, “Stay with the group.” Now you need the bathroom. Amara points. “Just go!”",
     "ask": "You really need to go. What do you do?",
     "talk": "Who can you ask for help in a new place?",
     "choices": {
      "whisper": {
       "label": "Tell Ms. Varga, “I need the bathroom.”",
       "impact": "Ms. Varga is glad you told her. She sends a helper with you. She knows where you are.",
       "next": "Go with the helper. Then come right back.",
       "close": "It is always okay to ask to go."
      },
      "sneak": {
       "label": "Go by yourself without asking",
       "impact": "It looks close. But Ms. Varga counts the kids. She cannot find you, and she feels worried.",
       "next": "Go right back. Say, “Sorry. I should have asked.”",
       "close": "Grown-ups need to know where you are."
      },
      "holdit": {
       "label": "Hold it and wiggle until the end",
       "impact": "You follow the rule. That is good. But it is hard to listen. Waiting feels bad.",
       "next": "Tell Ms. Varga now. Say, “I need the bathroom.”",
       "close": "You can always ask to go."
      }
     }
    }
   }
  },
  {
   "id": "adults-scissors",
   "title": "Scissors for the other hand",
   "place": "Art class · community center",
   "text": "Ms. Ngata hands out scissors for the paper-lantern project. You’re left-handed, and these scissors pinch your fingers and chew the paper instead of snipping it. Lucía’s lantern already has neat slits. Yours looks ragged, and your eyes start to sting.",
   "ask": "Ms. Ngata is walking around the tables. What do you do?",
   "alt": "At an art table, the art teacher smiles and talks while a classmate looks over curiously and you hold up a ragged paper.",
   "talk": "What is something you need that a grown-up might not know about unless you tell them?",
   "scene": {
    "bg": "plain",
    "me": [
     "overwhelmed",
     "hold",
     "paper"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ],
     [
      "k10",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "keepgoing",
     "kind": "mixed",
     "act": "silent",
     "label": "Keep snipping and say nothing, even though your fingers are sore",
     "impact": "Sticking with it shows patience, and you might finish. But your lantern will look ragged, and Ms. Ngata won’t know why. She may think you rushed, when the real problem is the scissors.",
     "next": "When she walks by, ask, “Do you have any left-handed scissors? These aren’t working for me.”",
     "close": "Pushing through is good. Getting the right tool is better."
    },
    {
     "id": "lefty",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask Ms. Ngata, “Do you have scissors for left-handed people? These keep pinching.”",
     "impact": "This is a real need, and asking is how it gets met. Many art rooms keep a few left-handed pairs, and Ms. Ngata may not know who needs them. Even if she has none, she might help you find another way to cut.",
     "next": "Once you have the right tool, start a fresh lantern. At the next class, you can ask for the left-handed pair right away.",
     "close": "Asking for the right tool isn’t asking for too much."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "label": "Crumple the paper and say, “I’m just bad at art,” then stop",
     "impact": "Feeling frustrated when your work looks worse than Lucía’s is understandable. But the scissors are the problem, not you. Giving up means you miss the project, and Ms. Ngata never learns what went wrong.",
     "next": "Smooth out a new sheet and ask, “Do you have left-handed scissors? I think that’s the problem.”",
     "close": "Sometimes it’s the tool that’s the trouble, not you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Ngata hands out scissors for paper lanterns. You’re left-handed, and these scissors pinch. They chew the paper instead of snipping it. Lucía’s lantern looks neat. Yours looks ragged, and your eyes sting.",
     "ask": "Ms. Ngata is walking around. What do you do?",
     "talk": "What do you need that a grown-up might not know unless you tell them?",
     "choices": {
      "keepgoing": {
       "label": "Keep snipping and say nothing, even though it pinches",
       "impact": "Sticking with it shows patience. But your lantern will look ragged, and Ms. Ngata won’t know why. She might think you rushed.",
       "next": "When she walks by, ask, “Do you have left-handed scissors?”",
       "close": "Pushing through is good. The right tool is better."
      },
      "lefty": {
       "label": "Ask, “Do you have scissors for left-handed people?”",
       "impact": "Asking is how a real need gets met. Many art rooms have a few lefty pairs. Ms. Ngata may not know who needs them.",
       "next": "Get the right scissors and start a fresh lantern. Ask for them first thing next time.",
       "close": "Asking for the right tool is not asking for too much."
      },
      "quit": {
       "label": "Crumple it up and say, “I’m bad at art”",
       "impact": "It’s frustrating when your work looks worse. But the scissors are the problem, not you. Giving up means you miss the project.",
       "next": "Get a new sheet and ask, “Do you have left-handed scissors?”",
       "close": "Sometimes the tool is the trouble, not you."
      }
     }
    },
    "early": {
     "text": "At art class, Ms. Ngata gives out scissors. You cut with your left hand. These scissors pinch. Your paper looks bumpy. You want to cry.",
     "ask": "Ms. Ngata walks by. What do you do?",
     "talk": "What do you need help with that grown-ups might not know?",
     "choices": {
      "keepgoing": {
       "label": "Keep snipping and say nothing",
       "impact": "You keep trying. That is good. But your fingers get sore. Ms. Ngata does not know why.",
       "next": "Ask, “Do you have scissors for lefties?”",
       "close": "Keep trying, and ask for help too."
      },
      "lefty": {
       "label": "Ask, “Do you have scissors for my left hand?”",
       "impact": "Ms. Ngata looks for the right scissors. They fit your hand. Snipping gets easier.",
       "next": "Say thank you. Then try your lantern again.",
       "close": "It is okay to ask for what you need."
      },
      "quit": {
       "label": "Crumple it up and say, “I’m bad at art”",
       "impact": "You feel mad. That makes sense. But you are not bad at art. The scissors are wrong.",
       "next": "Get new paper. Ask for left-hand scissors.",
       "close": "Sometimes the tool is the problem."
      }
     }
    }
   }
  },
  {
   "id": "adults-piano",
   "title": "One more week on this song",
   "place": "Mr. Asante’s front room · piano lesson",
   "text": "You play the whole piece without one stop, sure that today you’ll get a new song. Mr. Asante smiles and says, “Good. Let’s do one more week on this one.” It’s been a month already. Your shoulders drop, and a groan rises in your throat.",
   "ask": "Mr. Asante is turning the page back. What do you say?",
   "alt": "In a front room, your piano teacher talks kindly with one hand out while you sit with your arms crossed.",
   "talk": "When a grown-up decides something you disagree with, how can you ask about it? What makes a question sound respectful?",
   "scene": {
    "bg": "home",
    "me": [
     "pout",
     "crossed"
    ],
    "them": [
     [
      "counselor",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "boring",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Groan, “This is so boring. I already know it,” and play the next part fast and sloppy",
     "impact": "After a month, wanting something new makes sense. But playing sloppy to prove a point can make it look like you aren’t ready yet. Mr. Asante may hear the attitude more than the progress.",
     "next": "Try again: “Sorry. I just really want a new piece. What do you still hear that needs work?”",
     "close": "Showing you’re ready works better than saying it."
    },
    {
     "id": "whatneeds",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask, “What do you still hear that needs work? I’d really like to start something new.”",
     "impact": "You say what you want and show you care about the answer. Mr. Asante may point to something you can’t hear yet, like the quiet parts or the timing. Then the week has a clear goal instead of feeling like a repeat.",
     "next": "Practice that exact thing this week. At the next lesson, ask, “Did that part sound better?”",
     "close": "A good question turns “not yet” into a plan."
    },
    {
     "id": "okay",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Say, “Okay,” then barely practice it at home this week",
     "impact": "You kept the lesson pleasant, and that’s worth something. But you don’t know why he wants another week, so practice feels pointless. The next lesson may sound the same, and you could be stuck even longer.",
     "next": "Before the next lesson, plan one question to ask him: “What should I fix so I can move on?”",
     "close": "Agreeing out loud doesn’t help if you give up inside."
    }
   ],
   "levels": {
    "upper": {
     "text": "You play the whole song without one stop. You’re sure you’ll get a new song today. But Mr. Asante says, “Good. One more week on this one.” It’s been a month. Your shoulders drop.",
     "ask": "Mr. Asante turns the page back. What do you say?",
     "talk": "When a grown-up decides something you don’t like, how can you ask about it?",
     "choices": {
      "boring": {
       "label": "Groan, “This is so boring,” and play the next part sloppy",
       "impact": "After a month, wanting a new song makes sense. But sloppy playing makes it look like you aren’t ready. Mr. Asante hears the attitude, not the progress.",
       "next": "Try, “Sorry. What do I still need to fix to move on?”",
       "close": "Showing you’re ready works better than saying it."
      },
      "whatneeds": {
       "label": "Ask, “What do I still need to work on? I’d love a new song.”",
       "impact": "You say what you want and show you care. Mr. Asante can tell you what he hears. Now the week has a clear goal.",
       "next": "Practice that part this week. Next time, ask, “Did that sound better?”",
       "close": "A good question turns “not yet” into a plan."
      },
      "okay": {
       "label": "Say, “Okay,” then barely practice at home",
       "impact": "You kept the lesson friendly. But you don’t know what to fix, so practice feels pointless. You could be stuck even longer.",
       "next": "At the next lesson, ask, “What should I fix so I can move on?”",
       "close": "Saying okay doesn’t help if you give up inside."
      }
     }
    },
    "early": {
     "title": "The same song again",
     "place": "Piano lesson · after school",
     "text": "You play your song all the way through. You want a new song now. Mr. Asante says, “Let’s play this one more week.” You feel grumpy.",
     "ask": "Mr. Asante is waiting. What do you say?",
     "talk": "What can you say when you don’t like a grown-up’s plan?",
     "choices": {
      "boring": {
       "label": "Say, “This is boring!” and bang the keys",
       "impact": "You want a new song. That makes sense. But banging keys sounds rude. Mr. Asante thinks you are not ready.",
       "next": "Say, “Sorry. What do I need to fix?”",
       "close": "Kind words get you further."
      },
      "whatneeds": {
       "label": "Ask, “What do I need to fix first?”",
       "impact": "Mr. Asante shows you the tricky part. Now you know what to practice. A new song gets closer.",
       "next": "Practice the tricky part at home this week.",
       "close": "Asking why in a kind way helps."
      },
      "okay": {
       "label": "Say “Okay,” but do not practice at home",
       "impact": "You were polite. That is good. But you did not practice. You stay on the same song.",
       "next": "Ask Mr. Asante, “What part should I practice?”",
       "close": "Saying okay means trying too."
      }
     }
    }
   }
  }
 ]
});
