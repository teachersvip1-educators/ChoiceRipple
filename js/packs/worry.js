/* ChoiceLabs — Worry and nervous feelings (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js worry */
CRData.pack({
 "topic": "worry",
 "scenarios": [
  {
   "id": "worry-blank",
   "title": "Blank on question one",
   "place": "Classroom · math test",
   "text": "Ms. Petrakis sets the math test on your desk and says, “You may begin.” You studied all week. But you read question one and your mind goes white, like someone erased it. Your heart thumps, and your pencil feels slippery in your hand.",
   "ask": "The clock is ticking. What do you do?",
   "alt": "In a classroom, your teacher stands holding a stack of papers while you sit behind a desk with both hands on your head.",
   "talk": "When has your mind gone blank even though you knew the answer? What helps your body settle when that happens?",
   "scene": {
    "bg": "classroom",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "teacher",
      "neutral",
      "hold",
      "papers"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "rush",
     "kind": "risky",
     "act": "write",
     "label": "Scribble down any answers as fast as you can, just to get it over with",
     "impact": "Wanting the awful feeling to end is completely normal. But racing through means the test shows your nerves, not what you studied. And the worry usually comes back the minute you hand it in.",
     "next": "Next time, give yourself one slow minute before you write anything. If there’s still time today, go back and redo the questions you rushed.",
     "close": "Fast gets you out of the feeling, but not through the test."
    },
    {
     "id": "breathe",
     "kind": "strong",
     "act": "breathe",
     "label": "Put your pencil down, take three slow breaths, and start with a question you know",
     "impact": "A blank mind is your body’s alarm going off, not proof that you forgot everything. Slow breaths tell the alarm it can quiet down. Starting with an easy question gives your brain a way back in, and the rest often follows.",
     "next": "Breathe in for four counts and out for six, three times. Then scan the page for one problem you recognize and begin there.",
     "close": "What you studied is still in there. It needs a calm minute to come back."
    },
    {
     "id": "stare",
     "kind": "mixed",
     "act": "think",
     "label": "Stay on question one and push yourself harder to remember",
     "impact": "You didn’t give up, and that takes grit. But a worried brain is like a stuck drawer, and yanking harder usually jams it more. The minutes you spend on one question are minutes you can’t use on the ones you know.",
     "next": "Circle question one and move on. Answer something easier first, then come back when your mind has warmed up.",
     "close": "Stuck on one doesn’t mean stuck on all."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Petrakis puts the math test on your desk. “You may begin,” she says. You studied all week. But when you read question one, your mind goes blank. Your heart thumps, and your pencil feels slippery.",
     "ask": "The clock is ticking. What do you do?",
     "talk": "When has your mind gone blank on something you knew? What helped your body settle?",
     "choices": {
      "rush": {
       "label": "Write any answers fast, just to get it over with",
       "impact": "Wanting the bad feeling to stop is normal. But rushing shows your nerves, not what you know. The worry may come back when you hand it in.",
       "next": "Next time, take one slow minute first. If there is time today, go back and fix the ones you rushed.",
       "close": "Fast ends the feeling, but it doesn’t help the test."
      },
      "breathe": {
       "label": "Put your pencil down, breathe slowly three times, and start with one you know",
       "impact": "A blank mind is your body’s alarm going off. It doesn’t mean you forgot everything. Slow breaths quiet the alarm, and an easy question helps your brain get started.",
       "next": "Breathe in for four counts and out for six. Do it three times. Then find one problem you know and start there.",
       "close": "What you studied is still in there."
      },
      "stare": {
       "label": "Stay on question one and try harder to remember",
       "impact": "You didn’t give up, and that is good. But a worried brain is like a stuck drawer. Pulling harder can jam it more, and time runs out for the rest.",
       "next": "Circle question one and move on. Do an easier one first, then come back.",
       "close": "Stuck on one doesn’t mean stuck on all."
      }
     }
    },
    "early": {
     "text": "Ms. Petrakis gives you a math paper. “You may start,” she says. You know how to add. But now your head feels empty. Your heart beats fast.",
     "ask": "The paper is waiting. What do you do?",
     "talk": "When did you forget something you knew? What helped?",
     "choices": {
      "rush": {
       "label": "Write any numbers fast to be done",
       "impact": "You want the bad feeling to stop. That is okay. But fast answers do not show what you know.",
       "next": "Next time, stop first. Take one slow breath.",
       "close": "Slow down. You know a lot."
      },
      "breathe": {
       "label": "Take three slow breaths, then do an easy one",
       "impact": "Slow breaths calm your body. Then your brain can think again. One easy problem gets you started.",
       "next": "Breathe in slowly. Blow out slowly. Do it three times.",
       "close": "What you know is still in your head."
      },
      "stare": {
       "label": "Look at the first one and try harder",
       "impact": "You keep trying. That is good. But you stay stuck, and time goes by.",
       "next": "Skip it. Do one you know. Then come back.",
       "close": "Stuck on one is not stuck on all."
      }
     }
    }
   }
  },
  {
   "id": "worry-sleepover",
   "title": "Saturday at Marisol’s",
   "place": "Car · ride home from school",
   "text": "In the car, Mom says, “Marisol’s mom texted. You’re invited to the birthday sleepover on Saturday!” You’ve never slept anywhere but home. What if you can’t fall asleep? What if you want to leave at midnight and everyone finds out? Your stomach drops.",
   "ask": "Mom glances over, waiting. What do you say?",
   "alt": "In the car, Mom smiles and talks with one hand out while you sit beside her hugging your own arms.",
   "talk": "What is something you wanted to do but felt nervous about? Who could help you make a plan for the hard part?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "worried",
     "hug"
    ],
    "them": [
     [
      "mom",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "yes",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Sure, sounds fun,” and keep the worry to yourself",
     "impact": "Saying yes is brave, and you might end up having a great night. But a worry nobody knows about has to be carried alone. If it gets big at bedtime, there’s no plan, and you’d be making one up in the dark at someone else’s house.",
     "next": "Before Saturday, let Mom in: “I do want to go. I’m just nervous about sleeping there. Can we plan what I’d do if it gets hard?”",
     "close": "A yes is easier to keep when someone knows the hard part."
    },
    {
     "id": "nope",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Sleepovers are boring. I don’t want to go”",
     "impact": "Skipping it makes the knot in your stomach loosen right away, so of course it’s tempting. But the worry learns that staying home is the only way to feel okay, and the next invitation gets harder. You’d also miss Marisol’s birthday.",
     "next": "Tell Mom the real reason: “Actually, I’m nervous about sleeping away from home.” Then ask what could make it easier to try.",
     "close": "When worry answers for you, it gets a little bigger."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "tell",
     "label": "Tell Mom, “I want to go, but I’m nervous about sleeping away from home”",
     "impact": "Saying it out loud turns a secret worry into a problem two people can solve. Mom might suggest bringing your own pillow, or agree on a quick call before bed. Knowing there’s a plan often shrinks the what-ifs enough to enjoy the party.",
     "next": "Make the plan together: what to pack, when you could call, and what you’d say if you needed a ride home. Then tell Marisol yes.",
     "close": "You can be nervous and still go."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the car, Mom says, “You’re invited to Marisol’s birthday sleepover on Saturday!” You have never slept away from home. What if you can’t fall asleep? What if you want to go home in the night? Your stomach drops.",
     "ask": "Mom is waiting for an answer. What do you say?",
     "talk": "What have you wanted to do but felt nervous about? Who could help you make a plan?",
     "choices": {
      "yes": {
       "label": "Say, “Sure, sounds fun,” and keep the worry inside",
       "impact": "Saying yes is brave, and it might be a great night. But nobody knows about your worry. If it gets big at bedtime, you won’t have a plan.",
       "next": "Before Saturday, tell Mom. “I want to go. I’m just nervous about sleeping there. Can we make a plan?”",
       "close": "Yes is easier when someone knows the hard part."
      },
      "nope": {
       "label": "Say, “Sleepovers are boring. I don’t want to go”",
       "impact": "Staying home makes the knot in your stomach go away fast. But then the next invitation feels even harder. You would miss Marisol’s birthday too.",
       "next": "Tell Mom the real reason. “I’m nervous about sleeping away from home.” Then ask what could help.",
       "close": "When worry answers for you, it grows."
      },
      "plan": {
       "label": "Tell Mom, “I want to go, but I’m nervous about sleeping there”",
       "impact": "Now the worry isn’t a secret, and two people can work on it. Mom might say to bring your pillow or call before bed. A plan makes the what-ifs smaller.",
       "next": "Make the plan together. What will you pack? When can you call? Then tell Marisol yes.",
       "close": "You can be nervous and still go."
      }
     }
    },
    "early": {
     "text": "Mom says, “Marisol wants you to sleep over on Saturday!” You have never slept away from home. What if you miss Mom? Your tummy feels funny.",
     "ask": "Mom smiles at you. What do you say?",
     "talk": "What feels fun and scary at the same time?",
     "choices": {
      "yes": {
       "label": "Say, “Okay,” and hide the worry",
       "impact": "Saying yes is brave. But Mom does not know you are worried. She can’t help yet.",
       "next": "Tell Mom, “I want to go, but I feel nervous.”",
       "close": "Mom can help when she knows."
      },
      "nope": {
       "label": "Say, “No. Sleepovers are boring.”",
       "impact": "Your tummy feels better now. But you miss the party. Next time feels even harder.",
       "next": "Tell Mom the true thing. “I feel scared to sleep there.”",
       "close": "It is okay to feel nervous."
      },
      "plan": {
       "label": "Tell Mom, “I want to go, but I’m nervous.”",
       "impact": "Now Mom knows. She can help you make a plan. A plan makes the worry smaller.",
       "next": "Pack your own pillow. Ask if you can call Mom at bedtime.",
       "close": "You can feel nervous and still go."
      }
     }
    }
   }
  },
  {
   "id": "worry-dentist",
   "title": "The waiting room",
   "place": "Dentist’s office · after school",
   "text": "You’re in the dentist’s waiting room with Dad, and today Dr. Banerjee is filling a cavity. Down the hall, something whirs and buzzes. Your hands grip the chair, and your knee won’t stop bouncing. Dad looks up from his magazine. “You okay?”",
   "ask": "They’ll call your name any minute. What do you do?",
   "alt": "In a waiting room, Dad looks at you with a caring face and one hand out while you sit with your arms held stiff.",
   "talk": "What appointment or event makes your body feel jumpy? What is one thing you could ask for to make it easier?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "dad",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "signal",
     "kind": "strong",
     "act": "tell",
     "label": "Tell Dad, “I’m nervous. Can we ask Dr. Banerjee for a stop signal?”",
     "impact": "Naming the feeling lets Dad help with the real problem, which is not knowing what’s coming. Most dentists are glad to explain each step and to pause when you raise a hand. Having a way to say stop makes it much easier to keep going.",
     "next": "In the chair, say it yourself: “I’m a bit nervous. Could you tell me what you’re doing, and stop if I raise my hand?”",
     "close": "You don’t have to feel calm to do it. A plan is enough."
    },
    {
     "id": "askagain",
     "kind": "risky",
     "act": "ask",
     "label": "Keep asking Dad, “Will it hurt? Are you sure? Are you really sure?”",
     "impact": "Wanting to be certain makes sense. But Dad can’t promise exactly how it will feel, so each answer only calms you for a minute. Then the worry asks again, a little louder, and you walk in more wound up than before.",
     "next": "Trade the same question for a useful one: “What can I do if I need a break?” That answer gives you something to hold on to.",
     "close": "Worry always wants one more “Are you sure?”"
    },
    {
     "id": "tough",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “I’m fine,” and walk in squeezing your hands together",
     "impact": "Walking in anyway takes courage, and the filling will get done. But nobody in the room knows you’re nervous, so nobody slows down or explains. You spend the whole visit braced for the next surprise, which makes everything feel worse.",
     "next": "It’s not too late once you’re in the chair. Say, “I’m nervous. Can you tell me what’s next before you do it?”",
     "close": "Brave and quiet is still brave. Brave and honest is easier."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are in the dentist’s waiting room with Dad. Today Dr. Banerjee will fill a cavity. Down the hall, something buzzes. Your hands grip the chair, and your knee keeps bouncing. Dad looks up. “You okay?”",
     "ask": "They will call your name soon. What do you do?",
     "talk": "What visit or event makes your body feel jumpy? What could you ask for to make it easier?",
     "choices": {
      "signal": {
       "label": "Tell Dad, “I’m nervous. Can we ask for a stop signal?”",
       "impact": "Now Dad can help with the real problem, which is not knowing what is coming. Most dentists will explain each step. They will stop when you raise your hand.",
       "next": "In the chair, say it yourself. “I’m nervous. Can you tell me what you’re doing? Please stop if I raise my hand.”",
       "close": "You don’t have to feel calm. A plan is enough."
      },
      "askagain": {
       "label": "Keep asking Dad, “Will it hurt? Are you sure?”",
       "impact": "Wanting to be sure makes sense. But Dad can’t promise how it will feel. Each answer helps for a minute, and then the worry asks again.",
       "next": "Ask one useful question instead. “What can I do if I need a break?”",
       "close": "Worry always wants one more “Are you sure?”"
      },
      "tough": {
       "label": "Say, “I’m fine,” and walk in squeezing your hands",
       "impact": "Walking in takes courage. But nobody knows you’re nervous, so nobody slows down or explains. You stay tense the whole time.",
       "next": "You can still speak up in the chair. “I’m nervous. Can you tell me what’s next?”",
       "close": "Brave and honest is easier than brave and quiet."
      }
     }
    },
    "early": {
     "text": "You sit with Dad at the dentist. Dr. Banerjee will fix your tooth today. You hear a buzzing sound. Your legs feel wiggly. Dad asks, “Are you okay?”",
     "ask": "It is almost your turn. What do you do?",
     "talk": "What makes your body feel jumpy? What helps?",
     "choices": {
      "signal": {
       "label": "Tell Dad, “I’m nervous. Can I ask for breaks?”",
       "impact": "Now Dad knows. He can tell the dentist. The dentist can stop when you raise your hand.",
       "next": "Ask the dentist, “Can you tell me what you will do?”",
       "close": "You can be nervous and still do it."
      },
      "askagain": {
       "label": "Ask Dad again and again, “Will it hurt?”",
       "impact": "You want to be sure. But Dad can’t know just how it will feel. The worry keeps asking.",
       "next": "Ask one time, “What if I need a break?”",
       "close": "One good question is enough."
      },
      "tough": {
       "label": "Say, “I’m fine,” and squeeze your hands",
       "impact": "Going in is brave. But no one knows you are nervous. So no one slows down.",
       "next": "Tell the dentist, “I feel nervous. Please go slow.”",
       "close": "It helps to say how you feel."
      }
     }
    }
   }
  },
  {
   "id": "worry-recital",
   "title": "Two names before yours",
   "place": "Community center · recital night",
   "text": "Backstage at the recital, there are two names before yours on the program. Your fingers are cold and your stomach is doing flips. Next to you, a younger student named Chidi tugs your sleeve. “Are you scared?” he whispers. “I’m so scared I might forget everything.”",
   "ask": "Chidi is looking up at you. What do you do?",
   "alt": "Backstage at a recital, under a soft light, a younger boy hugs his own arms and looks scared while you stand beside him with your hands pressed together.",
   "talk": "What does nervous feel like in your body before something big? Has saying it out loud to someone ever helped?",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "together"
    ],
    "them": [
     [
      "k5",
      "scared",
      "hug"
     ]
    ],
    "extra": "light"
   },
   "choices": [
    {
     "id": "fine",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “I’m fine,” and turn away to run through your piece again",
     "impact": "Going over your piece feels useful, and wanting quiet before you play is fair. But “I’m fine” leaves Chidi thinking he’s the only one who’s scared. And one more hurried run-through tends to wind your own nerves tighter, not looser.",
     "next": "Give it ten seconds: “Honestly, I’m nervous too. It’s normal.” Then take your quiet minute before you go on.",
     "close": "Hiding nerves takes more energy than sharing them."
    },
    {
     "id": "metoo",
     "kind": "strong",
     "act": "help",
     "label": "Whisper, “Me too. My hands are freezing. Want to do slow breaths with me?”",
     "impact": "Saying “me too” tells both of you that nerves are normal, not a sign that something is wrong. Breathing slowly together gives your body a job besides shaking. Helping Chidi also pulls your attention off your own what-ifs for a minute.",
     "next": "Try it together. Shake out your hands, press your feet into the floor, and breathe out slowly, like blowing on hot soup, three times.",
     "close": "Nervous usually means it matters to you."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Hiss, “Stop talking about it. You’re making it worse”",
     "impact": "When you’re that wound up, someone else’s fear can feel like too much, so snapping is understandable. But it leaves Chidi more frightened and alone right before he plays. You may carry a guilty feeling onto the stage along with the nerves.",
     "next": "Fix it fast: “Sorry, I snapped because I’m nervous too. You’re going to be okay.” Then take one slow breath together.",
     "close": "His fear isn’t the problem. It’s the same one you have."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are backstage at the recital. There are two names before yours. Your fingers are cold, and your stomach is doing flips. A younger kid named Chidi tugs your sleeve. “Are you scared?” he whispers. “I’m so scared.”",
     "ask": "Chidi is looking up at you. What do you do?",
     "talk": "What does nervous feel like in your body? Has telling someone ever helped?",
     "choices": {
      "fine": {
       "label": "Say, “I’m fine,” and turn away to practice in your head",
       "impact": "Wanting quiet before you play is fair. But now Chidi thinks he is the only one who is scared. Rushing through your piece again can make your own nerves worse.",
       "next": "Take ten seconds. “I’m nervous too. It’s normal.” Then have your quiet minute.",
       "close": "Hiding nerves is harder than sharing them."
      },
      "metoo": {
       "label": "Whisper, “Me too. Want to do slow breaths with me?”",
       "impact": "“Me too” tells you both that nerves are normal. Slow breaths give your body a job besides shaking. Helping Chidi also gives your mind a break from the what-ifs.",
       "next": "Do it together. Shake out your hands. Then breathe out slowly, like blowing on hot soup, three times.",
       "close": "Nervous usually means it matters to you."
      },
      "snap": {
       "label": "Hiss, “Stop talking about it. You’re making it worse”",
       "impact": "When you are nervous, someone else’s fear can feel like too much. But snapping leaves Chidi more scared and alone. You may feel bad about it on stage too.",
       "next": "Fix it fast. “Sorry. I snapped because I’m nervous too. You’ll be okay.”",
       "close": "His fear is the same one you have."
      }
     }
    },
    "early": {
     "text": "It is show night. You will play your song soon. Your hands feel cold. A little boy named Chidi pulls your sleeve. “Are you scared?” he asks. “I am.”",
     "ask": "Chidi looks up at you. What do you do?",
     "talk": "How does your body feel before a big thing?",
     "choices": {
      "fine": {
       "label": "Say, “I’m fine,” and turn away",
       "impact": "You want some quiet. That is okay. But Chidi thinks only he is scared.",
       "next": "Say, “I feel nervous too. It’s okay.”",
       "close": "Lots of kids feel nervous."
      },
      "metoo": {
       "label": "Say, “Me too. Let’s breathe slowly.”",
       "impact": "Now you both know it is okay. Slow breaths calm your body. Chidi feels less alone.",
       "next": "Blow out slowly, like cooling hot soup. Do it three times.",
       "close": "Nervous means you care."
      },
      "snap": {
       "label": "Say, “Stop it! You make it worse!”",
       "impact": "His fear feels like too much for you. But now Chidi is more scared. You feel bad too.",
       "next": "Say, “Sorry. I’m nervous too. You will be okay.”",
       "close": "He feels just like you."
      }
     }
    }
   }
  },
  {
   "id": "worry-shape",
   "title": "The shape by the closet",
   "place": "Your bedroom · 11 p.m.",
   "text": "It’s late, the house is quiet, and you can’t sleep. By the closet there’s a tall dark shape you don’t remember being there. The floor creaks in the hall. You tell yourself you’re too old for this, but your heart is going fast and your eyes won’t leave that shape.",
   "ask": "The shape hasn’t moved. What do you do?",
   "alt": "In a bedroom at night, with the lights off and nobody else around, you sit up hugging your own arms.",
   "talk": "What does your imagination do when it’s dark or quiet? What helps you check what’s real?",
   "scene": {
    "bg": "room",
    "me": [
     "scared",
     "hug"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "listen",
     "kind": "risky",
     "act": "worry",
     "label": "Lie very still, watch the shape, and listen hard for every sound",
     "impact": "Staying on guard feels like the safe thing to do. But a brain on watch treats every creak as a clue, and a dark shape turns into whatever you fear most. The longer you stare, the more awake and sure of trouble you get.",
     "next": "Give your brain a fact instead of a guess. Switch on the lamp, look at the shape, and say what it really is.",
     "close": "In the dark, imagination fills in the blanks."
    },
    {
     "id": "blanket",
     "kind": "mixed",
     "act": "hide",
     "label": "Pull the blanket over your head and squeeze your eyes shut",
     "impact": "Under the blanket feels cozier, and trying to rest is the right idea. But the shape is still a mystery, so part of you keeps wondering about it. You may doze off, but tomorrow night the same shape will be waiting with the same question.",
     "next": "Take ten seconds to solve it: lamp on, one look, name what it is. Then the blanket is just for being warm.",
     "close": "A worry you’ve checked is easier to sleep next to."
    },
    {
     "id": "lamp",
     "kind": "strong",
     "act": "think",
     "label": "Switch on the lamp, look at the shape, and name what it really is",
     "impact": "Light turns a guess into a fact. It’s your hoodie on the back of the chair, and the creak is the house cooling down, the way it does every night. Once your brain has the real answer, it can stop standing guard and let you rest.",
     "next": "Move the hoodie so the shape is gone, then breathe out slowly a few times. If you’re still uneasy, it’s fine to go tell a parent.",
     "close": "People of every age get jumpy in the dark. Checking is the brave part."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is late, and you can’t sleep. By the closet there is a tall dark shape. You don’t remember it being there. The floor creaks in the hall. Your heart is beating fast, and you can’t stop looking at the shape.",
     "ask": "The shape hasn’t moved. What do you do?",
     "talk": "What does your imagination do when it is dark? What helps you check what is real?",
     "choices": {
      "listen": {
       "label": "Lie very still, watch the shape, and listen for every sound",
       "impact": "Staying on guard feels safe. But in the dark, your brain turns every creak into a clue. The longer you stare, the more awake and worried you get.",
       "next": "Give your brain a fact, not a guess. Turn on the lamp and look at what the shape really is.",
       "close": "In the dark, imagination fills in the blanks."
      },
      "blanket": {
       "label": "Pull the blanket over your head and shut your eyes tight",
       "impact": "It feels cozier under the blanket. But you still don’t know what the shape is, so you keep wondering. Tomorrow night it will be there again.",
       "next": "Take ten seconds. Lamp on, one look, say what it is. Then get cozy.",
       "close": "A worry you’ve checked is easier to sleep near."
      },
      "lamp": {
       "label": "Turn on the lamp, look at the shape, and say what it really is",
       "impact": "Light turns a guess into a fact. The shape is your hoodie on the chair. The creak is the house cooling down, like every night. Now your brain can rest.",
       "next": "Move the hoodie. Then breathe out slowly a few times. If you still feel uneasy, you can go tell a parent.",
       "close": "Lots of people get jumpy in the dark. Checking is brave."
      }
     }
    },
    "early": {
     "text": "It is night. You can’t sleep. You see a big dark shape by the closet. The floor creaks. Your heart beats fast.",
     "ask": "The shape does not move. What do you do?",
     "talk": "What do you think about when it is dark?",
     "choices": {
      "listen": {
       "label": "Stay very still and stare at the shape",
       "impact": "You want to stay safe. But staring makes the shape look scarier. Now you are wide awake.",
       "next": "Turn on your lamp. Look at what it really is.",
       "close": "The dark can play tricks."
      },
      "blanket": {
       "label": "Hide under the blanket",
       "impact": "It feels cozy under there. But you still do not know what the shape is. You keep thinking about it.",
       "next": "Turn on the lamp. Take one look. Then get cozy.",
       "close": "Looking helps you know."
      },
      "lamp": {
       "label": "Turn on the lamp and look",
       "impact": "Now you can see. It is just your hoodie on the chair. Your body starts to calm down.",
       "next": "Move the hoodie. Take slow breaths. You can call Mom or Dad too.",
       "close": "Light shows you what is real."
      }
     }
    }
   }
  },
  {
   "id": "worry-tray",
   "title": "Yesterday’s tray",
   "place": "Cafeteria doors · lunchtime",
   "text": "Yesterday you dropped your whole lunch tray. The crash echoed, and half the cafeteria clapped. Now you’re outside the same doors with Soraya, and your face is already hot. Griffin walks past and grins. You’re sure everyone in there is still thinking about it.",
   "ask": "Soraya holds the door open. What do you do?",
   "alt": "At the cafeteria, a friend looks at you kindly with one hand out and another classmate smiles nearby while you cover your face with your hands.",
   "talk": "When have you been sure everyone was thinking about your mistake? How long do you remember other people’s slip-ups?",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "faceHide"
    ],
    "them": [
     [
      "k6",
      "caring",
      "half"
     ],
     [
      "k2",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask Soraya, “Honest question. Is anyone still thinking about the tray?”",
     "impact": "Worry acts like a mind reader that always guesses the worst. Checking with someone you trust swaps the guess for real information. Soraya may tell you most people forgot by the end of lunch, because they were busy with their own day.",
     "next": "Then walk in with her and get your food. If someone does bring it up, a shrug and “Yep, that was loud” ends it quickly.",
     "close": "People think about your slip-ups far less than you do."
    },
    {
     "id": "joke",
     "kind": "mixed",
     "act": "joke",
     "to": 0,
     "label": "Walk in and announce, “Stand back, everybody, I’m carrying a tray!”",
     "impact": "You walked back in, which is the hard part, and laughing at yourself can take the sting out. But jumping in first also reminds everyone of something most had forgotten. And joking on the outside while cringing inside is tiring to keep up.",
     "next": "You don’t owe anyone a show. Next time just walk in, get your lunch, and save the joke for if somebody else mentions it.",
     "close": "You can let a small moment stay small."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Tell Soraya you’re not hungry and spend lunch in the library",
     "impact": "Staying away means nobody can look at you, and that relief is real. But you never find out that most people have moved on. Tomorrow the doors will feel even harder to walk through, and you’ll be hungry all afternoon.",
     "next": "Go in tomorrow with Soraya, or even for the last ten minutes today. Each time you walk in, the worry has less to say.",
     "close": "Staying away keeps the worry’s story going."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday you dropped your whole lunch tray. It crashed, and lots of kids clapped. Now you are at the cafeteria doors with Soraya. Your face is already hot. Griffin walks by and grins. You are sure everyone still remembers.",
     "ask": "Soraya holds the door open. What do you do?",
     "talk": "When were you sure everyone was thinking about your mistake? Were they really?",
     "choices": {
      "check": {
       "label": "Ask Soraya, “Is anyone still thinking about the tray?”",
       "impact": "Worry guesses what people think, and it guesses the worst. Asking a friend gives you real information. Most kids probably forgot by the end of lunch.",
       "next": "Then walk in with her and get your food. If someone brings it up, shrug and say, “Yep, that was loud.”",
       "close": "People think about your slip-ups less than you do."
      },
      "joke": {
       "label": "Walk in and shout, “Stand back, I’m carrying a tray!”",
       "impact": "You walked back in, and that is the hard part. But the joke reminds everyone of something they forgot. Joking while you feel bad inside is tiring.",
       "next": "You don’t have to put on a show. Next time, just walk in and get your lunch.",
       "close": "You can let a small moment stay small."
      },
      "skip": {
       "label": "Say you’re not hungry and spend lunch in the library",
       "impact": "Nobody can look at you there, and that feels better. But you never find out that people moved on. Tomorrow the doors will feel even harder.",
       "next": "Go in tomorrow with Soraya. You could even go in for the last ten minutes today.",
       "close": "Staying away makes the worry bigger."
      }
     }
    },
    "early": {
     "text": "Yesterday you dropped your lunch tray. Crash! Kids clapped. Today you stand at the lunchroom door with Soraya. Your face feels hot. You think everyone will stare.",
     "ask": "Soraya holds the door. What do you do?",
     "talk": "Do you remember when other kids drop things?",
     "choices": {
      "check": {
       "label": "Ask Soraya, “Do kids still think about it?”",
       "impact": "Soraya can tell you what is true. Most kids forget fast. They think about their own lunch.",
       "next": "Walk in with Soraya. Get your food.",
       "close": "Kids forget fast."
      },
      "joke": {
       "label": "Go in and yell, “Look out! I have a tray!”",
       "impact": "Going in is brave. But now kids remember the crash. You still feel bad inside.",
       "next": "Next time, just walk in and get your lunch.",
       "close": "A small thing can stay small."
      },
      "skip": {
       "label": "Say, “I’m not hungry,” and stay out",
       "impact": "No one can look at you. But you get hungry. Tomorrow the door feels harder.",
       "next": "Go in with Soraya. She will walk with you.",
       "close": "Going in makes the worry smaller."
      }
     }
    }
   }
  },
  {
   "id": "worry-pickup",
   "title": "Fifteen minutes late",
   "place": "Soccer field · after practice",
   "text": "Practice ended fifteen minutes ago. Paloma just waved goodbye from her dad’s car, and now it’s only you and Coach Nakamura, packing up cones. Mom is never late. Your chest tightens, and your mind starts picturing everything that could have gone wrong.",
   "ask": "Still no car at the gate. What do you do?",
   "alt": "On a sports field, your coach holds a ball and looks relaxed while a teammate waves goodbye and you stand with your arms held tight.",
   "talk": "What does your mind jump to when someone is late or plans change? What ordinary reasons could explain it?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "worried",
     "tense"
    ],
    "them": [
     [
      "coach",
      "neutral",
      "hold",
      "ball"
     ],
     [
      "k10",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "walk",
     "kind": "risky",
     "act": "walk",
     "to": 0,
     "label": "Start walking toward home so you’ll meet Mom on the way",
     "impact": "Doing something feels better than standing still with a worry, so this is tempting. But if Mom pulls up and you’re gone, now she’s the one who is worried. Coach Nakamura wouldn’t know where you went, and a short wait becomes a real problem.",
     "next": "Stay where Mom expects you. Tell Coach Nakamura, “My mom’s late and I’m getting worried,” and wait together.",
     "close": "When you’re worried about someone, stay where you can be found."
    },
    {
     "id": "coach",
     "kind": "strong",
     "act": "tell",
     "label": "Tell Coach Nakamura, “My mom’s late, and I’m starting to worry”",
     "impact": "Now you’re not alone with it, and an adult can help by calling or simply waiting with you. Saying it out loud also slows the worried pictures down. Late almost always has a boring reason, like traffic, a long line or a phone left in a bag.",
     "next": "While you wait, list three ordinary reasons she could be late. Then help carry the cones, because busy hands settle a busy mind.",
     "close": "A what-if is a guess, not a fact."
    },
    {
     "id": "bench",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Sit on the bench by yourself and watch every car that goes by",
     "impact": "Staying put is the right call, because Mom knows where to find you. But every car that isn’t hers gives the worry another push. Coach Nakamura can’t tell anything is wrong, so you’re carrying the worried thoughts all by yourself.",
     "next": "You’re in the right spot. Now add one sentence: “Coach, my mom’s late. Could you try calling her?”",
     "close": "Waiting is easier with company."
    }
   ],
   "levels": {
    "upper": {
     "text": "Practice ended fifteen minutes ago. Paloma just left in her dad’s car. Now it is only you and Coach Nakamura, who is picking up cones. Mom is never late. Your chest feels tight, and you start to imagine what went wrong.",
     "ask": "Still no car at the gate. What do you do?",
     "talk": "What does your mind jump to when someone is late? What ordinary reasons could explain it?",
     "choices": {
      "walk": {
       "label": "Start walking toward home to meet Mom on the way",
       "impact": "Doing something feels better than waiting. But if Mom drives up and you are gone, she will be worried. Coach Nakamura won’t know where you went either.",
       "next": "Stay where Mom expects you. Tell Coach Nakamura, “My mom is late, and I’m getting worried.”",
       "close": "When you’re worried, stay where you can be found."
      },
      "coach": {
       "label": "Tell Coach Nakamura, “My mom is late, and I’m worried”",
       "impact": "Now you are not alone with it. Coach can call her or wait with you. Late almost always has a boring reason, like traffic or a long line.",
       "next": "While you wait, think of three ordinary reasons she could be late. Then help carry the cones.",
       "close": "A what-if is a guess, not a fact."
      },
      "bench": {
       "label": "Sit on the bench alone and watch every car go by",
       "impact": "Staying put is smart, because Mom knows where to find you. But each car that isn’t hers makes the worry bigger. Coach can’t tell that anything is wrong.",
       "next": "You are in the right spot. Now add one sentence. “Coach, my mom is late. Can you call her?”",
       "close": "Waiting is easier with company."
      }
     }
    },
    "early": {
     "text": "Soccer is over. Paloma waves bye and goes home. Mom is not here yet. Only Coach Nakamura is left. Your chest feels tight. Where is Mom?",
     "ask": "You do not see Mom’s car. What do you do?",
     "talk": "What do you think about when someone is late?",
     "choices": {
      "walk": {
       "label": "Walk away to go look for Mom",
       "impact": "You want to find Mom. But then Mom can’t find you. Coach will not know where you are.",
       "next": "Stay with Coach. Say, “My mom is late.”",
       "close": "Stay where Mom can find you."
      },
      "coach": {
       "label": "Tell Coach, “My mom is late. I feel worried.”",
       "impact": "Now Coach knows. Coach can call Mom and wait with you. Late most often means slow traffic.",
       "next": "Help Coach pick up the cones while you wait.",
       "close": "You do not have to wait alone."
      },
      "bench": {
       "label": "Sit alone and watch for Mom’s car",
       "impact": "Staying here is smart. But Coach does not know you are worried. You feel all alone.",
       "next": "Say, “Coach, my mom is late. Can you call her?”",
       "close": "Tell a grown-up how you feel."
      }
     }
    }
   }
  },
  {
   "id": "worry-sunday",
   "title": "Sunday night, wide awake",
   "place": "Your bedroom · Sunday night",
   "text": "It’s Sunday night and your brain won’t switch off. Science quiz Tuesday. Swim relay Wednesday. Anjali’s party Friday, where you’ll barely know anyone. Your stomach is in a knot. Grandma leans in the doorway. “Lights out, sweetheart. Big week.”",
   "ask": "Grandma is waiting at the door. What do you do?",
   "alt": "In a bedroom at night, Grandma stands with a caring look and her hands together while you hold your head in your hands.",
   "talk": "What do you do when lots of worries show up at once? Which ones can you do something about, and which can only wait?",
   "adult": "grandma",
   "scene": {
    "bg": "room",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "grandma",
      "caring",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "cram",
     "kind": "mixed",
     "act": "read",
     "label": "Say good night, then pull out your science notes and study in bed until late",
     "impact": "You’re taking the worry seriously and doing something about it, which beats only stewing. But a tired brain holds on to very little. You’d start the big week short on sleep, and the relay and the party would still be circling.",
     "next": "Give the quiz a set time tomorrow, like twenty minutes after school. Tonight, write that plan down and let yourself sleep.",
     "close": "Rest is part of getting ready."
    },
    {
     "id": "sick",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “My stomach hurts. I don’t think I can go to school tomorrow”",
     "impact": "Your stomach really is in a knot, so this hardly feels like a fib. But staying home doesn’t move the quiz, the relay or the party. It only shortens the time you have to get ready, and Grandma ends up worrying about the wrong thing.",
     "next": "Tell her what the knot is about: “It’s not really my stomach. I’ve got a lot this week and I can’t stop thinking about it.”",
     "close": "A worried stomach is real. It needs a plan more than a day at home."
    },
    {
     "id": "list",
     "kind": "strong",
     "act": "write",
     "label": "Ask for five more minutes, write every worry down, and circle one thing to do tonight",
     "impact": "Worries spin faster in your head than they do on paper. On paper, three huge things become a short list, and most of it can’t be done tonight anyway. Doing one small piece, like packing your swim bag, tells your brain the week is under way.",
     "next": "Next to each worry, write the day you’ll deal with it. Leave the list on your desk so it can hold the thoughts while you sleep.",
     "close": "You only have to do tonight’s part tonight."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is Sunday night, and your brain won’t turn off. Science quiz Tuesday. Swim relay Wednesday. Anjali’s party Friday, where you hardly know anyone. Your stomach is in a knot. Grandma leans in the doorway. “Lights out. Big week.”",
     "ask": "Grandma is waiting at the door. What do you do?",
     "talk": "What do you do when lots of worries come at once? Which ones can you do something about?",
     "choices": {
      "cram": {
       "label": "Say good night, then study your science notes in bed until late",
       "impact": "You are doing something about the worry, and that is good. But a tired brain doesn’t remember much. The relay and the party will still be on your mind.",
       "next": "Pick a time to study tomorrow, like twenty minutes after school. Write it down, then sleep.",
       "close": "Rest is part of getting ready."
      },
      "sick": {
       "label": "Say, “My stomach hurts. I can’t go to school tomorrow”",
       "impact": "Your stomach really is in a knot. But staying home doesn’t move the quiz, the relay or the party. Grandma would worry about the wrong thing.",
       "next": "Tell her what the knot is about. “I have a lot this week, and I can’t stop thinking about it.”",
       "close": "A worried stomach needs a plan, not a day at home."
      },
      "list": {
       "label": "Ask for five minutes, write down each worry, and do one small thing",
       "impact": "Worries spin faster in your head than on paper. Written down, they become a short list. Doing one small thing, like packing your swim bag, gets the week started.",
       "next": "Next to each worry, write the day you will work on it. Leave the list on your desk while you sleep.",
       "close": "You only have to do tonight’s part tonight."
      }
     }
    },
    "early": {
     "text": "It is bedtime. You can’t stop thinking. A spelling quiz. Swim class. A party with kids you don’t know. Your tummy hurts. Grandma says, “Lights out, sweetheart.”",
     "ask": "Grandma waits at the door. What do you do?",
     "talk": "What do you think about at bedtime?",
     "choices": {
      "cram": {
       "label": "Stay up late to read your spelling words",
       "impact": "You want to be ready. That is good. But a sleepy brain forgets a lot.",
       "next": "Read your words after school tomorrow. Sleep now.",
       "close": "Sleep helps you get ready."
      },
      "sick": {
       "label": "Say, “My tummy hurts. I can’t go to school.”",
       "impact": "Your tummy does hurt. It hurts from worry. Staying home will not fix the worry.",
       "next": "Tell Grandma, “I have lots of worries tonight.”",
       "close": "Worry can make a tummy hurt."
      },
      "list": {
       "label": "Ask Grandma to help write your worries down",
       "impact": "Now the worries are on paper. They can wait there. Your head feels less full.",
       "next": "Do one small thing. Pack your swim bag. Then sleep.",
       "close": "The paper can hold your worries."
      }
     }
    }
   }
  },
  {
   "id": "worry-order",
   "title": "Next in line",
   "place": "Noodle shop · Saturday lunch",
   "text": "You’re next in line, and your big brother Idris nudges you forward. “You order this time. You’ve got this.” Three people are waiting behind you. You’ve practiced the words in your head, but your mouth is dry and you’re sure they’ll come out wrong.",
   "ask": "The cashier smiles and waits. What do you do?",
   "alt": "At the counter of a noodle shop, your older brother smiles and holds out a hand toward the front while you rub the back of your neck.",
   "talk": "What everyday thing feels harder for you than it looks, like ordering or making a call? What is one small step toward it?",
   "scene": {
    "bg": "cafe",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k9",
      "smile",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "order",
     "kind": "strong",
     "act": "calm",
     "label": "Whisper your order once to practice, then step up and say it",
     "impact": "One quiet run-through gives your mouth the first sentence, which is the hardest one. Cashiers hear hundreds of orders a day, so a stumble won’t stand out. Each time you do it nervous, your brain files it as something you can handle.",
     "next": "If a word comes out wrong, just say it again. Next time, try adding one more small thing, like asking for extra napkins.",
     "close": "It gets easier by doing it, not by waiting to feel ready."
    },
    {
     "id": "whisper",
     "kind": "mixed",
     "act": "ask",
     "label": "Step up beside Idris and whisper your order for him to say",
     "impact": "You stayed in line and chose your own food, and that counts. But Idris is still doing the part that makes you nervous. Your brain doesn’t get the proof that you can do it, so the next counter will feel just as tall.",
     "next": "Split it next time. Idris orders his food, and you say only yours: “And one chicken noodle bowl, please.”",
     "close": "Half a step still counts. The next one is yours."
    },
    {
     "id": "bail",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “You do it. I don’t care what I get,” and go find a table",
     "impact": "Walking away makes the dry mouth and fast heartbeat stop almost at once, which is exactly why it’s tempting. But each escape teaches the worry that ordering really is too much for you. You might also end up with food you didn’t want.",
     "next": "Go back and try one small piece. Stand at the counter with Idris and say just the last part: “Thank you.”",
     "close": "The relief of skipping it is quick. The worry it leaves is not."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are next in line at the noodle shop. Your big brother Idris nudges you forward. “You order this time,” he says. “You’ve got this.” Three people are waiting behind you. Your mouth is dry, and you think the words will come out wrong.",
     "ask": "The cashier smiles and waits. What do you do?",
     "talk": "What everyday thing feels hard for you, like ordering or making a call? What is one small step?",
     "choices": {
      "order": {
       "label": "Whisper your order once to practice, then step up and say it",
       "impact": "Practicing once gives your mouth the first sentence. That is the hardest one. Cashiers hear orders all day, so a small stumble won’t stand out.",
       "next": "If a word comes out wrong, just say it again. Next time, add one more thing, like asking for napkins.",
       "close": "It gets easier by doing it."
      },
      "whisper": {
       "label": "Stand by Idris and whisper your order for him to say",
       "impact": "You stayed in line and picked your own food. That counts. But Idris is still doing the part that makes you nervous, so next time will feel the same.",
       "next": "Next time, share it. Idris orders his food, and you say only yours.",
       "close": "Half a step still counts."
      },
      "bail": {
       "label": "Say, “You do it. I don’t care what I get,” and go sit down",
       "impact": "Walking away makes the nervous feeling stop fast. But it teaches the worry that ordering is too much for you. You might get food you don’t like too.",
       "next": "Go back and try one small part. Stand with Idris and say, “Thank you,” at the end.",
       "close": "Skipping it feels good only for a minute."
      }
     }
    },
    "early": {
     "text": "You are at the noodle shop with your big brother Idris. It is your turn. “You tell them what you want,” Idris says. Your mouth feels dry.",
     "ask": "The cashier smiles at you. What do you do?",
     "talk": "What is hard for you to ask for?",
     "choices": {
      "order": {
       "label": "Practice one time, then say your order",
       "impact": "Practice helps the words come out. The cashier is kind. Now you know you can do it.",
       "next": "If it comes out wrong, just say it again.",
       "close": "Trying makes it easier."
      },
      "whisper": {
       "label": "Whisper your order to Idris to say",
       "impact": "You pick your own food. That is good. But Idris does the hard part for you.",
       "next": "Next time, say just one part. Say, “Noodles, please.”",
       "close": "A small step still counts."
      },
      "bail": {
       "label": "Say, “You do it,” and go sit down",
       "impact": "The nervous feeling stops fast. But next time it feels just as hard. You may not like your food.",
       "next": "Go back to Idris. Say, “Thank you,” to the cashier.",
       "close": "Small tries make worry smaller."
      }
     }
    }
   }
  },
  {
   "id": "worry-tomorrow",
   "title": "We need to talk",
   "place": "School bus · ride home",
   "text": "At the bus line, Lucía catches your arm. “We need to talk tomorrow, okay?” Then she runs for her bus before you can ask why. Now your stomach feels cold, and you’re going over everything you said this week. Next to you, Callum asks, “What’s up?”",
   "ask": "Callum is waiting for an answer. What do you say?",
   "alt": "On a school bus, a classmate in glasses looks at you curiously with one hand out while you sit resting your chin on your hand.",
   "talk": "When have you filled in a blank with the worst guess? What turned out to be true?",
   "scene": {
    "bg": "bus",
    "me": [
     "worried",
     "chin"
    ],
    "them": [
     [
      "k4",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "replay",
     "kind": "risky",
     "act": "worry",
     "label": "Say, “Nothing,” and keep searching the week for what you did wrong",
     "impact": "Trying to solve it before tomorrow feels responsible. But you’re hunting for an answer with no facts, so your mind supplies the worst ones. By bedtime you may be sure Lucía is upset, when she might just want to plan something or ask a favor.",
     "next": "Catch the guess and label it: “I don’t know what she wants yet.” Then ask her first thing tomorrow, before the worry adds more.",
     "close": "Not knowing is uncomfortable, but it isn’t bad news."
    },
    {
     "id": "sayit",
     "kind": "strong",
     "act": "honest",
     "label": "Tell Callum, “Lucía said we need to talk, and I’m imagining the worst”",
     "impact": "A worry said out loud usually sounds smaller than it did inside your head. Callum might point out what the worry left out, like the chance it’s good news. You still won’t know, but you’ll be carrying a question, not an answer you made up.",
     "next": "Decide when you’ll find out: “I’ll ask her before first period.” Until then, each time the guessing starts, remind yourself you don’t know yet.",
     "close": "Until you know, a kind guess is as likely as the worst one."
    },
    {
     "id": "music",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “Just tired,” and put your headphones on for the ride",
     "impact": "Giving your mind a rest with music is a real tool, and it may get you through the ride. But the worry hasn’t been answered, only paused. It tends to come back at bedtime, when it’s quiet and there’s nobody sitting next to you to tell.",
     "next": "Before tonight, say it to someone, or write one line: “I don’t know what Lucía wants. I’ll ask her tomorrow.”",
     "close": "A break from a worry helps. Telling someone helps more."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the bus line, Lucía grabs your arm. “We need to talk tomorrow, okay?” Then she runs to her bus before you can ask why. Now your stomach feels cold. You go over everything you said this week. Next to you, Callum asks, “What’s wrong?”",
     "ask": "Callum is waiting. What do you say?",
     "talk": "When did you guess the worst about something you didn’t know yet? What was really true?",
     "choices": {
      "replay": {
       "label": "Say, “Nothing,” and keep trying to work out what you did wrong",
       "impact": "Trying to figure it out feels helpful. But you have no facts, so your mind makes up the worst ones. Lucía might just want to plan a surprise or ask a favor.",
       "next": "Tell yourself, “I don’t know what she wants yet.” Then ask her first thing tomorrow.",
       "close": "Not knowing feels bad, but it isn’t bad news."
      },
      "sayit": {
       "label": "Tell Callum, “Lucía said we need to talk, and I’m worried”",
       "impact": "A worry often sounds smaller when you say it out loud. Callum might think of things the worry left out. It could even be good news.",
       "next": "Pick a time to find out. “I’ll ask her before class.” Until then, remind yourself you don’t know yet.",
       "close": "A kind guess is as likely as a bad one."
      },
      "music": {
       "label": "Say, “Just tired,” and put your headphones on",
       "impact": "Music can give your mind a rest, and that is a real tool. But the worry is only paused. It may come back at bedtime when it is quiet.",
       "next": "Before tonight, tell someone. Or write one line. “I don’t know yet. I’ll ask her tomorrow.”",
       "close": "A break helps. Telling someone helps more."
      }
     }
    },
    "early": {
     "text": "Lucía says, “I have to tell you something tomorrow!” Then she runs to her bus. Is she mad at you? Your tummy feels funny. Callum asks, “What’s wrong?”",
     "ask": "Callum waits. What do you say?",
     "talk": "Have you ever guessed something bad that was not true?",
     "choices": {
      "replay": {
       "label": "Say, “Nothing,” and think of what you did wrong",
       "impact": "You want to know why. But you can only guess. Your guesses get worse and worse.",
       "next": "Tell yourself, “I don’t know yet. I will ask tomorrow.”",
       "close": "A guess is not the truth."
      },
      "sayit": {
       "label": "Tell Callum, “I’m worried Lucía is mad.”",
       "impact": "Saying it makes the worry smaller. Callum may think of a happy reason. Now you are not alone with it.",
       "next": "Ask Lucía first thing tomorrow.",
       "close": "It might be a happy surprise."
      },
      "music": {
       "label": "Say, “I’m tired,” and look out the window",
       "impact": "Looking out the window rests your mind. But the worry is still there. It may come back at bedtime.",
       "next": "Tell Mom or Dad about it tonight.",
       "close": "Telling someone helps a lot."
      }
     }
    }
   }
  }
 ]
});
