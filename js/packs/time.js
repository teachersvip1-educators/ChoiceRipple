/* ChoiceLabs — Time and keeping promises (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js time */
CRData.pack({
 "topic": "time",
 "scenarios": [
  {
   "id": "time-carpool",
   "title": "Third morning this week",
   "place": "Front door · 7:45 a.m.",
   "text": "You’re still hunting for your left sneaker when Tariq knocks. His dad drives you both to school, and this is the third morning this week they’ve had to wait. Through the window you can see the car running. Your cheeks get hot.",
   "ask": "Tariq is at the door. What do you do?",
   "alt": "In a living room, your neighbor Tariq stands with his hands on his hips while you rub the back of your neck.",
   "talk": "What part of your morning slows you down the most? What could you set up the night before?",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k5",
      "annoyed",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "chill",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Relax, we’ve got time,” then keep looking for your shoe",
     "impact": "Trying to lighten the mood makes sense when you feel rushed. But Tariq and his dad have waited all week, so a joke can sound like their time doesn’t matter. They could start running late because of you.",
     "next": "Grab the shoe, then say, “Sorry, that wasn’t funny. You’ve waited a lot this week.” Tonight, put your shoes by the door.",
     "close": "A quick sorry goes further than a joke when someone is waiting."
    },
    {
     "id": "sorry",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Sorry I’m late again. Tomorrow I’ll be ready,” and set your things by the door tonight",
     "impact": "You name the problem before anyone has to. Tariq and his dad hear that you noticed, and setting things out the night before fixes what actually slows you down. Mornings get easier when the hunting happens at night.",
     "next": "Before bed, line up your shoes, backpack and jacket by the door. Tomorrow, be outside two minutes before the car comes.",
     "close": "Being on time usually starts the night before."
    },
    {
     "id": "rush",
     "kind": "mixed",
     "act": "silent",
     "label": "Rush out to the car and hope nobody brings it up",
     "impact": "Hurrying shows you care about not making them later. But saying nothing can make it seem like you didn’t notice, and nothing changes for tomorrow. The same shoe hunt could happen all over again.",
     "next": "In the car, say, “Sorry about this week. I’m going to set my stuff out the night before.” Then do it tonight.",
     "close": "Noticing out loud is the first step to changing it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are still looking for your left sneaker when Tariq knocks. His dad drives you both to school. This is the third morning this week they have waited for you. You can see the car running. Your cheeks get hot.",
     "ask": "Tariq is at the door. What do you do?",
     "talk": "What slows you down in the morning? What could you get ready the night before?",
     "choices": {
      "chill": {
       "label": "Laugh and say, “Relax, we have time,” and keep looking",
       "impact": "You feel rushed, so a joke is easy. But they have waited all week. A joke can sound like their time doesn’t matter.",
       "next": "Say, “Sorry, that wasn’t funny. You’ve waited a lot.” Tonight, put your shoes by the door.",
       "close": "A quick sorry beats a joke when someone is waiting."
      },
      "sorry": {
       "label": "Say, “Sorry I’m late again. I’ll be ready tomorrow,” and set things out tonight",
       "impact": "You say it before anyone has to. Tariq and his dad know you noticed. Setting out your shoes and bag tonight fixes the real problem.",
       "next": "Before bed, line up your shoes, backpack and jacket by the door. Be outside before the car comes.",
       "close": "Being on time starts the night before."
      },
      "rush": {
       "label": "Rush out to the car and hope nobody says anything",
       "impact": "Hurrying shows you care. But saying nothing makes it look like you didn’t notice. Tomorrow could go the same way.",
       "next": "In the car, say, “Sorry about this week. I’ll get my stuff ready at night.” Then do it.",
       "close": "Saying you noticed is the first step."
      }
     }
    },
    "early": {
     "text": "You can’t find your shoe. Tariq knocks on the door. His dad drives you both to school. They have waited for you all week.",
     "ask": "Tariq is waiting. What do you do?",
     "talk": "What makes you slow in the morning?",
     "choices": {
      "chill": {
       "label": "Laugh, say “Relax!” and keep looking",
       "impact": "A joke feels easy. But they waited a lot. Tariq may think you don’t care.",
       "next": "Say, “Sorry, Tariq.” Put your shoes by the door tonight.",
       "close": "Say sorry when someone waits for you."
      },
      "sorry": {
       "label": "Say, “Sorry I’m late. I’ll be ready tomorrow.”",
       "impact": "Tariq feels better. You have a plan. Tomorrow will be easier.",
       "next": "Tonight, put your shoes and bag by the door.",
       "close": "Get ready the night before."
      },
      "rush": {
       "label": "Run to the car and say nothing",
       "impact": "You hurry. That is good. But Tariq does not know you are sorry.",
       "next": "In the car, say, “Sorry you had to wait.”",
       "close": "Tell people when you notice."
      }
     }
    }
   }
  },
  {
   "id": "time-twice",
   "title": "Two yeses for Saturday",
   "place": "Your room · Friday night",
   "text": "It’s Friday night, and you just realized something. You told your cousin Paloma you’d help her bake for a family party on Saturday afternoon. Then you told Kwame you’d build his rocket kit with him, also on Saturday afternoon. Your stomach drops.",
   "ask": "You can’t be in two places. What do you do?",
   "alt": "In a bedroom at night, you hold your head with both hands under a big question mark.",
   "talk": "Have you ever said yes to two things at once? How do you keep track of what you’ve agreed to?",
   "scene": {
    "bg": "room",
    "me": [
     "alarmed",
     "headHold"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "both",
     "kind": "mixed",
     "act": "think",
     "label": "Plan to do both: bake for an hour, then rush over to Kwame’s",
     "impact": "Wanting to keep both promises is a good instinct. But splitting the day means you leave Paloma halfway through and show up late and rushed at Kwame’s. Both of them get less of you than they were counting on.",
     "next": "Pick one for the whole afternoon. Then tell the other person tonight and offer a real new time.",
     "close": "Half of two plans can feel like none of either."
    },
    {
     "id": "sick",
     "kind": "risky",
     "act": "lie",
     "label": "Text Kwame in the morning that you feel sick, and go bake with Paloma",
     "impact": "Saying you’re sick feels easier than admitting you mixed things up. But Kwame might check on you later, and the story is hard to keep straight. If he finds out, your next yes may mean less to him.",
     "next": "Tell the truth instead: “I double-booked by mistake. I’m really sorry. Can we build it Sunday?”",
     "close": "A true “I mixed up” is easier to forgive than a made-up excuse."
    },
    {
     "id": "call",
     "kind": "strong",
     "act": "phone",
     "label": "Call Kwame tonight: “I told Paloma yes first. I’m sorry I mixed up. Can we build it Sunday?”",
     "impact": "Paloma asked first, so keeping her plan is fair. Calling tonight, not tomorrow, gives Kwame time to make other plans, and offering Sunday shows you still want to come. Most friends can handle a mix-up when you tell them early.",
     "next": "Write plans on a calendar or in a notebook as soon as you say yes, so you can check before you say yes again.",
     "close": "Owning a mix-up early is part of keeping your word."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s Friday night, and you just noticed a problem. You told your cousin Paloma you’d help her bake on Saturday afternoon. You also told your friend Kwame you’d build his rocket kit with him then.",
     "ask": "You can’t be in two places. What do you do?",
     "talk": "Have you ever said yes to two things at once? How could you keep track of your plans?",
     "choices": {
      "both": {
       "label": "Plan to do both: bake for an hour, then rush to Kwame’s",
       "impact": "Wanting to keep both promises is kind. But you leave Paloma halfway and show up late at Kwame’s. Both of them get only part of you.",
       "next": "Pick one for the whole afternoon. Tell the other person tonight, and offer a new time.",
       "close": "Half of two plans can feel like none."
      },
      "sick": {
       "label": "Tell Kwame tomorrow that you feel sick, and go bake",
       "impact": "Saying you’re sick feels easier than saying you mixed up. But the story is hard to keep straight. If Kwame finds out, he may not trust your next yes.",
       "next": "Tell the truth: “I mixed up my plans. I’m sorry. Can we build it Sunday?”",
       "close": "“I mixed up” is easier to forgive than a fib."
      },
      "call": {
       "label": "Call Kwame tonight: “I told Paloma yes first. Sorry! Can we build it Sunday?”",
       "impact": "Paloma asked first, so keeping her plan is fair. Calling tonight gives Kwame time to plan. Asking about Sunday shows you still want to come.",
       "next": "Write your plans on a calendar as soon as you say yes. Check it before you say yes again.",
       "close": "Telling the truth early helps you keep your word."
      }
     }
    },
    "early": {
     "text": "Oh no! You said you would bake with your cousin Paloma on Saturday. You also said you would play at Kwame’s house on Saturday.",
     "ask": "You can’t do both. What do you do?",
     "talk": "How do you remember your plans?",
     "choices": {
      "both": {
       "label": "Try to do both and rush",
       "impact": "You want to keep both. But you rush. You leave Paloma early and get to Kwame’s late.",
       "next": "Pick one. Tell the other friend you are sorry.",
       "close": "Rushing makes both plans short."
      },
      "sick": {
       "label": "Tell Kwame you feel sick",
       "impact": "That is not true. It feels easier now. But Kwame may feel sad when he finds out.",
       "next": "Tell the truth. Say, “I mixed up. Can we play Sunday?”",
       "close": "The truth is best, even after a mix-up."
      },
      "call": {
       "label": "Call Kwame, say sorry, and ask about Sunday",
       "impact": "Paloma asked first. Kwame hears the truth from you. Now you can play on Sunday.",
       "next": "Ask a grown-up to help you write your plans on a calendar.",
       "close": "Tell the truth fast when you mix up."
      }
     }
    }
   }
  },
  {
   "id": "time-bridge",
   "title": "Two weeks to build a bridge",
   "place": "Kitchen · Sunday evening",
   "text": "Your teacher, Mr. Ito, just assigned the big project: a craft-stick bridge that can hold a stack of books, due in two weeks. Dad reads the sheet at the table. “So what’s your plan?” Two weeks feels like forever, but your mind goes blank.",
   "ask": "Dad is waiting for your answer. What do you say?",
   "alt": "In a kitchen, Dad holds a paper across the table with a curious look while you rest your chin on your hand.",
   "talk": "What big job have you had to plan? What helps you break a big job into small steps?",
   "scene": {
    "bg": "home",
    "me": [
     "hopeful",
     "chin"
    ],
    "them": [
     [
      "dad",
      "curious",
      "hold",
      "paper"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "steps",
     "kind": "strong",
     "act": "ask",
     "label": "Ask Dad, “Can you help me split it into steps on the calendar?” and pick a start for tomorrow",
     "impact": "A big project feels smaller in pieces: draw it, gather sticks, build, test. Putting each piece on a day means you’ll know if you fall behind while there’s still time to fix it. Asking for help with a plan isn’t asking someone to do the work.",
     "next": "Write the steps on the calendar tonight, with testing a few days before it’s due. Then do step one tomorrow, even if it takes ten minutes.",
     "close": "Big projects get done one small step at a time."
    },
    {
     "id": "later",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “It’s two whole weeks away,” and head outside",
     "impact": "Two weeks really does sound like plenty, and wanting a break is natural. But days fill up with practice, homework and weekends, and glue needs time to dry. Projects started late often end in a rushed night with no time to test.",
     "next": "Come back in and pick one first step for tomorrow, like drawing your bridge or counting how many sticks you need.",
     "close": "Two weeks goes fast when nothing is planned."
    },
    {
     "id": "little",
     "kind": "mixed",
     "act": "calm",
     "label": "Tell Dad, “I’ll just do a little every day,” without picking what or when",
     "impact": "Working a little each day is a smart idea. But without steps, “a little” can turn into nothing on busy days, and it’s hard to tell whether you’re on track. Many people find out they’re behind only when it’s too late.",
     "next": "Turn “a little” into a list: write what you’ll do each day, and check it off when it’s done.",
     "close": "A plan you can check off beats a plan in your head."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Ito just gave out a big project. You need to build a bridge from craft sticks that can hold some books. It’s due in two weeks. Dad reads the sheet and asks, “So what’s your plan?” Your mind goes blank.",
     "ask": "Dad is waiting. What do you say?",
     "talk": "What big job have you had to plan? What helps you break a big job into small steps?",
     "choices": {
      "steps": {
       "label": "Ask Dad, “Can you help me split it into steps on the calendar?”",
       "impact": "A big project feels smaller in pieces: draw it, get sticks, build, test. Each piece gets its own day. That way you know if you fall behind.",
       "next": "Write the steps on the calendar tonight. Do step one tomorrow, even if it only takes ten minutes.",
       "close": "Big projects get done one small step at a time."
      },
      "later": {
       "label": "Say, “It’s two whole weeks away,” and go outside",
       "impact": "Two weeks sounds like a lot, and you want a break. But days go fast, and glue takes time to dry. Late starts often end in a rushed night.",
       "next": "Come back and pick one first step for tomorrow, like drawing your bridge.",
       "close": "Two weeks goes fast when nothing is planned."
      },
      "little": {
       "label": "Say, “I’ll just do a little every day,” with no list",
       "impact": "A little each day is a good idea. But without a list, busy days can turn into nothing. It’s hard to tell if you’re on track.",
       "next": "Make a list of what you will do each day. Check off each one when it’s done.",
       "close": "A list you can check beats a plan in your head."
      }
     }
    },
    "early": {
     "text": "Your class is making stick bridges. Yours is due in two weeks. Dad asks, “What is your plan?” You don’t know where to start.",
     "ask": "What do you tell Dad?",
     "talk": "What big job did you do in small steps?",
     "choices": {
      "steps": {
       "label": "Ask Dad to help you make small steps",
       "impact": "Small steps feel easy. You do one each day. Then the bridge gets done.",
       "next": "Do step one tomorrow. Draw your bridge.",
       "close": "Big jobs get done one step at a time."
      },
      "later": {
       "label": "Say, “That is a long time,” and go play",
       "impact": "Playing is fun. But two weeks go fast. Then you have to rush.",
       "next": "Come back and pick one small step for tomorrow.",
       "close": "Start early, and you won’t have to rush."
      },
      "little": {
       "label": "Say, “I’ll do a little every day.”",
       "impact": "That is a good idea. But you might forget what to do. Some days you may skip it.",
       "next": "Make a list with Dad. Check each thing when it’s done.",
       "close": "A list helps you remember."
      }
     }
    }
   }
  },
  {
   "id": "time-crew",
   "title": "Lights or chess?",
   "place": "School hallway · after the last bell",
   "text": "Ms. Ferreira stops you at your locker. “You’d be perfect to run the lights for the spring play. Rehearsals are Tuesdays and Thursdays.” Those are your chess club days, and the big tournament is next month. You love both, and your chest feels tight.",
   "ask": "Ms. Ferreira is waiting for an answer. What do you say?",
   "alt": "In a school hallway, your teacher talks hopefully with one hand out while you rub the back of your neck.",
   "talk": "When have you had to pick between two good things? How did you decide?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "teacher",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "both",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Sure, I can do both!” and figure it out later",
     "impact": "Saying yes to something exciting feels great, and you don’t want to let her down. But you can’t be in two rooms on Tuesday. You might end up rushing between them, missing chess practice before the tournament and arriving late to rehearsals.",
     "next": "Go back tomorrow and be honest: “I said yes too fast. Tuesdays and Thursdays are chess. Is there another way I could help?”",
     "close": "A kind no is easier on people than a yes you can’t keep."
    },
    {
     "id": "no",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “Thanks for asking me! Those are my chess days, so I can’t. Could I help on a weekend build day?”",
     "impact": "You thank her and give a clear answer with a real reason, which helps her find someone else in time. Offering a smaller way to help shows you mean it. Saying no to one good thing is how you get to do another one well.",
     "next": "If lights sound fun, ask whether you could watch one rehearsal after the tournament, or sign up for next year’s play.",
     "close": "A kind, clear no makes room for the yes you already gave."
    },
    {
     "id": "maybe",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “Maybe, I’ll think about it,” and then avoid her hallway for a week",
     "impact": "Taking time to think is fair, and you didn’t promise something you can’t do. But avoiding her leaves Ms. Ferreira waiting while rehearsals start, and she may run out of time to find someone else.",
     "next": "Give a clear answer by tomorrow: “I thought about it, and I need to stick with chess this spring. Thanks for asking me.”",
     "close": "Thinking it over is good. Leaving someone waiting isn’t."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Ferreira stops you in the hallway. “Would you run the lights for the spring play? We practice Tuesdays and Thursdays.” Those are your chess club days. The big chess tournament is next month. You love both.",
     "ask": "Ms. Ferreira is waiting. What do you say?",
     "talk": "When have you had to pick between two fun things? How did you choose?",
     "choices": {
      "both": {
       "label": "Say, “Sure, I can do both!”",
       "impact": "Saying yes feels great, and you don’t want to let her down. But you can’t be in two rooms at once. You might miss chess practice and be late for the play.",
       "next": "Go back tomorrow and say, “I said yes too fast. Those are my chess days. Can I help another way?”",
       "close": "A kind no is better than a yes you can’t keep."
      },
      "no": {
       "label": "Say, “Thanks! Those are my chess days, so I can’t. Could I help on a weekend?”",
       "impact": "You thank her and give a clear answer. Now she has time to find someone else. Offering to help on a weekend shows you care.",
       "next": "If lights sound fun, ask if you can try it next year, after your tournament.",
       "close": "Saying no to one thing can mean yes to another."
      },
      "maybe": {
       "label": "Say, “Maybe,” and then stay away from her for a week",
       "impact": "Thinking about it is fair, and you didn’t make a promise you can’t keep. But she is left waiting, and practice starts soon.",
       "next": "Give a clear answer by tomorrow: “I need to stick with chess this spring. Thank you for asking.”",
       "close": "Think it over, but don’t leave someone waiting."
      }
     }
    },
    "early": {
     "title": "Paint or chess?",
     "text": "Ms. Ferreira asks, “Can you help paint for the play at recess?” But at recess, you go to chess club. You like both a lot.",
     "ask": "What do you tell Ms. Ferreira?",
     "talk": "What two fun things did you have to pick from?",
     "choices": {
      "both": {
       "label": "Say, “Yes! I can do both!”",
       "impact": "You want to say yes. But recess is short. You can’t paint and play chess too.",
       "next": "Go back and say, “Sorry, I can’t do both.”",
       "close": "Only say yes if you can do it."
      },
      "no": {
       "label": "Say, “Thank you! I have chess. Maybe next time?”",
       "impact": "Ms. Ferreira knows now. She can ask someone else. You still get to play chess.",
       "next": "Ask if you can help paint on another day.",
       "close": "A kind no is okay."
      },
      "maybe": {
       "label": "Say, “Maybe,” and then stay away from her",
       "impact": "You don’t want to say no. But she keeps waiting. She does not know what to do.",
       "next": "Go tell her, “I will do chess. Thank you for asking.”",
       "close": "Don’t leave someone waiting."
      }
     }
    }
   }
  },
  {
   "id": "time-fort",
   "title": "Fort night, too tired",
   "place": "Living room · 8 p.m.",
   "text": "This morning you promised your brother Kai, who is five, a blanket fort after your homework. Homework took forever, and now your eyes are heavy and you just want to flop on the couch. Kai runs in with his hands pressed together. “Is it fort time now?”",
   "ask": "Kai is waiting. What do you do?",
   "alt": "In a living room, your little brother clasps his hands hopefully while you shrug.",
   "talk": "What promise have you made that got hard to keep? What did you do about it?",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "shrug"
    ],
    "them": [
     [
      "k2",
      "hopeful",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "quick",
     "kind": "mixed",
     "act": "help",
     "label": "Throw one blanket over two chairs and say, “There. Fort’s done.”",
     "impact": "You did keep your word, and that matters. But a rushed fort and a tired sigh can tell Kai the promise was a chore. He might still feel let down even though the fort is there.",
     "next": "Climb inside with him for one story or one game. Ten real minutes mean more to him than a big fort you leave right away.",
     "close": "Keeping a promise is also about how you keep it."
    },
    {
     "id": "tomorrow",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Tomorrow, okay?” and head to your room",
     "impact": "Being worn out is real, and sometimes plans do need to move. But a quick “tomorrow” and a closed door can feel like a broken promise to a five-year-old. If it happens often, he may stop believing your “I promise.”",
     "next": "Go back and sit with him: “I’m really tired, and I’m sorry. Can we build a giant fort first thing Saturday? Let’s put it on the fridge.”",
     "close": "Moving a promise is fine when you move it together."
    },
    {
     "id": "small",
     "kind": "strong",
     "act": "kind",
     "label": "Tell Kai, “I’m really tired. Let’s do a tiny fort and one story now, and a giant one Saturday.”",
     "impact": "You’re honest about how you feel and still keep part of the promise tonight. Kai gets a real fort moment and something to look forward to. Little kids usually handle a change better when it comes with a plan.",
     "next": "Write “Giant fort, Saturday” on a sticky note with Kai and put it on his door. Then keep that one.",
     "close": "An honest change, kept, still counts as keeping your word."
    }
   ],
   "levels": {
    "upper": {
     "text": "This morning you promised your little brother Kai a blanket fort after homework. Homework took forever. Now you are tired and want to flop on the couch. Kai runs in with his hands together. “Is it fort time?”",
     "ask": "Kai is waiting. What do you do?",
     "talk": "Have you made a promise that got hard to keep? What did you do?",
     "choices": {
      "quick": {
       "label": "Throw one blanket over two chairs and say, “There. Done.”",
       "impact": "You kept your word, and that matters. But a rushed fort and a sigh can make Kai feel like a chore. He may still feel let down.",
       "next": "Climb inside the fort with him for one story. Ten happy minutes mean a lot to him.",
       "close": "How you keep a promise matters too."
      },
      "tomorrow": {
       "label": "Say, “Tomorrow, okay?” and go to your room",
       "impact": "Being tired is real. But a quick “tomorrow” can feel like a broken promise to Kai. If it happens a lot, he may stop believing you.",
       "next": "Go back and say, “I’m tired and I’m sorry. Can we build a giant fort Saturday morning?”",
       "close": "Change a promise together, not alone."
      },
      "small": {
       "label": "Say, “I’m tired. Can we do a tiny fort now and a giant one Saturday?”",
       "impact": "You are honest about being tired. You still keep part of your promise tonight. Kai has something fun to look forward to.",
       "next": "Make a note with Kai that says “Giant fort Saturday.” Then keep it.",
       "close": "An honest change still keeps your word."
      }
     }
    },
    "early": {
     "text": "You told your little brother Kai, “We can build a fort tonight.” Now you are very tired. Kai asks, “Is it fort time?”",
     "ask": "Kai is waiting. What do you do?",
     "talk": "Did you ever make a promise that got hard?",
     "choices": {
      "quick": {
       "label": "Make a fast fort and walk away",
       "impact": "You made the fort. That is good. But Kai wanted to play with you.",
       "next": "Sit in the fort with Kai for one story.",
       "close": "Play with him, not just for him."
      },
      "tomorrow": {
       "label": "Say, “Tomorrow,” and go to your room",
       "impact": "You are tired. That is okay. But Kai feels sad. He thought you would play.",
       "next": "Go back. Say, “Sorry, Kai. Let’s pick a day.”",
       "close": "Talk with Kai when plans change."
      },
      "small": {
       "label": "Say, “I’m tired. Let’s make a small fort now.”",
       "impact": "You tell the truth. You still play a little. Kai is happy.",
       "next": "Plan a big fort with Kai for Saturday.",
       "close": "A small fort still keeps your promise."
      }
     }
    }
   }
  },
  {
   "id": "time-tomatoes",
   "title": "Twenty minutes past four",
   "place": "Ruben’s backyard · after school",
   "text": "You and Ruben are kicking a ball in his backyard, right next door to your house, when you glance at his porch clock. It’s 4:20. This morning you told Grandma you’d help her plant tomatoes at four. Your stomach flips. Ruben grins. “Next goal wins!”",
   "ask": "Grandma is right next door. What do you do?",
   "alt": "In a backyard, your friend Ruben happily holds a ball while you hold your head with both hands.",
   "talk": "What helps you remember a time you promised to be somewhere? What do you do when you lose track of time?",
   "adult": "grandma",
   "scene": {
    "bg": "field",
    "me": [
     "alarmed",
     "headHold"
    ],
    "them": [
     [
      "k9",
      "happy",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "go",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Tell Ruben, “I have to go,” then find Grandma: “I’m sorry I’m late. I lost track of time.”",
     "impact": "Leaving a fun game is hard, but going now means you still help with most of the planting. Saying what happened, without an excuse, makes it easy for Grandma to forgive. She learns you come back to a promise even when you slip.",
     "next": "Next time, set an alarm or ask for a reminder: “Can you call me at ten to four?”",
     "close": "Late and honest is better than late with an excuse."
    },
    {
     "id": "finish",
     "kind": "mixed",
     "act": "walk",
     "label": "Play until someone scores, then go help without mentioning the time",
     "impact": "You do go help, which matters. But Grandma started on her own and may wonder if you forgot. Saying nothing about being late leaves her guessing instead of knowing you care.",
     "next": "When you get there, say, “Sorry I’m late. I lost track. What should I do first?”",
     "close": "Showing up late goes better with a quick sorry."
    },
    {
     "id": "keep",
     "kind": "risky",
     "act": "ignore",
     "label": "Keep playing and tell yourself Grandma probably doesn’t mind",
     "impact": "The game is fun, and it’s easy to think a small promise doesn’t matter much. But Grandma may have saved the planting just to do it with you. Waiting and wondering could hurt her feelings more than a late start.",
     "next": "Go now, even if it’s late: “Grandma, I’m sorry. I forgot the time. Is there still planting left?”",
     "close": "Small promises matter to the people who wait for them."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Ruben are kicking a ball in his backyard, next door to your house. You look at his porch clock. It’s 4:20! This morning you told Grandma you’d help her plant tomatoes at four. Ruben grins. “Next goal wins!”",
     "ask": "Grandma is right next door. What do you do?",
     "talk": "What helps you remember when you promised to be somewhere?",
     "choices": {
      "go": {
       "label": "Tell Ruben, “I have to go,” and tell Grandma, “Sorry I’m late. I lost track.”",
       "impact": "Leaving a fun game is hard. But you still help with most of the planting. Grandma hears the truth, so she knows she can count on you.",
       "next": "Next time, ask someone to remind you: “Can you call me at ten to four?”",
       "close": "Late and honest is better than late with an excuse."
      },
      "finish": {
       "label": "Play until someone scores, then go help and say nothing",
       "impact": "You do go help, and that matters. But Grandma started alone and may wonder if you forgot. Saying nothing leaves her guessing.",
       "next": "When you get there, say, “Sorry I’m late. What should I do first?”",
       "close": "A quick sorry makes late feel better."
      },
      "keep": {
       "label": "Keep playing and think Grandma won’t mind",
       "impact": "The game is fun, and it seems like a small promise. But Grandma may be waiting to plant with you. Waiting can hurt her feelings.",
       "next": "Go now, even if it’s late. Say, “Sorry, Grandma. I forgot the time. Can I still help?”",
       "close": "Small promises matter to the people waiting."
      }
     }
    },
    "early": {
     "text": "You are playing ball at Ruben’s house next door. You told Grandma you would help her plant at four. Now it is after four!",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "How do you remember when it is time to go?",
     "choices": {
      "go": {
       "label": "Say bye to Ruben and go help Grandma",
       "impact": "You stop a fun game. That is hard. But Grandma is so glad you came.",
       "next": "Say, “Sorry I’m late, Grandma.”",
       "close": "Go when you said you would."
      },
      "finish": {
       "label": "Play one more goal, then go",
       "impact": "You do go help. That is good. But Grandma waits longer. She starts alone.",
       "next": "Say, “Sorry I’m late. Can I help now?”",
       "close": "Say sorry when you are late."
      },
      "keep": {
       "label": "Keep playing and don’t go",
       "impact": "The game is fun. But Grandma waits and waits. She may feel sad.",
       "next": "Go now. Say, “Sorry, Grandma. Can I still help?”",
       "close": "Grandma counts on you."
      }
     }
    }
   }
  },
  {
   "id": "time-tournament",
   "title": "Two rounds to go",
   "place": "Public library · Saturday tournament",
   "text": "You promised Samira you’d stay for her whole chess tournament at the library. After two hours of silent games, there are still two rounds left. Your legs feel restless and your stomach growls. Between games, Samira looks over at you with her hands clasped.",
   "ask": "Samira’s next game starts soon. What do you do?",
   "alt": "In a library, your friend Samira clasps her hands nervously while you rest your chin on your hand.",
   "talk": "When have you kept a promise even though it got long or boring? How did it feel afterward?",
   "scene": {
    "bg": "library",
    "me": [
     "down",
     "chin"
    ],
    "them": [
     [
      "k6",
      "nervous",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "leave",
     "kind": "risky",
     "act": "walk",
     "label": "Slip out during her next game and text her, “Had to go, good luck!”",
     "impact": "Two hours is a long time to sit quietly, and being bored is real. But Samira may look up and find your seat empty in the middle of a hard round. She was counting on a friendly face, and the promise mattered to her.",
     "next": "If you truly can’t stay, tell her face to face between rounds: “I’m so sorry, I have to go. Tell me everything tonight.” Then call her.",
     "close": "Leaving quietly can feel big to the person who looks up."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "kind",
     "label": "Grab a snack, stay to the end, and give Samira a thumbs-up between rounds",
     "impact": "Feeling restless doesn’t mean you have to leave. A snack and a short walk around the shelves can help you keep going. Samira gets to look up and see someone there for her, which can calm a nervous player more than you’d guess.",
     "next": "When it’s over, tell her one thing you noticed: “That last game was so close. How did you stay calm?”",
     "close": "Sometimes being there is the whole gift."
    },
    {
     "id": "hurry",
     "kind": "mixed",
     "act": "joke",
     "label": "Stay, but whisper to Samira, “This is taking forever. Hurry up and win!”",
     "impact": "Staying keeps your promise, and you meant the joke to be light. But in the middle of a tense tournament, Samira might hear that you’d rather be somewhere else. That can make a nervous player feel rushed.",
     "next": "Swap it for something that helps: “You’ve got this. I’ll be right here.”",
     "close": "Staying counts more when it feels like you want to."
    }
   ],
   "levels": {
    "upper": {
     "text": "You promised Samira you would stay for her whole chess tournament at the library. It’s been two hours, and there are two rounds left. You feel restless and hungry. Samira looks over at you with her hands clasped.",
     "ask": "Her next game starts soon. What do you do?",
     "talk": "When have you kept a promise even when it got boring? How did it feel after?",
     "choices": {
      "leave": {
       "label": "Sneak out during her game and send a “Good luck!” message",
       "impact": "Two hours is a long time, and being bored is real. But Samira may look up and see your seat empty. She was counting on you.",
       "next": "If you have to go, tell her between games and say sorry. Then call her tonight to hear how it went.",
       "close": "An empty seat can feel big to a friend."
      },
      "stay": {
       "label": "Get a snack, stay to the end, and give Samira a thumbs-up",
       "impact": "Feeling restless doesn’t mean you have to leave. A snack or a short walk helps. Samira sees you there, and that can calm her nerves.",
       "next": "When it’s over, say, “That last game was so close! How did you stay calm?”",
       "close": "Just being there can be a big gift."
      },
      "hurry": {
       "label": "Stay, but whisper, “This is taking forever. Hurry up and win!”",
       "impact": "You stayed, and that keeps your promise. But Samira might hear that you want to leave. That can make her feel rushed.",
       "next": "Try this instead: “You’ve got this. I’m right here.”",
       "close": "Staying means more when you’re glad to be there."
      }
     }
    },
    "early": {
     "text": "Samira is playing chess. You said you would watch the whole time. It is very long. You feel wiggly and hungry.",
     "ask": "Samira looks at you. What do you do?",
     "talk": "When did you wait a long time for a friend?",
     "choices": {
      "leave": {
       "label": "Ask to go home before she is done",
       "impact": "You are bored. That is okay. But Samira looks up, and you are gone. She feels sad.",
       "next": "Stay a little longer. Wave and say, “I’m right here!”",
       "close": "Friends are glad when you stay."
      },
      "stay": {
       "label": "Have a snack and wave to Samira",
       "impact": "You stay. Samira sees you. She feels brave.",
       "next": "When she is done, say, “You played so well!”",
       "close": "Being there is a kind thing to do."
      },
      "hurry": {
       "label": "Stay, but say, “Hurry up!”",
       "impact": "You stay. That is good. But Samira feels rushed. Chess is hard to play fast.",
       "next": "Say, “You can do it!” instead.",
       "close": "Kind words help a friend."
      }
     }
    }
   }
  },
  {
   "id": "time-rainforest",
   "title": "Due Friday, half done",
   "place": "Garage · Tuesday evening",
   "text": "Your rainforest-in-a-box model is due Friday, and it’s Tuesday. The trees are done, but the animals, the river and the labels aren’t even started. You planned to do it all last weekend, but the weekend filled up. Your neck feels tight just looking at it.",
   "ask": "Three days left. What do you do?",
   "alt": "In a garage, you stand alone with your arms tense at your sides.",
   "talk": "What do you do when a big job is taking longer than you planned? Who helps you get back on track?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "worried",
     "tense"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "plan",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Show Mom and ask, “Can you help me make a plan for the next three days?”",
     "impact": "Saying you’re behind is the hardest part, and it opens the door to help. Together you can list what’s left, give each night one piece, and drop extras that won’t fit. A finished simple model usually beats a fancy half-finished one.",
     "next": "Tonight, write a short list for each night. Start the river now, while Mom is still nearby.",
     "close": "Asking for help with a plan isn’t giving up. It’s catching up."
    },
    {
     "id": "towel",
     "kind": "risky",
     "act": "hide",
     "label": "Cover it with a towel and hope you can do it all Thursday night",
     "impact": "Not looking at it feels like relief, and wanting that is normal. But everything left will still be there Thursday, along with homework and bedtime. A last-night rush often means wet glue and a project that doesn’t show what you can do.",
     "next": "Pull the towel off and finish one thing tonight, even just the labels. Then tell Mom you’re behind.",
     "close": "A hidden problem usually grows."
    },
    {
     "id": "late",
     "kind": "mixed",
     "act": "worry",
     "label": "Plan to stay up late every night until it’s done, without telling anyone",
     "impact": "Being willing to work hard is great. But late nights can leave you too tired to think in class, and you’re carrying the whole thing alone. Someone could help you cut it down to a size that fits.",
     "next": "Keep the effort, lose the late nights: set a stop time, and ask Mom to help you choose what matters most.",
     "close": "Hard work works better with a plan and some sleep."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your rainforest box is due Friday. It’s Tuesday. The trees are done, but the animals, river and labels are not started. You meant to finish last weekend, but the weekend got busy. Your neck feels tight.",
     "ask": "Three days left. What do you do?",
     "talk": "What do you do when a big job takes longer than you planned?",
     "choices": {
      "plan": {
       "label": "Show Mom and ask, “Can you help me plan the next three days?”",
       "impact": "Saying you are behind is hard. But now you can get help. You can make a list, do one part each night, and skip the extras.",
       "next": "Tonight, write what you will do each night. Start the river now.",
       "close": "Asking for help with a plan is how you catch up."
      },
      "towel": {
       "label": "Cover it with a towel and plan to do it all Thursday night",
       "impact": "Not looking at it feels better for now. But the work will still be there Thursday. A last-night rush is stressful, and glue may not dry.",
       "next": "Take off the towel. Finish one thing tonight, like the labels. Then tell Mom you are behind.",
       "close": "A hidden problem usually gets bigger."
      },
      "late": {
       "label": "Plan to stay up late every night and not tell anyone",
       "impact": "Working hard is great. But late nights make you tired in class. And you are doing it all alone when someone could help.",
       "next": "Pick a stop time each night. Ask Mom to help you choose what matters most.",
       "close": "Hard work goes better with a plan and sleep."
      }
     }
    },
    "early": {
     "text": "Your jungle box for school is due on Friday. You made the trees. The animals are not done yet. You feel worried.",
     "ask": "What do you do now?",
     "talk": "What do you do when a job takes a long time?",
     "choices": {
      "plan": {
       "label": "Show Mom and ask for help to plan",
       "impact": "Mom helps you make a plan. You do a little each night. It gets done.",
       "next": "Make one animal tonight.",
       "close": "Ask for help when you fall behind."
      },
      "towel": {
       "label": "Hide the box and do it later",
       "impact": "Hiding it feels better now. But the work is still there. Later you have to rush.",
       "next": "Take the box out. Tell Mom you need help.",
       "close": "Hiding a problem makes it bigger."
      },
      "late": {
       "label": "Try to do it all alone, late at night",
       "impact": "You want to work hard. That is good. But you get very tired. School is hard when you are tired.",
       "next": "Ask Mom to help you make a plan.",
       "close": "Sleep helps you do your best."
      }
     }
    }
   }
  },
  {
   "id": "time-sleepover",
   "title": "The night before the meet",
   "place": "School bus · Thursday afternoon",
   "text": "On the bus home, Lena bounces in her seat. “My birthday sleepover is Friday! Pizza, a movie, everybody’s coming. You’ll come, right?” Your swim meet is Saturday at seven in the morning, and you really want both.",
   "ask": "Lena is waiting for your answer. What do you say?",
   "alt": "On a school bus, your friend Lena talks happily with one hand out while you hug your arms, thinking.",
   "talk": "When have you had to miss something fun so you could do your best at something else?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "hug"
    ],
    "them": [
     [
      "k12",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "yes",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Yes! I’ll just make sure I go to sleep early.”",
     "impact": "You don’t want to miss your friend’s birthday, and sleeping early sounds possible. But sleepovers are made for staying up, and it’s hard to be the only one asleep. You could show up to your meet worn out.",
     "next": "Talk to Lena tomorrow: “I want to celebrate you, but my meet is early. Can I come for pizza and go home before the movie?”",
     "close": "You can’t be rested and up all night at the same time."
    },
    {
     "id": "busy",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “I can’t, I’m busy,” and change the subject",
     "impact": "Saying no to protect your sleep is a wise choice. But a short “I’m busy” can sound like you don’t care about her birthday. Lena might feel brushed off and never hear the real reason.",
     "next": "Add the why and a way to celebrate: “My meet is super early, but I really want to be there. Can I come for pizza first?”",
     "close": "A no lands softer with a reason and a plan."
    },
    {
     "id": "part",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “I can’t sleep over because my meet is early. Could I come for pizza and leave at eight?”",
     "impact": "You say no to the part that would hurt your race and yes to the part that celebrates your friend. Lena hears the real reason and still gets you at her party. Saying no to one good thing is easier when you find what you can say yes to.",
     "next": "Ask a parent tonight if a pickup at eight works, then tell Lena. At the party, make that time count.",
     "close": "Sometimes the best answer is half a yes."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus home, Lena bounces in her seat. “My birthday sleepover is Friday! Pizza and a movie! You’re coming, right?” Your swim meet is Saturday at seven in the morning. You want to do both.",
     "ask": "Lena is waiting. What do you say?",
     "talk": "When have you skipped something fun so you could do your best at something else?",
     "choices": {
      "yes": {
       "label": "Say, “Yes! I’ll just go to sleep early.”",
       "impact": "You don’t want to miss her birthday. But at sleepovers, people stay up late. You could be too tired to swim well.",
       "next": "Tell Lena tomorrow, “My meet is early. Can I come for pizza and go home before bed?”",
       "close": "You can’t stay up late and be rested too."
      },
      "busy": {
       "label": "Say, “I can’t, I’m busy,” and talk about something else",
       "impact": "Protecting your sleep is smart. But “I’m busy” can sound like you don’t care. Lena never hears the real reason.",
       "next": "Tell her why: “My meet is early, but I want to celebrate. Can I come for pizza?”",
       "close": "A no feels kinder with a reason."
      },
      "part": {
       "label": "Say, “My meet is early, so I can’t sleep over. Could I come for pizza?”",
       "impact": "You say no to the late night and yes to your friend. Lena knows the real reason. You still get to party with her.",
       "next": "Ask a parent tonight if an early pickup works. Then tell Lena.",
       "close": "Sometimes the best answer is half a yes."
      }
     }
    },
    "early": {
     "text": "Lena says, “Come to my sleepover on Friday!” But you have a swim race early Saturday. You need lots of sleep.",
     "ask": "What do you tell Lena?",
     "talk": "Did you ever miss something fun for something big?",
     "choices": {
      "yes": {
       "label": "Say, “Yes! I will sleep early.”",
       "impact": "You want to go. But sleepovers go late. You may be too tired to swim.",
       "next": "Ask Lena, “Can I come for pizza and then go home?”",
       "close": "Rest helps you do your best."
      },
      "busy": {
       "label": "Say, “I can’t,” and say no more",
       "impact": "Sleep is smart. But Lena does not know why. She may feel sad.",
       "next": "Tell her, “I have a swim race. Happy birthday!”",
       "close": "Tell your friend why."
      },
      "part": {
       "label": "Say, “Can I come for pizza, then go home?”",
       "impact": "You get to see Lena. You still sleep well. Lena knows you care.",
       "next": "Ask your grown-up to pick you up early.",
       "close": "You can do part of a fun thing."
      }
     }
    }
   }
  },
  {
   "id": "time-partners",
   "title": "Both of them asked",
   "place": "Classroom · picking project partners",
   "text": "This morning Ivy asked you to be her partner for the bird project, and you said yes. At lunch Ren asked too, and you said “Sure!” without thinking. Now Mr. Yamamoto says, “Find your partner,” and they both start walking toward you. Your face gets warm.",
   "ask": "They’re both almost at your desk. What do you do?",
   "alt": "In a classroom, two classmates wave as they come toward you while you cover your mouth with your hand.",
   "talk": "Have you ever said yes too fast? What helps you stop and check before you agree to something?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "embarrassed",
     "mouthCover"
    ],
    "them": [
     [
      "k3",
      "happy",
      "wave"
     ],
     [
      "k11",
      "hopeful",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "pretend",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Go with Ren and tell Ivy, “Oh, I thought you were with someone else”",
     "impact": "A quick excuse can feel like a way out of the mess. But Ivy knows what you said this morning, and now she’s without a partner and confused. Covering a mix-up usually makes it bigger.",
     "next": "Go back to Ivy: “That wasn’t true. I said yes to you both, and that was my mistake. I’m sorry.” Then ask Mr. Yamamoto about a group of three.",
     "close": "Owning a mix-up beats covering it up."
    },
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "label": "Tell them, “I said yes to both of you. That’s on me. Ivy asked first, but I’ll help Ren find a partner.”",
     "impact": "It’s awkward, but it’s quick and fair. Keeping the first yes is easy to understand, and helping Ren find a partner shows you care how he feels. Most people get over a mix-up fast when it’s owned right away.",
     "next": "Next time someone asks, try, “Let me check. I might have said yes to someone already.” It buys you a second to remember.",
     "close": "Your yes means more when you check before you give it."
    },
    {
     "id": "teacher",
     "kind": "mixed",
     "act": "tell",
     "to": "adult",
     "label": "Ask Mr. Yamamoto to decide who you should work with",
     "impact": "Asking a fair adult to decide can stop an argument before it starts. But Ivy and Ren hear about the mix-up from the teacher, not from you. One of them may still feel let down and unsure why.",
     "next": "Tell them yourself too: “I said yes to both of you by mistake. I’m sorry.”",
     "close": "Let people hear about a mix-up from you first."
    }
   ],
   "levels": {
    "upper": {
     "text": "This morning Ivy asked you to be her partner for the bird project. You said yes. At lunch Ren asked too, and you said “Sure!” without thinking. Now Mr. Yamamoto says, “Find your partner.” They both walk toward you.",
     "ask": "They’re almost at your desk. What do you do?",
     "talk": "Have you ever said yes too fast? What helps you stop and check first?",
     "choices": {
      "pretend": {
       "label": "Go with Ren and tell Ivy, “I thought you had a partner”",
       "impact": "A quick excuse feels like a way out. But Ivy knows you said yes. Now she has no partner, and she is confused.",
       "next": "Go back to Ivy: “That wasn’t true. I said yes to you both by mistake. I’m sorry.”",
       "close": "Owning a mix-up is better than covering it."
      },
      "own": {
       "label": "Say, “I said yes to you both. My fault! Ivy asked first, but I’ll help Ren.”",
       "impact": "It feels awkward, but it’s quick and fair. Ivy asked first. Helping Ren find a partner shows you care about him too.",
       "next": "Next time, say, “Let me check. I might have said yes to someone.”",
       "close": "Check before you say yes."
      },
      "teacher": {
       "label": "Ask Mr. Yamamoto to pick for you",
       "impact": "A fair grown-up can stop an argument. But Ivy and Ren hear about the mix-up from him, not you. One of them may still feel let down.",
       "next": "Tell them yourself too: “I said yes to you both by mistake. I’m sorry.”",
       "close": "Tell people about a mix-up yourself."
      }
     }
    },
    "early": {
     "text": "Ivy asked to be your partner. You said yes. Then Ren asked. You said yes again! Now they both want to work with you.",
     "ask": "Ivy and Ren are here. What do you do?",
     "talk": "Did you ever say yes too fast?",
     "choices": {
      "pretend": {
       "label": "Pick Ren and say Ivy has someone",
       "impact": "That is not true. Now Ivy has no partner. She feels sad and mixed up.",
       "next": "Tell Ivy, “Sorry. I said yes to you both.”",
       "close": "Tell the truth about a mix-up."
      },
      "own": {
       "label": "Say, “Oops, I said yes to both. Ivy asked first.”",
       "impact": "It feels funny to say. But it is fair. Ren knows you will help him.",
       "next": "Help Ren find a new partner.",
       "close": "Stop and think before you say yes."
      },
      "teacher": {
       "label": "Ask Mr. Yamamoto to pick",
       "impact": "Mr. Yamamoto picks. That is fair. But Ivy and Ren don’t know why.",
       "next": "Tell them, “Sorry, I said yes to both of you.”",
       "close": "Say sorry for a mix-up yourself."
      }
     }
    }
   }
  }
 ]
});
