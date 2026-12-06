/* ChoiceLabs — Responsibility and chores (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js responsibility */
CRData.pack({
 "topic": "responsibility",
 "scenarios": [
  {
   "id": "responsibility-leash",
   "title": "Pepper is waiting",
   "place": "Living room · rainy afternoon",
   "text": "When your family got Pepper, you promised to walk her every day after school. Today it’s raining hard, and you’ve just sunk into the couch under a blanket. Pepper sits by the door with her leash in her mouth, tail thumping. Your legs feel heavy.",
   "ask": "Pepper is watching you. What do you do?",
   "alt": "In a living room, you stand alone with a hand on your chin, thinking, and a question mark hangs in the air.",
   "talk": "What is one job you promised to do that feels harder now than when you promised? What helps you do it anyway?",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "later",
     "kind": "risky",
     "act": "ignore",
     "label": "Stay under the blanket and tell yourself you’ll take her when the rain stops",
     "impact": "Nobody loves a walk in cold rain, so wanting to wait is normal. But Pepper has been inside all day and can’t take herself out. The rain may not stop before dark, and “later” can quietly turn into “not today” while she keeps waiting.",
     "next": "Get up now, even for ten minutes. For next time, make a rainy-day plan, like a shorter loop and a towel by the door.",
     "close": "A dog can’t remind you with words. She can only wait."
    },
    {
     "id": "yard",
     "kind": "mixed",
     "act": "walk",
     "label": "Let her into the backyard for two minutes and count that as today’s walk",
     "impact": "That gets Pepper outside, which is better than nothing. But two minutes on wet grass isn’t the walk you promised, and she still has a whole day of energy stored up. She may be restless and whiny all evening.",
     "next": "Make it a real walk, even a short one. Tell yourself, “Just to the corner and back,” and let her sniff along the way.",
     "close": "Doing part of a promise still leaves part of it undone."
    },
    {
     "id": "raincoat",
     "kind": "strong",
     "act": "kind",
     "label": "Pull on a raincoat and take Pepper around the block",
     "impact": "It’s wet and you’d rather be on the couch, and you go anyway. Pepper gets what she has been waiting for all day. Your family also sees that your promise holds on the days it isn’t fun, which is when a promise counts most.",
     "next": "Dry her paws with a towel when you get back. Then pick a rainy-day route you can always manage, so bad weather already has a plan.",
     "close": "Keeping a promise on a hard day is what makes it a promise."
    }
   ],
   "levels": {
    "upper": {
     "text": "You promised to walk your dog Pepper every day after school. Today it’s raining hard, and you just got cozy on the couch. Pepper sits by the door with her leash in her mouth. Her tail thumps. Your legs feel heavy.",
     "ask": "Pepper is watching you. What do you do?",
     "talk": "What job did you promise to do that is hard some days? What helps you do it anyway?",
     "choices": {
      "later": {
       "label": "Stay under the blanket and wait for the rain to stop",
       "impact": "Nobody loves walking in cold rain. But Pepper has been inside all day, and she can’t take herself out. The rain might not stop before dark.",
       "next": "Get up now, even for ten minutes. Next time, plan a short rainy-day walk ahead of time.",
       "close": "Pepper can’t remind you with words. She can only wait."
      },
      "yard": {
       "label": "Let her out in the backyard for two minutes and call it a walk",
       "impact": "Pepper gets outside, and that is better than nothing. But two minutes in the yard is not the walk you promised. She may be restless all evening.",
       "next": "Make it a real walk, even a short one. Go to the corner and back, and let her sniff.",
       "close": "Part of a promise still leaves part undone."
      },
      "raincoat": {
       "label": "Put on a raincoat and take Pepper around the block",
       "impact": "It’s wet, and you go anyway. Pepper gets the walk she waited for all day. Your family sees that you keep your promise even when it isn’t fun.",
       "next": "Dry her paws with a towel when you get back. Pick a short route for rainy days.",
       "close": "A promise counts most on the hard days."
      }
     }
    },
    "early": {
     "text": "Walking Pepper is your job. You do it with Dad every day. Today it is raining. You are cozy on the couch. Pepper waits by the door with her leash.",
     "ask": "Pepper looks at you. What do you do?",
     "talk": "What job is yours at home? When is it hard to do?",
     "choices": {
      "later": {
       "label": "Stay on the couch and say, “Not today.”",
       "impact": "Rain is no fun. But Pepper was inside all day. She needs her walk.",
       "next": "Get up. Tell Dad, “I’m ready to walk Pepper.”",
       "close": "Pepper can only wait for you."
      },
      "yard": {
       "label": "Let her out in the yard for a minute",
       "impact": "Pepper gets outside. That helps a little. But it is not the walk you promised.",
       "next": "Take a real walk. Go to the corner and back.",
       "close": "A short walk is still a real walk."
      },
      "raincoat": {
       "label": "Get your raincoat and tell Dad you are ready",
       "impact": "It is wet, and you go anyway. Pepper is so happy. You did what you said you would do.",
       "next": "Dry her paws with a towel when you get home.",
       "close": "You kept your promise in the rain."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-key",
   "title": "Just feeding Miso",
   "place": "Mrs. Petrov’s porch · after school",
   "text": "Mrs. Petrov is away this week, and she gave you her house key so you can feed her cat, Miso. Your friend Joaquin follows you up the porch steps. “She has that huge fish tank, right? Let me come in. We could hang out for a bit.” The key feels warm in your hand.",
   "ask": "Joaquin is right behind you. What do you do?",
   "alt": "Outside by a brick wall, a curly-haired friend talks eagerly with one hand out while you rub the back of your neck.",
   "talk": "When has someone trusted you with something of theirs? What did you do to keep that trust?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "letin",
     "kind": "risky",
     "act": "share",
     "label": "Say, “Okay, just for a little while,” and let Joaquin in to look around",
     "impact": "Joaquin is your friend, and showing him the fish tank sounds harmless. But Mrs. Petrov handed her key to you, for one job. If something gets moved or knocked over, you’d be answering for a visit she never agreed to.",
     "next": "Wrap it up now: “We should go. I’m only supposed to be here for Miso.” Next time, decide on the porch, before the key goes in.",
     "close": "A key is trust you can hold in your hand."
    },
    {
     "id": "porch",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “I’m only allowed in to feed Miso. Wait here, I’ll be five minutes.”",
     "impact": "You keep the job exactly as big as Mrs. Petrov made it. Joaquin might grumble, but a clear reason and a short wait are easy to accept. When she gets home, everything is the way she left it, and she’ll likely ask you again.",
     "next": "Feed Miso, check her water, lock up and try the handle. If Joaquin really wants to see the fish, you can ask Mrs. Petrov when she’s back.",
     "close": "Doing a small job right is how bigger ones come your way."
    },
    {
     "id": "kitchen",
     "kind": "mixed",
     "act": "calm",
     "label": "Let Joaquin in, but say, “Only the kitchen, and don’t touch anything.”",
     "impact": "Setting rules shows you take the job seriously, and Joaquin would probably be careful. But you’re changing a deal that isn’t yours to change. Mrs. Petrov said yes to one person in her home, and now you’re watching a friend and a cat at once.",
     "next": "Check with the person whose house it is. Ask Mrs. Petrov first: “Is it okay if a friend comes in with me?” Until she answers, it’s just you.",
     "close": "Careful is good. Asking first is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Petrov is away this week. She gave you her house key so you can feed her cat, Miso. Your friend Joaquin follows you up the steps. “Let me come in! I want to see her big fish tank.” The key feels warm in your hand.",
     "ask": "Joaquin is right behind you. What do you do?",
     "talk": "When has someone trusted you with something of theirs? How did you take care of it?",
     "choices": {
      "letin": {
       "label": "Say, “Okay, just for a little while,” and let Joaquin in",
       "impact": "Showing a friend the fish tank sounds harmless. But Mrs. Petrov gave the key to you, for one job. If something gets knocked over, you would have to explain it.",
       "next": "End the visit now. “We should go. I’m only supposed to be here for Miso.”",
       "close": "A key is trust you can hold in your hand."
      },
      "porch": {
       "label": "Say, “I’m only allowed in to feed Miso. Wait here for me.”",
       "impact": "You do the job just the way Mrs. Petrov asked. Joaquin might grumble, but the wait is short. When she comes home, everything is how she left it.",
       "next": "Feed Miso, check her water and lock the door. You can ask Mrs. Petrov about the fish later.",
       "close": "Doing a small job right earns bigger ones."
      },
      "kitchen": {
       "label": "Let him in, but say, “Only the kitchen. Don’t touch anything.”",
       "impact": "Making rules shows you care about the job. But Mrs. Petrov said yes to one person in her home, not two. That choice belongs to her.",
       "next": "Ask the person whose house it is first. Until Mrs. Petrov says yes, it’s just you.",
       "close": "Being careful is good. Asking first is better."
      }
     }
    },
    "early": {
     "text": "Mrs. Petrov is away. You feed her cat, Miso. Mom opens the door for you. Your friend Joaquin says, “Can I come in too? I want to see the fish!”",
     "ask": "Joaquin wants to come in. What do you do?",
     "talk": "Who trusts you with a job? How do you do it well?",
     "choices": {
      "letin": {
       "label": "Say, “Okay!” and let Joaquin in",
       "impact": "Joaquin is your friend. But Mrs. Petrov asked only you to come in. It is her house.",
       "next": "Say, “We have to go out now. This is my job.”",
       "close": "It is her house, so she picks."
      },
      "porch": {
       "label": "Say, “Only I can go in. Wait here.”",
       "impact": "You do the job the way she asked. Joaquin waits a little. Her house stays just right.",
       "next": "Feed Miso. Check her water. Then go play with Joaquin.",
       "close": "You did the job the right way."
      },
      "kitchen": {
       "label": "Let him in but say, “Don’t touch.”",
       "impact": "You want to be careful. That is good. But Mrs. Petrov did not say Joaquin could come in.",
       "next": "Ask first. Say, “Mom, can we ask Mrs. Petrov?”",
       "close": "Ask first when it is not your house."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-tools",
   "title": "Dad’s wrench set",
   "place": "Driveway · just before dinner",
   "text": "Your bike chain is back on, thanks to Dad’s wrench set. “Put everything back where you found it,” he said. Now wrenches and a greasy rag cover the driveway, and Hamza rolls up on his bike. “One ride before dark!” Your hands itch for the handlebars.",
   "ask": "Hamza is waiting. What do you do?",
   "alt": "Outdoors in the evening, a friend with short spiky hair waves you over hopefully while you stand with a hand on your chin, deciding.",
   "talk": "What have you borrowed from someone at home lately? How do you make sure it goes back the way you got it?",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "k2",
      "hopeful",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "putback",
     "kind": "strong",
     "act": "calm",
     "label": "Call, “Five minutes! I have to put Dad’s tools back first,” and do it",
     "impact": "Hamza waits a few minutes, which costs almost nothing. Every wrench goes back in its slot while you still remember where each one came from. Next time you need the set, Dad has a good reason to say yes without thinking twice.",
     "next": "Wipe the grease off, click each wrench into its place and put the case back on its shelf. Then ride.",
     "close": "Borrowing isn’t finished until the thing is back."
    },
    {
     "id": "ride",
     "kind": "risky",
     "act": "giveIn",
     "label": "Ride off with Hamza and plan to clean up when you get back",
     "impact": "You fully mean to do it later, and a ride sounds great after all that work. But later it may be dark and dinner may be ready, and a small wrench is easy to lose on a driveway. Dad might find the mess before you do.",
     "next": "If you already left, go straight to the tools when you’re back, before anything else. If one is missing, tell Dad yourself and help look.",
     "close": "“Later” is where borrowed things tend to get lost."
    },
    {
     "id": "toss",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Scoop everything into the case in a pile, set it inside the garage and go",
     "impact": "The tools are off the ground, and that’s better than leaving them out. But a jumbled case isn’t “back where you found it.” The next time Dad needs the small wrench in a hurry, he may have to dig for it, or find it never made it in.",
     "next": "When you get home, take five minutes to sort the case properly and wipe the grease off the handles.",
     "close": "Put away and put back are not quite the same thing."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your bike chain is fixed, thanks to Dad’s wrench set. “Put everything back where you found it,” he said. Now his wrenches are all over the driveway. Your friend Hamza rolls up. “Come on, let’s ride!” Your hands itch for the handlebars.",
     "ask": "Hamza is waiting. What do you do?",
     "talk": "What have you borrowed at home lately? How do you make sure it goes back the right way?",
     "choices": {
      "putback": {
       "label": "Call, “Five minutes! I have to put Dad’s tools back first.”",
       "impact": "Hamza waits a few minutes, and that costs almost nothing. Every wrench goes back in its spot. Next time you ask to borrow the set, Dad can say yes easily.",
       "next": "Wipe off the grease and put each wrench in its place. Put the case on its shelf. Then ride.",
       "close": "Borrowing isn’t done until the thing is back."
      },
      "ride": {
       "label": "Ride off with Hamza and plan to clean up later",
       "impact": "You really mean to do it later. But later it may be dark, and a small wrench is easy to lose on a driveway. Dad might find the mess first.",
       "next": "When you get back, go straight to the tools. If one is missing, tell Dad and help look.",
       "close": "“Later” is when borrowed things get lost."
      },
      "toss": {
       "label": "Dump everything into the case in a pile and go",
       "impact": "The tools are off the ground, and that is good. But a messy pile is not “back where you found it.” Dad may have to dig for the wrench he needs.",
       "next": "When you get home, take five minutes to put each tool in its spot.",
       "close": "Put away is not the same as put back."
      }
     }
    },
    "early": {
     "title": "Dad’s bike pump",
     "text": "Dad let you use his bike pump. “Put it back when you are done,” he said. Now your tires are full. The pump is on the driveway. Hamza calls, “Come ride!”",
     "ask": "Hamza is waiting. What do you do?",
     "talk": "What do you borrow at home? Where does it go after?",
     "choices": {
      "putback": {
       "label": "Say, “Wait! I have to put the pump back.”",
       "impact": "Hamza waits one minute. The pump goes back on its hook. Dad can find it next time.",
       "next": "Put the pump back. Then go ride with Hamza.",
       "close": "Put it back, then go play."
      },
      "ride": {
       "label": "Ride off and leave the pump there",
       "impact": "You want to ride right now. But the pump is still on the driveway. It could get lost or run over.",
       "next": "Go back. Put the pump away before you play more.",
       "close": "Later is easy to forget."
      },
      "toss": {
       "label": "Drop the pump by the garage door and go",
       "impact": "The pump is off the driveway. That is good. But it is not where Dad keeps it.",
       "next": "After your ride, hang it back on its hook.",
       "close": "Back means back in its spot."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-slide",
   "title": "Ten minutes with Liya",
   "place": "Park playground · Saturday morning",
   "text": "Mom jogs back to the car for the water bottles. “Watch Liya for me. Ten minutes.” Your little sister is four and already climbing the slide ladder. Across the grass, Callum waves from the basketball court. “We need one more! Hurry!” Your feet want to run.",
   "ask": "Mom is out of sight. What do you do?",
   "alt": "At a park, a little girl with hair puffs waves happily and a friend in a jersey holds a ball hopefully while you rub the back of your neck.",
   "talk": "When have you been asked to look after someone younger? What was the hardest part of staying with it?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "neck"
    ],
    "them": [
     [
      "k7",
      "happy",
      "wave"
     ],
     [
      "k12",
      "hopeful",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "glance",
     "kind": "mixed",
     "act": "ignore",
     "to": 0,
     "label": "Join the game and look over at the slide between plays",
     "impact": "You haven’t forgotten Liya, and checking on her is something. But a four-year-old can be at the top of the ladder or halfway across the park between one glance and the next. From far away, you mostly see a problem after it starts.",
     "next": "Move the plan closer. Tell Callum, “Ten minutes,” and stay where you could reach Liya in a few steps.",
     "close": "Watching someone means being close enough to help."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Call back, “I’m watching Liya till Mom’s back. Save me a spot!”",
     "impact": "The game starts without you for a few minutes, and that stings a little. But Liya has someone close by who is really paying attention, which is the whole job. When Mom returns, she sees she can count on you, and you can play with a clear head.",
     "next": "Make the ten minutes easier. Push Liya on the swings or count her trips down the slide. When Mom is back, tell her you’re heading to the court.",
     "close": "For ten minutes, you are the one she’s counting on."
    },
    {
     "id": "go",
     "kind": "risky",
     "act": "walk",
     "to": 0,
     "label": "Tell Liya, “Stay on the slide,” and run over to play",
     "impact": "It’s only ten minutes, and Liya looks happy where she is. But four-year-olds don’t stay put just because someone told them to, and from the court you couldn’t get to her quickly. Mom thinks someone is right beside her.",
     "next": "Head back to the slide now. Next time, say it out loud: “I can’t yet. I’m watching my sister. Ten minutes.”",
     "close": "“Stay there” isn’t the same as someone staying with her."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom jogs back to the car for water. “Watch Liya for me. Ten minutes.” Your little sister is four, and she is climbing the slide. Callum waves from the basketball court. “We need one more! Hurry!” Your feet want to run.",
     "ask": "Mom is out of sight. What do you do?",
     "talk": "When have you looked after someone younger? What was the hardest part?",
     "choices": {
      "glance": {
       "label": "Join the game and look over at the slide now and then",
       "impact": "You didn’t forget Liya, and checking on her is something. But a four-year-old moves fast. From far away, you might not see a problem until after it starts.",
       "next": "Stay close instead. Tell Callum, “Ten minutes,” and stand where you can reach Liya.",
       "close": "Watching means being close enough to help."
      },
      "stay": {
       "label": "Call, “I’m watching Liya till Mom’s back. Save me a spot!”",
       "impact": "The game starts without you, and that stings a little. But Liya has someone close who is really watching. Mom sees she can count on you.",
       "next": "Make it fun. Count how many times Liya goes down the slide. Go play when Mom is back.",
       "close": "For ten minutes, Liya is counting on you."
      },
      "go": {
       "label": "Tell Liya, “Stay on the slide,” and run over to play",
       "impact": "It’s only ten minutes, and Liya looks happy. But little kids don’t always stay where you tell them. Mom thinks someone is right next to her.",
       "next": "Go back to the slide now. Tell Callum, “I can’t yet. I’m watching my sister.”",
       "close": "“Stay there” is not the same as staying with her."
      }
     }
    },
    "early": {
     "title": "Stay with Liya",
     "text": "Mom goes to get the water. “Stay with Liya,” she says. Your sister Liya is little. She plays on the slide. Callum calls, “Come play ball!”",
     "ask": "Mom will be right back. What do you do?",
     "talk": "Who do you help look after? What is hard about it?",
     "choices": {
      "glance": {
       "label": "Go play and look back at Liya sometimes",
       "impact": "You still think of Liya. That is good. But little kids move fast. You are too far to help.",
       "next": "Stay close to Liya. Tell Callum, “In a minute!”",
       "close": "Stay close so you can help."
      },
      "stay": {
       "label": "Say, “Not yet! I’m staying with Liya.”",
       "impact": "You miss a little of the game. But Liya has you close by. Mom knows she can count on you.",
       "next": "Count Liya’s slides. Play ball when Mom is back.",
       "close": "Liya has you right there."
      },
      "go": {
       "label": "Say, “Stay here, Liya,” and run to play",
       "impact": "You want to play. But Liya is little. She may not stay where you say.",
       "next": "Run back to Liya. Stay till Mom comes.",
       "close": "Mom asked you to stay with her."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-pan",
   "title": "The lasagna pan",
   "place": "Kitchen · after dinner",
   "text": "Only the lasagna pan is left on your dish night, with cheese baked onto the corners. Tomorrow is your brother Arjun’s night. He’s doing homework at the table. You could fill the pan with water and call it “soaking.” Your fingers are wrinkled.",
   "ask": "The pan is the only thing left. What do you do?",
   "alt": "In a kitchen, a boy with a short fade writes at a table without looking up while you stand nearby with your hands on your hips.",
   "talk": "Which part of a chore do you most want to skip? What happens to that part when you leave it?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "k5",
      "neutral",
      "write"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "soak",
     "kind": "risky",
     "act": "walk",
     "label": "Fill the pan with water, leave it “soaking” in the sink and head to your room",
     "impact": "Soaking is a real thing, and the pan truly is the worst part. But left overnight, it becomes the first thing Arjun faces tomorrow, cold and greasy. He’ll likely notice, and next time he may leave something for you.",
     "next": "Go back tonight. Ten minutes of hot water has done most of the work already, so scrub it, rinse it and leave the sink clear.",
     "close": "A job isn’t done while the hardest part waits for someone else."
    },
    {
     "id": "quick",
     "kind": "mixed",
     "act": "silent",
     "to": "solo",
     "label": "Give it a fast scrub, put it in the rack with the corners still crusty and call it done",
     "impact": "You stayed and washed the pan yourself, which counts for something. But a pan put away with food still on it has to be washed again by whoever cooks next. That turns one job into two, and people tend to remember whose night it was.",
     "next": "Pull it back out. Let hot soapy water sit in it for ten minutes, then work on the corners with the scraper.",
     "close": "Done fast and done are sometimes two different things."
    },
    {
     "id": "smart",
     "kind": "strong",
     "act": "think",
     "label": "Fill it with hot soapy water, wipe the table and counters while it sits, then scrub it",
     "impact": "You let the hot water do the hard part while you finish the rest, so the pan takes two minutes instead of ten. The kitchen is fully done on your night. Arjun starts tomorrow with an empty sink, and he’s more likely to do the same for you.",
     "next": "Dry the pan, put it away and wring out the sponge. One last look around the kitchen tells you when the job is truly finished.",
     "close": "Finishing the worst part is what makes the rest count."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s your night for dishes. Only the lasagna pan is left, with cheese baked onto the corners. Tomorrow is your brother Arjun’s night. He is at the table. You could fill the pan with water and say it’s “soaking.” Your fingers are wrinkled.",
     "ask": "The pan is the only thing left. What do you do?",
     "talk": "Which part of a chore do you most want to skip? What happens when you leave it?",
     "choices": {
      "soak": {
       "label": "Fill the pan with water, leave it to “soak” and go to your room",
       "impact": "The pan really is the worst part. But if it sits all night, Arjun gets it tomorrow, cold and greasy. He might leave something for you next time.",
       "next": "Go back tonight. The hot water has done most of the work. Scrub it and rinse it.",
       "close": "The job isn’t done while the hard part waits."
      },
      "quick": {
       "label": "Scrub it fast and put it away with the corners still crusty",
       "impact": "You stayed and washed it yourself, and that counts. But a pan with food still on it has to be washed again. One job turns into two.",
       "next": "Take it back out. Let hot soapy water sit in it, then scrub the corners.",
       "close": "Fast is not always finished."
      },
      "smart": {
       "label": "Fill it with hot soapy water, wipe the table, then scrub it",
       "impact": "The hot water does the hard part while you wipe the table. Then the pan comes clean quickly. Arjun starts tomorrow with an empty sink.",
       "next": "Dry the pan and put it away. Look around the kitchen to see if anything is left.",
       "close": "Finishing the hard part makes the rest count."
      }
     }
    },
    "early": {
     "title": "The sticky cup",
     "text": "You wash the cups after dinner. That is your job. One cup has dried smoothie stuck inside. It will not come off. Your brother Arjun washes tomorrow.",
     "ask": "One sticky cup is left. What do you do?",
     "talk": "Which part of a job do you want to skip?",
     "choices": {
      "soak": {
       "label": "Leave the sticky cup in the sink",
       "impact": "The cup is hard to clean. But now Arjun has to wash it tomorrow. It was your job tonight.",
       "next": "Go back. Wash the cup before bed.",
       "close": "The hard part is your part too."
      },
      "quick": {
       "label": "Wash it fast and put it away sticky",
       "impact": "You washed it yourself. That is good. But it is still sticky inside. Someone has to wash it again.",
       "next": "Take it back out. Use warm water and scrub.",
       "close": "Fast is not the same as clean."
      },
      "smart": {
       "label": "Fill it with warm water, then scrub",
       "impact": "The warm water makes the sticky part soft. Then it comes right off. Your job is all done.",
       "next": "Dry the cup. Put it away.",
       "close": "You did the whole job."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-cart",
   "title": "The returns cart",
   "place": "School library · ten minutes to the bell",
   "text": "You’re a library helper, and Ms. Flores trusts you to shelve the returns cart on your own. Twenty books are left, and the bell rings in ten minutes. Helpers who finish early get the beanbag corner. You could slide the whole stack onto any shelf.",
   "ask": "Nobody is checking the shelves. What do you do?",
   "alt": "In a library, you stand alone holding a book and thinking, with nobody nearby to check your work.",
   "talk": "What is a job you do when nobody is checking? How do you decide how carefully to do it?",
   "adult": "teacher",
   "scene": {
    "bg": "library",
    "me": [
     "thinking",
     "hold",
     "book"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "tell",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Shelve what you can correctly, then tell Ms. Flores, “I have eight left. Should I finish tomorrow?”",
     "impact": "Every book you shelve can be found by the next person who looks for it, which is the point of the job. Telling Ms. Flores what’s left lets her decide what happens next. She learns that when you say something is done, it is.",
     "next": "Leave the unfinished books in order on the cart, so you or the next helper can pick up right where you stopped.",
     "close": "A helper people trust can say, “I didn’t finish yet.”"
    },
    {
     "id": "easy",
     "kind": "mixed",
     "act": "hide",
     "label": "Shelve the ones you’re sure about, tuck the tricky ones under the cart and say nothing",
     "impact": "The books you did shelve are in the right place, and that’s real work. But the hard ones are still unshelved, and nobody knows. Ms. Flores may think the cart is finished, and someone hunting for one of those books won’t find it.",
     "next": "Close the gap with one sentence: “I did twelve, but I wasn’t sure about these. Can you show me where they go?”",
     "close": "Half done is fine when someone knows it’s half done."
    },
    {
     "id": "shove",
     "kind": "risky",
     "act": "read",
     "label": "Slide the whole stack onto the nearest shelf and head for the beanbags",
     "impact": "The beanbags are a fair reward, and nobody would know today. But a book on the wrong shelf is as good as lost. Someone will search for it and give up, and Ms. Flores may spend an hour finding what took you seconds to misplace.",
     "next": "Go back and pull that stack. Shelve what you can correctly, and tell Ms. Flores how many are left.",
     "close": "A job nobody checks is still a job somebody counts on."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are a library helper. Ms. Flores trusts you to put returned books back by yourself. Twenty books are left, and the bell rings in ten minutes. Helpers who finish early get the beanbags. You could shove them all on any shelf.",
     "ask": "Nobody is checking the shelves. What do you do?",
     "talk": "What job do you do when nobody is checking? How carefully do you do it?",
     "choices": {
      "tell": {
       "label": "Shelve what you can, then tell Ms. Flores, “I have eight left.”",
       "impact": "Every book you put away can be found by the next reader. Ms. Flores knows what is left and can decide what to do. She learns that your “done” means done.",
       "next": "Leave the last books in order on the cart so someone can finish them tomorrow.",
       "close": "A trusted helper can say, “I didn’t finish.”"
      },
      "easy": {
       "label": "Shelve the easy ones and hide the tricky ones under the cart",
       "impact": "The books you put away are in the right place, and that is real work. But nobody knows the hard ones are still there. Ms. Flores may think the cart is done.",
       "next": "Tell her. “I did twelve, but I wasn’t sure about these. Where do they go?”",
       "close": "Half done is fine when someone knows."
      },
      "shove": {
       "label": "Shove the whole stack on the nearest shelf and go sit down",
       "impact": "Nobody would know today. But a book on the wrong shelf is almost lost. Someone will look for it and not find it.",
       "next": "Go back and pull the stack out. Shelve what you can, and tell Ms. Flores what is left.",
       "close": "Somebody is counting on that job."
      }
     }
    },
    "early": {
     "title": "The book bins",
     "place": "Book corner · cleanup time",
     "text": "You are the book helper today. Books go back in the right bins. Lots of books are left. Play time is starting. Ms. Flores is busy.",
     "ask": "Nobody is looking. What do you do?",
     "talk": "What is your job at school? How do you do it well?",
     "choices": {
      "tell": {
       "label": "Put some away, then ask Ms. Flores for help",
       "impact": "The books go in the right bins. Ms. Flores knows some are left. She can help you finish.",
       "next": "Say, “I have some left. Can you help me?”",
       "close": "It is okay to ask for help."
      },
      "easy": {
       "label": "Do the easy ones and hide the rest",
       "impact": "Some books are in the right bins. That is good. But no one knows the rest are hidden.",
       "next": "Tell Ms. Flores, “I did not finish these.”",
       "close": "Tell someone when you are not done."
      },
      "shove": {
       "label": "Push them all in one bin and go play",
       "impact": "You get to play fast. But the books are in the wrong place. Kids cannot find them.",
       "next": "Go back. Put the books in the right bins.",
       "close": "Kids need to find their books."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-jersey",
   "title": "Jersey in the hamper",
   "place": "Your room · Friday night",
   "text": "You and Dad agreed last month that your soccer uniform is your job now, no reminders. It’s Friday night, the game is tomorrow at nine, and your jersey is in the hamper, stiff with mud. Dad walks past with a laundry basket. Your stomach drops.",
   "ask": "Dad is right there. What do you do?",
   "alt": "In a bedroom at night, Dad stands calmly nearby while you grab your hair, worried.",
   "talk": "What is one thing you are in charge of for yourself now? What helps you remember it without being told?",
   "adult": "dad",
   "scene": {
    "bg": "room",
    "me": [
     "worried",
     "hairGrab"
    ],
    "them": [
     [
      "dad",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "wear",
     "kind": "mixed",
     "act": "silent",
     "label": "Shake the jersey out, spray it with air freshener and say nothing",
     "impact": "You’re handling your own problem without blaming anyone, and that part is good. But the jersey is still muddy, and you’ll feel it all game. Keeping quiet also means you miss the chance to learn the fix, so next Friday could go the same way.",
     "next": "There’s still time tonight. Ask Dad, “Can you show me how to run a quick wash? I forgot my uniform.”",
     "close": "Covering a problem and solving it feel different the next morning."
    },
    {
     "id": "wash",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I forgot my uniform. Can you show me how to run a quick wash?”",
     "impact": "You own the slip without excuses, and you ask for a skill instead of a rescue. Dad will probably be glad to show you, since that’s how the uniform really becomes your job. Tomorrow you play in a clean jersey you took care of yourself.",
     "next": "Set a timer so you move it to the dryer before bed. Then pick a regular wash day, like right after each game, so Friday nights stay calm.",
     "close": "Being in charge includes asking how."
    },
    {
     "id": "blame",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Nobody told me it was still dirty! Can you just wash it?”",
     "impact": "Panic makes it easy to look for someone to hand the problem to. But the deal was no reminders, so the blame may not sit well with Dad. Even if he washes it, the job slides back to him, along with the reminders you wanted to be done with.",
     "next": "Take it back: “Sorry, that’s on me. I forgot. Can you show me how to wash it tonight?”",
     "close": "Blame hands the job back. Owning it keeps the job yours."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Dad agreed that your soccer uniform is your job now. No more reminders. It’s Friday night, and the game is tomorrow. Your jersey is at the bottom of the hamper, stiff with mud. Dad walks by with the laundry. Your stomach drops.",
     "ask": "Dad is right there. What do you do?",
     "talk": "What is one thing you are in charge of for yourself? What helps you remember it?",
     "choices": {
      "wear": {
       "label": "Shake the jersey out, spray it and say nothing",
       "impact": "You are not blaming anyone, and that is good. But the jersey is still muddy. You also don’t learn how to fix it, so it could happen again.",
       "next": "There is still time tonight. Ask Dad, “Can you show me how to wash it? I forgot.”",
       "close": "Hiding a problem is not the same as fixing it."
      },
      "wash": {
       "label": "Say, “I forgot my uniform. Can you show me how to wash it?”",
       "impact": "You own it with no excuses, and you ask to learn. Dad will probably be glad to show you. Tomorrow you play in a clean jersey you took care of.",
       "next": "Set a timer so you remember the dryer. Then pick a wash day, like right after each game.",
       "close": "Being in charge includes asking how."
      },
      "blame": {
       "label": "Say, “Nobody told me it was dirty! Can you just wash it?”",
       "impact": "When you panic, it’s easy to blame someone else. But the deal was no reminders. If Dad washes it, the job goes back to him.",
       "next": "Take it back. “Sorry, I forgot. Can you show me how to wash it tonight?”",
       "close": "Owning it keeps the job yours."
      }
     }
    },
    "early": {
     "title": "The muddy shirt",
     "text": "Your job is to put your soccer shirt in the wash. You forgot. It is muddy, and the game is tomorrow. Dad walks by with the laundry basket.",
     "ask": "Dad is right there. What do you do?",
     "talk": "What job is yours now? What helps you remember it?",
     "choices": {
      "wear": {
       "label": "Shake the shirt and say nothing",
       "impact": "You do not blame Dad. That is good. But the shirt is still muddy.",
       "next": "Tell Dad, “I forgot my shirt. Can we wash it?”",
       "close": "Telling fixes more than hiding."
      },
      "wash": {
       "label": "Say, “Dad, I forgot. Can we wash it?”",
       "impact": "You tell the truth. Dad can help you wash it. Tomorrow your shirt is clean.",
       "next": "Next time, put it in the wash after the game.",
       "close": "Everyone forgets. Then you fix it."
      },
      "blame": {
       "label": "Say, “You did not tell me!”",
       "impact": "You feel worried, so you blame Dad. But it was your job. Blaming does not clean the shirt.",
       "next": "Say, “Sorry, Dad. I forgot. Can you help me?”",
       "close": "Your job is yours to fix."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-timer",
   "title": "Listening for the timer",
   "place": "Grandma’s living room · baking day",
   "text": "Grandma slides the cookies into the oven. “I’ll be in the garden. Come get me when the timer beeps, okay?” You said yes. Now you’re three pages from the end of your comic, right at the big reveal. The timer beeps. Your eyes stay on the page.",
   "ask": "The timer is beeping. What do you do?",
   "alt": "In a living room, Grandma smiles and waves on her way out to the garden while you hold a book, curious about what happens next.",
   "talk": "When has someone counted on you for one small job? What made it easy or hard to do it right away?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "curious",
     "hold",
     "book"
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
     "id": "finish",
     "kind": "risky",
     "act": "read",
     "label": "Finish the last three pages first, then go get Grandma",
     "impact": "Three pages feels like no time, especially at the best part. But ovens don’t wait, and cookies can go from golden to burnt in about that long. Grandma is out in the garden trusting that the beep means you’re already on your way.",
     "next": "Put the comic face down and go now. If the cookies are already too dark, tell her what happened: “I kept reading after it beeped. I’m sorry.”",
     "close": "Some jobs are one moment long, and that moment is the job."
    },
    {
     "id": "shout",
     "kind": "mixed",
     "act": "yell",
     "to": "solo",
     "label": "Stay on the couch and yell, “Grandma! Timer!” toward the back door",
     "impact": "You did react right away, and that matters. But a shout from the couch may not carry out to the garden, and you can’t tell whether she heard. If she didn’t, the cookies keep baking while you both think it’s handled.",
     "next": "Walk to the back door and make sure she hears you. A message only counts once it arrives.",
     "close": "Saying it and making sure it’s heard are two steps."
    },
    {
     "id": "go",
     "kind": "strong",
     "act": "tell",
     "label": "Mark your page, go straight to the garden and say, “Grandma, the timer went off!”",
     "impact": "The comic will be exactly where you left it, and the cookies won’t. Grandma gets to the oven in time because you did the one thing she asked, right when it mattered. She’ll likely hand you bigger kitchen jobs after this.",
     "next": "Ask if you can help move the cookies to the cooling rack. Then finish your last three pages with a warm one.",
     "close": "The page will wait. The oven won’t."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma puts the cookies in the oven and sets the timer. “I’ll be in the garden. Come get me when it beeps, okay?” You said yes. Now you are three pages from the end of your comic. The timer starts beeping. Your eyes stay on the page.",
     "ask": "The timer is beeping. What do you do?",
     "talk": "When has someone counted on you for one small job? Was it easy or hard to do right away?",
     "choices": {
      "finish": {
       "label": "Finish the last three pages, then go get Grandma",
       "impact": "Three pages feels like no time. But cookies can burn in about that long. Grandma is trusting that you are already on your way.",
       "next": "Put the comic down and go now. If the cookies got too dark, tell her what happened.",
       "close": "Some jobs can’t wait even one minute."
      },
      "shout": {
       "label": "Stay on the couch and yell, “Grandma! Timer!”",
       "impact": "You did something right away, and that matters. But she may not hear you from the garden. Then the cookies keep baking, and nobody knows.",
       "next": "Walk to the back door and make sure she hears you.",
       "close": "Make sure your message gets there."
      },
      "go": {
       "label": "Mark your page and go tell Grandma, “The timer went off!”",
       "impact": "Your comic will be right where you left it. The cookies won’t wait. Grandma gets to the oven in time because you did what she asked.",
       "next": "Ask if you can help put the cookies on the rack. Then finish your comic with a warm cookie.",
       "close": "The page will wait. The oven won’t."
      }
     }
    },
    "early": {
     "text": "Grandma puts cookies in the oven. “Come get me when it beeps,” she says. She goes to the garden. You are reading a comic. Beep, beep, beep! The timer goes off.",
     "ask": "The timer is beeping. What do you do?",
     "talk": "Who counts on you to do a small job? What is it?",
     "choices": {
      "finish": {
       "label": "Read to the end, then get Grandma",
       "impact": "You want to finish. But cookies burn fast. Grandma is waiting for you to come.",
       "next": "Put the comic down. Go get Grandma now.",
       "close": "Some jobs cannot wait."
      },
      "shout": {
       "label": "Stay there and yell, “Grandma! Timer!”",
       "impact": "You try to tell her. That is good. But she is outside. She may not hear you.",
       "next": "Walk to the door. Make sure she hears.",
       "close": "Go where she can hear you."
      },
      "go": {
       "label": "Go tell Grandma, “It beeped!”",
       "impact": "Grandma comes right in. The cookies are just right. You did what she asked.",
       "next": "Ask to help. Then read your comic with a cookie.",
       "close": "The comic can wait. Cookies cannot."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-ball",
   "title": "One ball by the fence",
   "place": "School field · end of PE",
   "text": "This week you’re the PE equipment manager, so getting every ball back in the bin is on you. The whistle blows. You count five soccer balls, not six. The last one sits against the back fence. “Leave it,” Sienna says. “We’ll be late.” Your chest tightens.",
   "ask": "The class is heading in. What do you do?",
   "alt": "On a sports field, a coach waves everyone in and a classmate with a bob talks impatiently with one hand out while you hold a ball, uneasy.",
   "talk": "When have you had a job where one small thing was left at the end? What made you finish it or leave it?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "hold",
     "ball"
    ],
    "them": [
     [
      "coach",
      "neutral",
      "wave"
     ],
     [
      "k3",
      "annoyed",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Jog over to Mr. Abara and say, “One ball is by the back fence. Can I run and get it?”",
     "impact": "It takes ten seconds, and now the person in charge knows where you are and why. Mr. Abara will probably say yes or send someone with you. The bin goes back full, and you aren’t marked late for doing your job.",
     "next": "Run it back, count to six out loud and close the bin. Tomorrow, count the balls a minute before the whistle so nothing is a surprise.",
     "close": "Finishing the job and telling the right person go together."
    },
    {
     "id": "leave",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Go in with Sienna and figure whoever kicked it out there should get it",
     "impact": "It’s true that someone else kicked it, and being late feels like a real cost. But the job this week is the bin, not who kicked what. A ball left out may be gone by tomorrow, and the next class comes up one short.",
     "next": "Tell Mr. Abara as soon as you’re inside: “I left one ball by the back fence. Can I get it now or right after class?”",
     "close": "“Not my fault” and “not my job” aren’t the same sentence."
    },
    {
     "id": "sprint",
     "kind": "mixed",
     "act": "walk",
     "to": 1,
     "label": "Sprint to the fence for the ball without telling anyone",
     "impact": "You cared enough to finish the job, and the bin ends up full. But nobody knows where you went. Mr. Abara may count heads at the door and come up one short, and you could walk in late with no one aware that you were doing your job.",
     "next": "Add one step next time. Call, “Mr. Abara, I’m grabbing the last ball!” and wait for his nod before you run.",
     "close": "Doing the right thing works better when someone knows you’re doing it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are the PE equipment helper this week. Every ball goes back in the bin. The whistle blows. You count five balls, but there should be six. The last one is way over by the fence. “Leave it,” Sienna says. “We’ll be late.”",
     "ask": "The class is heading in. What do you do?",
     "talk": "When did you have a job with one small thing left at the end? What did you do?",
     "choices": {
      "check": {
       "label": "Tell Mr. Abara, “One ball is by the fence. Can I go get it?”",
       "impact": "It takes ten seconds. Now the teacher knows where you are and why. The bin goes back full, and you aren’t in trouble for being late.",
       "next": "Run it back and count to six out loud. Tomorrow, count the balls before the whistle.",
       "close": "Finish the job, and tell the right person."
      },
      "leave": {
       "label": "Go in with Sienna because someone else kicked it out there",
       "impact": "It’s true that someone else kicked it. But this week the bin is your job. A ball left out might be gone tomorrow.",
       "next": "Tell Mr. Abara right away. “I left one ball by the fence. Can I get it now?”",
       "close": "“Not my fault” is not the same as “not my job.”"
      },
      "sprint": {
       "label": "Sprint to the fence for the ball without telling anyone",
       "impact": "You cared enough to finish the job, and that is good. But nobody knows where you went. Mr. Abara may count the class and wonder where you are.",
       "next": "Next time, call out first. “Mr. Abara, I’m getting the last ball!” Then wait for his nod.",
       "close": "Tell someone before you go."
      }
     }
    },
    "early": {
     "text": "You are the ball helper today. All the balls go in the bin. The whistle blows. One ball is far away by the fence. “Leave it,” Sienna says. “Let’s go in!”",
     "ask": "The class is going in. What do you do?",
     "talk": "What job have you had at school? Was any part hard?",
     "choices": {
      "check": {
       "label": "Tell Mr. Abara, “One ball is by the fence.”",
       "impact": "Now Mr. Abara knows. He can let you get it. All the balls get back in the bin.",
       "next": "Ask, “Can I go get it?” Then put it in the bin.",
       "close": "Tell the teacher. Then finish."
      },
      "leave": {
       "label": "Go in with Sienna and leave the ball",
       "impact": "You did not kick it there. But the balls are your job today. The ball could get lost.",
       "next": "Tell Mr. Abara, “I left one ball outside.”",
       "close": "Your job is all the balls."
      },
      "sprint": {
       "label": "Run to the fence and tell no one",
       "impact": "You want to do your job. That is good. But Mr. Abara does not know where you are.",
       "next": "Next time say, “I’m getting the last ball!”",
       "close": "Tell a grown-up before you go."
      }
     }
    }
   }
  },
  {
   "id": "responsibility-trade",
   "title": "The chore trade",
   "place": "Upstairs bathroom · Saturday morning",
   "text": "Last week your sister Mei took your trash night so you could see a movie. You promised to clean the bathroom on Saturday. It’s Saturday. Mei holds out the spray bottle. “A deal’s a deal.” The sink is crusted with toothpaste. Your shoulders slump.",
   "ask": "Mei is holding out the spray bottle. What do you do?",
   "alt": "At home, a girl with long dark hair holds something out to you with a firm look while you shrug, feeling glum.",
   "talk": "Have you ever traded jobs or favors with someone? What makes a trade feel fair once your half is already used up?",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "shrug"
    ],
    "them": [
     [
      "k10",
      "firm",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "half",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Take the bottle, wipe the sink and mirror fast and say, “There, done.”",
     "impact": "You showed up and did some of it, which is more than backing out. But Mei did your whole trash night, not half of it. A quick wipe leaves the tub and floor for her, so the trade ends up uneven, and she may remember that next time you ask.",
     "next": "Finish what she’d normally do, the tub, the toilet and the floor. Or ask, “What’s left so we’re even?”",
     "close": "A trade is only fair when both halves are whole."
    },
    {
     "id": "deal",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “You’re right. Show me what you usually do, and I’ll do all of it.”",
     "impact": "Your half of the deal was easy to promise when the movie was still ahead of you, and now you pay it anyway. Mei sees that trading with you is safe. That makes her far more likely to say yes the next time you need a night off.",
     "next": "Ask what “clean” means to her before you start, so you’re done in one go. For the next trade, agree on the exact day up front.",
     "close": "Your word is worth the most after you’ve already gotten your part."
    },
    {
     "id": "wiggle",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “I never said which Saturday. I’ll do it some other time.”",
     "impact": "The bathroom is gross, and maybe nobody named a date. But Mei has already done her half, so a loophole feels to her like a broken deal. She may stop trading with you, or bring a parent into something the two of you could have settled.",
     "next": "Repair it fast: “Okay, that wasn’t fair. I’ll do it today.” If today truly can’t work, offer an exact day and time and stick to it.",
     "close": "A loophole can win the argument and still lose the trust."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week your sister Mei did your trash night so you could see a movie. You said you would clean the bathroom for her on Saturday. Now it’s Saturday. Mei holds out the spray bottle. “A deal’s a deal.” Your shoulders slump.",
     "ask": "Mei is holding out the spray bottle. What do you do?",
     "talk": "Have you ever traded jobs with someone? What makes a trade feel fair to both people?",
     "choices": {
      "half": {
       "label": "Wipe the sink and mirror fast and say, “There, done.”",
       "impact": "You showed up, and that is better than backing out. But Mei did your whole trash night, not half. A quick wipe leaves the rest for her.",
       "next": "Finish the tub, the toilet and the floor. Or ask Mei, “What’s left so we’re even?”",
       "close": "A trade is fair when both halves are whole."
      },
      "deal": {
       "label": "Say, “You’re right. Show me what you do, and I’ll do it all.”",
       "impact": "It was easy to promise before the movie. Now you keep the promise anyway. Mei sees that trading with you is safe, so she may say yes next time.",
       "next": "Ask what “clean” means to her before you start. Next time, agree on the day first.",
       "close": "Keep your word after you get your part."
      },
      "wiggle": {
       "label": "Say, “I didn’t mean this Saturday. I’ll do it another time.”",
       "impact": "The bathroom is gross, and you would rather wait. But Mei already did her half. To her, this feels like a broken deal.",
       "next": "Fix it fast. “Okay, that wasn’t fair. I’ll do it today.”",
       "close": "A way out can still cost you trust."
      }
     }
    },
    "early": {
     "place": "Kitchen · before dinner",
     "text": "Yesterday Mei did your job. She fed the cat for you. You said, “I will set the table for you tomorrow.” Now it is time. Mei holds out the napkins.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "Have you traded jobs with someone? Was it fair?",
     "choices": {
      "half": {
       "label": "Put out the napkins and say, “Done!”",
       "impact": "You did a little. That is good. But Mei did your whole job. The forks and cups are still left.",
       "next": "Finish the table. Put out forks and cups too.",
       "close": "Do your whole part."
      },
      "deal": {
       "label": "Say, “A deal is a deal,” and set the table",
       "impact": "Mei helped you first. Now you help her back. She knows she can trade with you again.",
       "next": "Ask Mei, “Did I get it all?”",
       "close": "You kept your deal."
      },
      "wiggle": {
       "label": "Say, “Not today. I’ll do it later.”",
       "impact": "You do not feel like it now. But Mei already did her part. She feels let down.",
       "next": "Say, “Sorry, Mei. I’ll do it now.”",
       "close": "A deal is for both of you."
      }
     }
    }
   }
  }
 ]
});
