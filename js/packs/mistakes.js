/* ChoiceLabs — Mistakes and making things right (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js mistakes */
CRData.pack({
 "topic": "mistakes",
 "scenarios": [
  {
   "id": "mistakes-solo",
   "title": "The squeaky solo",
   "place": "Parking lot · after the band concert",
   "text": "Your clarinet squeaked twice in the middle of your solo, in front of the whole gym. Now you’re walking to the car, and Dad says, “You sounded great up there!” Your ears are still burning. All you can hear is that squeak, over and over.",
   "ask": "Dad is waiting for you to answer. What do you say?",
   "alt": "In a parking lot at dusk, Dad smiles and holds out a hand while you hug your own arms.",
   "talk": "Think of a mistake you kept replaying in your head. What would you say to a friend who made the same one?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "dad",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Don’t say that. I was awful, and I’m quitting band”",
     "impact": "Two squeaks in front of a crowd really sting, so wanting out makes sense. But one rough moment is a small slice of the whole concert. Big decisions made while your ears are still burning are often ones you’d take back later.",
     "next": "Give it a day before you decide anything. For tonight, try, “Sorry, Dad. I’m upset about the squeaks, and I’m not ready to talk yet.”",
     "close": "One squeak is a moment. It isn’t the whole story of you."
    },
    {
     "id": "size",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Thanks. I squeaked twice and it’s bugging me. Can I tell you about it?”",
     "impact": "You don’t have to pretend it was perfect, and you don’t have to call it a disaster. Naming its true size, two squeaks in one solo, lets Dad actually help. He can also remind you of the parts that went well, which are hard to hear right now.",
     "next": "Ask what you’d say to a friend who squeaked. Then pick one thing to try at practice, like a slow breath before the high notes.",
     "close": "You can be honest about a mistake and still be on your own side."
    },
    {
     "id": "window",
     "kind": "mixed",
     "act": "silent",
     "label": "Mumble, “Thanks,” and stare out the window the whole ride home",
     "impact": "Going quiet keeps you from snapping at Dad, and sometimes you do need a minute. But the squeak keeps replaying with nobody to help shrink it back to its real size. Dad may also think you’re fine when you aren’t.",
     "next": "When you’re ready, let a little out: “I keep thinking about the part I messed up.” Even one sentence takes some of the weight off.",
     "close": "A mistake gets louder when it only plays in your head."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your clarinet squeaked two times during your solo. The whole gym heard it. Now you are walking to the car, and Dad says, “You sounded great!” Your ears still feel hot. You keep hearing that squeak.",
     "ask": "Dad is waiting for you to answer. What do you say?",
     "talk": "What mistake did you keep thinking about? What would you tell a friend who made it?",
     "choices": {
      "quit": {
       "label": "Say, “No, I was awful. I’m quitting band”",
       "impact": "Two squeaks in front of a crowd really sting. But they were a small part of the whole concert. It’s hard to choose well while you’re this upset.",
       "next": "Wait a day before you decide. Tonight, say, “Sorry, Dad. I’m upset about the squeaks.”",
       "close": "One squeak is not the whole concert."
      },
      "size": {
       "label": "Say, “Thanks. I squeaked twice and it bugs me. Can I tell you?”",
       "impact": "You don’t pretend it was perfect, and you don’t call it a disaster. Now Dad knows how you feel and can help. He can remind you what went well, too.",
       "next": "Think of what you’d say to a friend who squeaked. Then pick one thing to practice this week.",
       "close": "You can admit a mistake and still be kind to yourself."
      },
      "window": {
       "label": "Mumble, “Thanks,” and stare out the window all the way home",
       "impact": "Being quiet keeps you from snapping at Dad. But the squeak keeps playing in your head, and Dad may think you’re fine.",
       "next": "When you’re ready, say one true thing. “I keep thinking about the part I messed up.”",
       "close": "A mistake gets louder when you keep it inside."
      }
     }
    },
    "early": {
     "title": "Oops on stage",
     "place": "Parking lot · after the show",
     "text": "Your class sings on stage. You sing when it is time to be quiet. Everyone hears you. Now Dad says, “Great job!” Your face still feels hot.",
     "ask": "What do you say to Dad?",
     "talk": "What do you do when you make an oops?",
     "choices": {
      "quit": {
       "label": "Say, “No! I messed up. I quit singing!”",
       "impact": "One oops feels very big right now. But it was one small part. You sang the rest well.",
       "next": "Say, “Dad, I feel sad about my oops.”",
       "close": "One oops does not spoil the song."
      },
      "size": {
       "label": "Say, “Thanks. I made an oops. I feel sad.”",
       "impact": "Now Dad knows how you feel. He can give you a hug. The oops starts to feel smaller.",
       "next": "Tell Dad one part you did well, too.",
       "close": "Everybody makes an oops sometimes."
      },
      "window": {
       "label": "Say, “Thanks,” and look out the window",
       "impact": "You are polite to Dad. That is good. But the sad feeling stays stuck inside.",
       "next": "Tell Dad, “I keep thinking about my oops.”",
       "close": "A sad feeling gets smaller when you share it."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-blamed",
   "title": "It was in your bag",
   "place": "Home · after school",
   "text": "Your headphones were missing, so you marched into your little brother Tariq’s room and yelled, “You took them again!” He said he didn’t. You slammed his door. Ten minutes later, you find them at the bottom of your own backpack. Your stomach drops.",
   "ask": "Tariq’s door is still shut. What do you do?",
   "alt": "In a home, your little brother stands with his arms crossed, looking hurt, while you rub the back of your neck.",
   "talk": "When has someone blamed you for something you didn’t do? What did you want to hear from them afterward?",
   "scene": {
    "bg": "home",
    "me": [
     "regret",
     "neck"
    ],
    "them": [
     [
      "k2",
      "hurt",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "label": "Knock and say, “They were in my bag. I blamed you and I was wrong. I’m sorry I yelled”",
     "impact": "A good apology names exactly what you did, and this one does. You blamed him, and you yelled. Tariq hears that you believe him now, which matters a lot to a little brother. He might stay hurt for a while, and that’s fair.",
     "next": "Then ask, “Is there anything I can do to make it better?” Next time something goes missing, check your own bag before you ask anyone.",
     "close": "“I was wrong” is a short sentence that fixes a lot."
    },
    {
     "id": "but",
     "kind": "risky",
     "act": "calm",
     "label": "Say, “Fine, I found them. But you take my stuff all the time, so what was I supposed to think?”",
     "impact": "Past mix-ups made your guess feel reasonable, and admitting a mistake to a younger brother is uncomfortable. But a “sorry, but” hands the blame right back to him. Tariq could end up feeling accused twice for something he didn’t do.",
     "next": "Try it again without the “but”: “I was wrong today, and I’m sorry.” If his borrowing really bothers you, bring that up another day.",
     "close": "An apology with a “but” in it isn’t finished yet."
    },
    {
     "id": "nice",
     "kind": "mixed",
     "act": "share",
     "label": "Say nothing about it, but let him pick the show tonight to make up for it",
     "impact": "Being extra nice shows you feel bad, and that’s a real start. But Tariq can’t tell what the kindness is for. He still doesn’t know that you found them, or that you believe him now.",
     "next": "Put words with the kindness: “I found my headphones in my bag. You didn’t take them. I’m sorry I yelled at you.”",
     "close": "Kind actions land better when the words come with them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your headphones were missing. You marched into your little brother Tariq’s room and yelled, “You took them again!” He said he didn’t, but you slammed his door. Now you find them in your own backpack. Your stomach drops.",
     "ask": "Tariq’s door is still shut. What do you do?",
     "talk": "Has someone blamed you for something you didn’t do? What did you want them to say?",
     "choices": {
      "own": {
       "label": "Knock and say, “They were in my bag. I was wrong. I’m sorry I yelled”",
       "impact": "You say exactly what you did wrong. Tariq hears that you believe him now. He might still feel hurt for a while, and that’s okay.",
       "next": "Then ask, “What can I do to make it better?” Next time, check your own bag first.",
       "close": "“I was wrong” is short, and it fixes a lot."
      },
      "but": {
       "label": "Say, “Fine, I found them. But you take my stuff all the time”",
       "impact": "It’s hard to admit a mistake to a little brother. But “sorry, but” puts the blame back on him. Tariq may feel blamed twice for something he didn’t do.",
       "next": "Try again with no “but.” Say, “I was wrong today, and I’m sorry.”",
       "close": "A sorry with a “but” isn’t done yet."
      },
      "nice": {
       "label": "Say nothing, but let him pick the show tonight",
       "impact": "Being extra nice shows you feel bad. But Tariq doesn’t know why you’re being nice. He still doesn’t know you believe him.",
       "next": "Add the words. “I found them in my bag. You didn’t take them. I’m sorry I yelled.”",
       "close": "Kind actions work better with words."
      }
     }
    },
    "early": {
     "text": "You can’t find your toy car. You yell at your little brother Tariq, “You took it!” He says, “I did not!” Then you find it in your own backpack.",
     "ask": "Tariq looks sad. What do you do?",
     "talk": "Has someone said you did something you didn’t?",
     "choices": {
      "own": {
       "label": "Say, “It was in my bag. I’m sorry I yelled.”",
       "impact": "Tariq knows you believe him now. He starts to feel better. Saying what you did wrong helps.",
       "next": "Ask Tariq, “Do you want to play cars with me?”",
       "close": "It is brave to say, “I was wrong.”"
      },
      "but": {
       "label": "Say, “I found it. But you always take stuff!”",
       "impact": "You don’t like being wrong. No one does. But now Tariq gets blamed again.",
       "next": "Try again. Say, “I was wrong. I’m sorry.”",
       "close": "A real sorry has no “but.”"
      },
      "nice": {
       "label": "Say nothing, but let him pick the show",
       "impact": "That is a kind thing to do. But Tariq does not know why. He still feels blamed.",
       "next": "Tell him, “You did not take it. I’m sorry.”",
       "close": "Say the sorry out loud, too."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-rug",
   "title": "Grape juice, white rug",
   "place": "Annika’s house · Saturday afternoon",
   "text": "You’re at Annika’s house, laughing so hard that your elbow knocks your grape juice onto the white rug. A purple puddle spreads. Annika whispers, “Quick, pull the beanbag over it. My mom won’t notice.” Her mom is humming in the kitchen. Your heart pounds.",
   "ask": "The purple spot is getting bigger. What do you do?",
   "alt": "In a living room, a friend points nervously toward the floor while you cover your mouth.",
   "talk": "Have you ever spilled or broken something at someone else’s house? What made it hard or easy to tell them?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "alarmed",
     "mouthCover"
    ],
    "them": [
     [
      "k8",
      "nervous",
      "point"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "cover",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Go along with Annika and slide the beanbag over the stain",
     "impact": "Annika is trying to rescue you, and going along is the easy thing to do. But grape juice sets as it dries, so a stain that could come out now may stay for good. When her mom moves the beanbag, it could look like hiding on top of spilling.",
     "next": "It’s not too late. Move the beanbag back and tell her mom, “I spilled juice here earlier. I should have told you right away. I’m sorry.”",
     "close": "The spill was an accident. Covering it would be a choice."
    },
    {
     "id": "scrub",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Skip telling her mom and scrub the spot hard with paper towels",
     "impact": "Trying to clean it shows you care about the rug, and that’s a good instinct. But hard scrubbing can push juice deeper in, and you don’t know what is safe to use. Her mom knows her own rug, and fresh stains are much easier to treat.",
     "next": "Blot gently, then go get help: “I spilled juice on the rug. I tried to clean it, but I think it needs something better.”",
     "close": "Cleaning up is good. Cleaning up with help works better."
    },
    {
     "id": "tellmom",
     "kind": "strong",
     "act": "tell",
     "label": "Go to the kitchen and say, “I’m so sorry, I spilled juice on your rug. How can I help clean it?”",
     "impact": "Telling her right away gives the rug its best chance, because fresh spills come out more easily. Most adults care more about how you handle an accident than the accident itself. Offering to help turns “I’m sorry” into something she can see.",
     "next": "Do whatever part she gives you, even if it’s only carrying towels. Later, tell Annika, “Thanks for trying to cover for me. Telling felt better.”",
     "close": "An apology means more with a towel in your hand."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are at Annika’s house. You laugh so hard that your elbow knocks your grape juice onto the white rug. Annika whispers, “Quick, put the beanbag over it. My mom won’t notice.” Her mom is in the kitchen. Your heart pounds.",
     "ask": "The purple spot is getting bigger. What do you do?",
     "talk": "Have you ever spilled or broken something at a friend’s house? Was it hard to tell?",
     "choices": {
      "cover": {
       "label": "Go along with Annika and slide the beanbag over the spot",
       "impact": "Annika is trying to help you. But grape juice is harder to clean once it dries. When her mom finds it later, it could look like you hid it.",
       "next": "It’s not too late. Tell her mom, “I spilled juice here. I should have told you right away. I’m sorry.”",
       "close": "The spill was an accident. Hiding it is a choice."
      },
      "scrub": {
       "label": "Don’t tell her mom, and scrub the spot with paper towels",
       "impact": "Trying to clean it shows you care. But scrubbing can push the juice in deeper. Her mom knows the best way to clean her rug.",
       "next": "Go get help. “I spilled juice on the rug. I tried to clean it, but it needs more.”",
       "close": "Cleaning up works better with help."
      },
      "tellmom": {
       "label": "Tell her mom, “I’m sorry, I spilled juice on your rug. Can I help clean it?”",
       "impact": "A fresh spill is easier to clean, so telling now helps the rug. Most grown-ups care more about how you handle an accident. Helping shows you mean your sorry.",
       "next": "Do the job she gives you, even if it’s only carrying towels.",
       "close": "Sorry means more when you help clean up."
      }
     }
    },
    "early": {
     "text": "You are at Annika’s house. Oops! Your grape juice spills on the white rug. Annika says, “Hide it! Put the pillow on it.” Her mom is in the kitchen.",
     "ask": "The rug is purple. What do you do?",
     "talk": "What can you do when you spill something?",
     "choices": {
      "cover": {
       "label": "Put the pillow on the spill",
       "impact": "Annika wants to help you. But the juice dries and sticks. Then it is hard to clean.",
       "next": "Tell her mom, “I spilled juice. I’m sorry.”",
       "close": "Spills happen. Hiding makes them worse."
      },
      "scrub": {
       "label": "Rub the spot and don’t tell her mom",
       "impact": "You want to clean it. That is good. But rubbing can make the spot bigger.",
       "next": "Get her mom. Say, “I spilled. Can you help?”",
       "close": "Grown-ups know how to clean rugs."
      },
      "tellmom": {
       "label": "Tell her mom, “I spilled juice. I’m sorry.”",
       "impact": "Her mom can clean it fast. A new spill is easy to clean. She can show you how to help.",
       "next": "Ask, “Can I help?” Carry the towels.",
       "close": "Telling fast helps fix it fast."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-message",
   "title": "The message you forgot",
   "place": "Soccer field · Thursday practice",
   "text": "On Tuesday, Coach Tanaka asked you to tell Imani that Thursday’s practice was moving to four o’clock. You forgot. Now Imani jogs up half an hour late, and Coach says, “Imani, you’ll sit out the first scrimmage.” She looks confused. Your face goes hot.",
   "ask": "Imani is heading for the bench. What do you do?",
   "alt": "On a sports field, your coach stands with hands on hips and a teammate shrugs in confusion while you rub the back of your neck.",
   "talk": "Has someone else ever been in trouble for something that was partly your mistake? What did you do, or what would you do now?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "coach",
      "firm",
      "hip"
     ],
     [
      "k1",
      "confused",
      "shrug"
     ]
    ]
   },
   "choices": [
    {
     "id": "later",
     "kind": "mixed",
     "act": "kind",
     "to": 1,
     "label": "Wait for the water break, then whisper to Imani, “That was my fault. Sorry”",
     "impact": "Imani deserves to know, and telling her takes some nerve. But Coach still thinks she was careless, and she still missed a scrimmage she didn’t deserve to miss. Your apology reaches her, but it doesn’t undo what your slip cost her.",
     "next": "Finish the job with Coach: “Imani was late because I forgot to pass on your message. That one’s on me.”",
     "close": "A private sorry is a start. Clearing her name finishes it."
    },
    {
     "id": "speak",
     "kind": "strong",
     "act": "honest",
     "to": "adult",
     "label": "Speak up: “Coach, that’s on me. You asked me to tell her the new time, and I forgot”",
     "impact": "It’s uncomfortable to say in front of the team, and it puts the mistake where it belongs. Imani doesn’t take the blame for something she never knew. Coach may be annoyed for a moment, but coaches usually trust players who own their slips.",
     "next": "Tell Imani you’re sorry, too. Next time you’re given a message, pass it on right away or write yourself a note.",
     "close": "Owning it out loud keeps the blame off the wrong person."
    },
    {
     "id": "quiet",
     "kind": "risky",
     "act": "ignore",
     "to": 1,
     "label": "Keep stretching and say nothing. It’s only one scrimmage",
     "impact": "Nobody wants Coach’s frown pointed at them, and one scrimmage does seem small. But Imani is paying for your mistake, and she may soon work out why she never got the message. Staying quiet now could cost you more than speaking up would.",
     "next": "You can still fix it today. Catch Coach after practice: “I should have said this earlier. Imani was late because I forgot to tell her.”",
     "close": "A small mistake grows when someone else has to carry it."
    }
   ],
   "levels": {
    "upper": {
     "text": "On Tuesday, Coach Tanaka asked you to tell Imani that practice was moving to four o’clock. You forgot. Now Imani runs up late, and Coach says, “Imani, you’ll sit out the first game.” She looks confused. Your face gets hot.",
     "ask": "Imani is heading for the bench. What do you do?",
     "talk": "Has someone else been in trouble for a mistake that was partly yours? What did you do?",
     "choices": {
      "later": {
       "label": "Wait for the water break, then tell Imani, “That was my fault. Sorry”",
       "impact": "Imani should know, and telling her is brave. But Coach still thinks she was careless. She still missed a game because of your mistake.",
       "next": "Tell Coach, too. “Imani was late because I forgot to give her your message.”",
       "close": "A quiet sorry is a start, but Coach needs to know."
      },
      "speak": {
       "label": "Say, “Coach, that’s my fault. I forgot to tell her the new time”",
       "impact": "It’s hard to say in front of the team. But now Imani isn’t blamed for something she never knew. Coaches usually trust players who own their mistakes.",
       "next": "Tell Imani you’re sorry, too. Next time, pass on a message right away.",
       "close": "Owning it keeps the blame off the wrong person."
      },
      "quiet": {
       "label": "Keep stretching and say nothing. It’s only one game",
       "impact": "Nobody wants Coach to be upset with them. But Imani is paying for your mistake. She may figure out why she never got the message.",
       "next": "You can still fix it. After practice, tell Coach, “Imani was late because I forgot to tell her.”",
       "close": "A mistake grows when someone else carries it."
      }
     }
    },
    "early": {
     "text": "Coach Tanaka told you, “Tell Imani we start early.” You forgot. Now Imani is late. Coach says, “Imani, sit out the first game.” Imani looks sad.",
     "ask": "Imani walks to the bench. What do you do?",
     "talk": "Did someone ever get in trouble for your mistake?",
     "choices": {
      "later": {
       "label": "Tell Imani later, “It was my fault. Sorry.”",
       "impact": "Imani knows now. That is good. But Coach still thinks she was late on her own.",
       "next": "Tell Coach, too. Say, “I forgot to tell her.”",
       "close": "Coach needs to know, too."
      },
      "speak": {
       "label": "Say, “Coach, I forgot to tell her.”",
       "impact": "Now Coach knows what happened. Imani is not blamed. That is fair to her.",
       "next": "Tell Imani, “I’m sorry I forgot.”",
       "close": "It is fair to say, “That was me.”"
      },
      "quiet": {
       "label": "Say nothing and keep stretching",
       "impact": "You don’t want Coach to be mad. But Imani has to sit out. It was not her fault.",
       "next": "Go tell Coach, “I forgot to tell Imani.”",
       "close": "Don’t let a friend take your blame."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-robot",
   "title": "Off the table",
   "place": "Robotics club · demo day",
   "text": "It’s demo day at robotics club, with families watching. Your team’s robot turns the wrong way and drives right off the table. A wheel pops off. You wrote the turning code. Yusuf groans, and your face burns. “One more run in ten minutes,” says Mr. Dubois.",
   "ask": "Ten minutes until the next run. What do you do?",
   "alt": "In a science room, a teammate grabs his hair in shock and the club leader speaks kindly while you hold your head.",
   "talk": "Tell about something you built, cooked or tried that flopped. What did the flop teach you?",
   "adult": "leader",
   "scene": {
    "bg": "lab",
    "me": [
     "embarrassed",
     "headHold"
    ],
    "them": [
     [
      "k5",
      "shock",
      "hairGrab"
     ],
     [
      "leader",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "debug",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Say, “That was my turning code. Yusuf, help me test just the turn so I can find the bug”",
     "impact": "Saying which part was yours saves the team from guessing and points to the real problem. Testing one small piece is how engineers track down a bug. The second run may still wobble, but you’ll know something the first run couldn’t teach you.",
     "next": "After the demo, write down what went wrong and what fixed it. A short “what I learned” note makes the next build easier.",
     "close": "A failed run is information, not a final score."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "walk",
     "to": 0,
     "label": "Say, “I’m just bad at coding. Someone else should fix it,” and step away from the table",
     "impact": "After a mistake in front of a crowd, wanting to disappear is natural. But one wrong turn doesn’t measure your coding, and you know that code better than anyone. Stepping away leaves Yusuf to fix code he didn’t write, with the clock running.",
     "next": "Come back with a smaller, truer sentence: “I’m embarrassed, but I know that code best. Let me look at the turn.”",
     "close": "“I made a mistake” is true. “I’m bad at this” is not."
    },
    {
     "id": "rerun",
     "kind": "mixed",
     "act": "ignore",
     "to": "solo",
     "label": "Snap the wheel back on and plan to run it again exactly the same, hoping it was a fluke",
     "impact": "Fixing the wheel fast and not giving up are both good moves. But the robot did what the code told it to do. If the ten minutes pass without a look at the turn, it will most likely head off the same edge again.",
     "next": "Use the time you have. Say, “Before we rerun it, let’s test only the turn and see which way it goes.”",
     "close": "Trying again helps most when you change something."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s demo day at robotics club, and families are watching. Your team’s robot turns the wrong way and drives off the table. A wheel pops off. You wrote the turning code. Yusuf groans. Mr. Dubois says, “You get one more run in ten minutes.”",
     "ask": "Ten minutes until the next run. What do you do?",
     "talk": "What is something you built or tried that flopped? What did you learn from it?",
     "choices": {
      "debug": {
       "label": "Say, “That was my code. Yusuf, help me test the turn and find the bug”",
       "impact": "You say which part was yours, so the team knows where to look. Testing one small part is how builders find a bug. The next run may go better.",
       "next": "After the demo, write down what went wrong and what fixed it.",
       "close": "A failed run teaches you something."
      },
      "quit": {
       "label": "Say, “I’m bad at coding. Someone else fix it,” and step away",
       "impact": "It’s normal to want to hide after a mistake in front of people. But one wrong turn doesn’t mean you’re bad at coding. You know that code best.",
       "next": "Come back and say, “I’m embarrassed, but I know that code. Let me look at the turn.”",
       "close": "One mistake doesn’t mean you’re bad at it."
      },
      "rerun": {
       "label": "Snap the wheel on and run it the same way again, hoping for luck",
       "impact": "Fixing the wheel and not giving up are good. But the robot did what the code said. With no change, it will likely drive off again.",
       "next": "Use your ten minutes. Say, “Let’s test only the turn before we run it again.”",
       "close": "Trying again works best when you change something."
      }
     }
    },
    "early": {
     "place": "Building club · show day",
     "text": "It is show day at building club. You and Yusuf made a marble run. You put one piece on backward. The marble flies off the table! Mr. Dubois says, “Try one more time.”",
     "ask": "You get one more try. What do you do?",
     "talk": "What did you build that fell or broke? What then?",
     "choices": {
      "debug": {
       "label": "Say, “That was my piece. Let’s fix it.”",
       "impact": "Now Yusuf knows what went wrong. You can turn the piece around. The marble can stay on.",
       "next": "Roll one marble to test it first.",
       "close": "A flop shows you what to fix."
      },
      "quit": {
       "label": "Say, “I’m bad at this,” and walk away",
       "impact": "You feel bad. That is okay. But one mistake does not make you bad at building.",
       "next": "Come back. Say, “I can fix my piece.”",
       "close": "You made one mistake. You can fix it."
      },
      "rerun": {
       "label": "Roll the marble again the same way",
       "impact": "You do not give up. That is good. But the piece is still backward. The marble will fly off again.",
       "next": "Look first. Find the piece that is backward.",
       "close": "Fix it first. Then try again."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-dayafter",
   "title": "The day after sorry",
   "place": "Classroom · the next morning",
   "text": "Yesterday you tripped and knocked Leilani’s craft-stick bridge off the counter. Two weeks of her work cracked in half. You said sorry right away, and you meant it. Today you say “Hi,” and she says “Hey” without looking up. Your chest sinks.",
   "ask": "She keeps gluing and doesn’t look at you. What do you do?",
   "alt": "In a classroom, a classmate stands with her arms crossed, looking hurt, in an awkward silence while you hold your hands together.",
   "talk": "Have you ever said sorry and the other person was still upset? What helped you through the waiting?",
   "scene": {
    "bg": "classroom",
    "me": [
     "worried",
     "together"
    ],
    "them": [
     [
      "k10",
      "hurt",
      "crossed"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "again",
     "kind": "mixed",
     "act": "ask",
     "label": "Say sorry again now, and again at lunch, asking, “Are we okay yet?” each time",
     "impact": "You keep apologizing because you truly feel bad, and that says something good about you. But each new “sorry” asks Leilani to stop and make you feel better. Right now she may need her energy for the bridge and for her own feelings.",
     "next": "Trade the repeats for one offer: “I won’t keep asking. If you want help gluing, I’m here.” Then let her decide.",
     "close": "One real sorry is enough. The rest is patience."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “I already said sorry, and it was an accident. What else do you want?”",
     "impact": "It hurts when a real apology doesn’t seem to work, and it truly was an accident. But an apology isn’t a ticket that buys instant forgiveness. Leilani lost two weeks of work, and being pushed to get over it could make her feel worse.",
     "next": "Walk it back: “That came out wrong. You’re allowed to still be upset. I’m sorry about the bridge, and I’ll give you space.”",
     "close": "You owe the apology. She gets to choose the timing."
    },
    {
     "id": "room",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “You don’t have to be okay yet. If you want help rebuilding, I’m in,” then give her room",
     "impact": "This lets Leilani keep her feelings without having to look after yours. Offering to rebuild shows that your sorry comes with action, and leaving it up to her keeps it from feeling like pressure. Hurt often eases once a person has had some time.",
     "next": "Be friendly and normal for the next few days, with no extra apologies. If she says yes to help, show up and follow her lead.",
     "close": "Forgiveness can take longer than the apology did."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday you tripped and knocked Leilani’s craft-stick bridge off the counter. It cracked in half. She had worked on it for two weeks. You said sorry, and you meant it. Today she says “Hey” without looking up. Your chest sinks.",
     "ask": "She keeps gluing and won’t look at you. What do you do?",
     "talk": "Have you said sorry when the other person stayed upset? What was waiting like?",
     "choices": {
      "again": {
       "label": "Say sorry again and again, and keep asking, “Are we okay yet?”",
       "impact": "You keep saying sorry because you feel bad. But each sorry asks Leilani to make you feel better. She may need time for her own feelings.",
       "next": "Make one offer instead. “I won’t keep asking. If you want help gluing, I’m here.”",
       "close": "One real sorry is enough. Then be patient."
      },
      "snap": {
       "label": "Say, “I already said sorry! It was an accident. What do you want?”",
       "impact": "It hurts when your sorry doesn’t seem to work. But saying sorry doesn’t make her feelings go away fast. Pushing her could make her feel worse.",
       "next": "Take it back. “That came out wrong. You can still be upset. I’ll give you space.”",
       "close": "You say sorry. She decides when she’s ready."
      },
      "room": {
       "label": "Say, “You don’t have to be okay yet. I’ll help rebuild if you want”",
       "impact": "Leilani gets to keep her feelings without taking care of yours. Your offer shows you mean your sorry. Hurt often gets smaller with time.",
       "next": "Be friendly for the next few days, with no extra sorries. If she wants help, show up.",
       "close": "Forgiving can take longer than saying sorry."
      }
     }
    },
    "early": {
     "text": "Yesterday you bumped Leilani’s block castle. It fell down. You said, “Sorry.” Today Leilani will not play with you. She is still sad.",
     "ask": "Leilani looks away. What do you do?",
     "talk": "What can you do when a friend is still sad?",
     "choices": {
      "again": {
       "label": "Say sorry over and over all day",
       "impact": "You feel bad. That shows you care. But too many sorries can bother Leilani.",
       "next": "Say it one time. Then say, “I can help build.”",
       "close": "One real sorry is enough."
      },
      "snap": {
       "label": "Say, “I said sorry! Stop being mad!”",
       "impact": "You want her to be happy again. But she needs more time. Yelling can make her more sad.",
       "next": "Say, “It’s okay to be sad. I can wait.”",
       "close": "A friend can need time."
      },
      "room": {
       "label": "Say, “I can help you build it again.”",
       "impact": "Leilani knows you care. She can say yes or no. She may feel better soon.",
       "next": "Be kind today. Wait for her to be ready.",
       "close": "Sorry is fast. Feeling better can be slow."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-flyer",
   "title": "Forty flyers, wrong day",
   "place": "Public library · Wednesday afternoon",
   "text": "You designed the flyer for the library club’s book sale, and forty copies are up around town. Taping the last one to the door, you see it. You typed Saturday the 14th, but the sale is Sunday the 15th. Nobody else has noticed. Your stomach flips.",
   "ask": "Ms. Petrova, the club leader, is at the front desk. What now?",
   "alt": "In a library, you stand alone holding a paper, with a big exclamation mark beside you.",
   "talk": "When have you noticed your own mistake before anyone else did? What made it easier or harder to speak up?",
   "adult": "leader",
   "scene": {
    "bg": "library",
    "me": [
     "alarmed",
     "hold",
     "paper"
    ],
    "them": [],
    "extra": "!"
   },
   "choices": [
    {
     "id": "alone",
     "kind": "mixed",
     "act": "write",
     "label": "Tell no one, and spend the evening fixing every flyer you can find with a marker",
     "impact": "You’re taking the fix seriously, and that matters. But you can’t be sure you’ll find all forty, and the club can’t help with a problem it doesn’t know about. Carrying it alone can also turn a small typo into a heavy secret.",
     "next": "Bring the club in on your plan: “I got the date wrong on the flyers. I’ve started fixing them. Can a few people help me finish?”",
     "close": "A mistake still counts as fixed when you let people help."
    },
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Go to the desk and say, “Ms. Petrova, I put the wrong date on the flyers. I have an idea to fix them”",
     "impact": "Catching your own mistake is a skill, and so is saying it before anyone asks. Because you spoke up early, there’s still time for stickers or a reprint. Ms. Petrova might sigh, but she’ll also see someone who is straight with her.",
     "next": "Offer a plan along with the problem. “I can print date stickers tonight and put them up tomorrow” shows you’re already on it.",
     "close": "The sooner a mistake is said out loud, the smaller it stays."
    },
    {
     "id": "hope",
     "kind": "risky",
     "act": "walk",
     "to": "solo",
     "label": "Leave the flyers up and hope people figure it out. It’s only one day off",
     "impact": "Hoping it sorts itself out is tempting, because telling means admitting the slip. But a flyer’s main job is the date, and people could show up on Saturday to a locked door. By then there’s no time to fix it, and the club gets caught by surprise.",
     "next": "There’s still time. Tell Ms. Petrova tomorrow: “The date is wrong on the flyers. I’m sorry I didn’t say so sooner. Can I fix them?”",
     "close": "Mistakes rarely shrink while you wait."
    }
   ],
   "levels": {
    "upper": {
     "text": "You made the flyer for the library club’s book sale. Forty copies are up around town. As you tape up the last one, you see it. You typed Saturday, but the sale is on Sunday. Nobody else has noticed. Your stomach flips.",
     "ask": "Ms. Petrova, the club leader, is at the desk. What now?",
     "talk": "Have you ever noticed your own mistake before anyone else? Was it hard to speak up?",
     "choices": {
      "alone": {
       "label": "Tell no one, and fix every flyer you can find with a marker",
       "impact": "You want to fix it, and that matters. But you might not find all forty. The club can’t help with a problem it doesn’t know about.",
       "next": "Ask for help. “I got the day wrong on the flyers. Can some people help me fix them?”",
       "close": "You don’t have to fix a mistake all alone."
      },
      "tell": {
       "label": "Say, “Ms. Petrova, I put the wrong day on the flyers. I can fix them”",
       "impact": "You caught your own mistake and said so before anyone asked. Because you told her early, there is still time to fix every flyer.",
       "next": "Bring a plan. “I can make stickers with the right day and put them up tomorrow.”",
       "close": "A mistake stays small when you tell it early."
      },
      "hope": {
       "label": "Leave the flyers up and hope people figure it out",
       "impact": "It’s tempting to hope the problem goes away. But people could come on Saturday and find a locked door. Then it’s too late to fix.",
       "next": "There’s still time. Tell Ms. Petrova, “The day is wrong on the flyers. Can I fix them?”",
       "close": "Mistakes don’t get smaller while you wait."
      }
     }
    },
    "early": {
     "title": "Signs with the wrong day",
     "place": "Library · after school",
     "text": "You made signs for the book sale. They are up on the walls. Then you see it. You wrote Saturday. The sale is on Sunday! Ms. Petrova is at her desk.",
     "ask": "No one else has seen it. What do you do?",
     "talk": "What do you do when you find your own mistake?",
     "choices": {
      "alone": {
       "label": "Tell no one and fix the signs alone",
       "impact": "You want to fix it. That is good. But you may miss a sign. Help makes it faster.",
       "next": "Ask a helper, “Can you help me fix my signs?”",
       "close": "It is okay to ask for help."
      },
      "tell": {
       "label": "Tell Ms. Petrova, “I wrote the wrong day.”",
       "impact": "Now Ms. Petrova knows. She can help you fix the signs. There is still time.",
       "next": "Say, “Can I write the right day on them?”",
       "close": "Tell early. Then it is easy to fix."
      },
      "hope": {
       "label": "Leave the signs up and say nothing",
       "impact": "Telling feels scary. But people will come on the wrong day. No one will be there.",
       "next": "Go tell Ms. Petrova, “My signs are wrong.”",
       "close": "A mistake does not fix itself."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-laundry",
   "title": "Pink shirts",
   "place": "Laundry room · Sunday afternoon",
   "text": "To surprise Mom, you ran a load of laundry all by yourself. Now she’s holding up her white work shirts, and every one is pink. Your new red hoodie sits in the pile. “Oh no,” Mom says softly. Your throat gets tight. You were only trying to help.",
   "ask": "Mom looks from the shirts to you. What do you say?",
   "alt": "In a home, Mom looks uneasy with one hand out while you stand frozen in place.",
   "talk": "Have you ever tried to help and made things worse by accident? What did you need from the people around you?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "shock",
     "tense"
    ],
    "them": [
     [
      "mom",
      "uneasy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "learn",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “I’m sorry about your shirts. I wanted to surprise you. Can you show me how to sort a load?”",
     "impact": "You own the result without throwing away the good reason behind it. Mom gets to hear both things, that you’re sorry and that you meant well. Asking to learn makes it much less likely to happen twice, and she may know a trick to save the shirts.",
     "next": "Ask if the shirts can be rewashed, and offer to help. Then do the next load together so the steps stick.",
     "close": "A mistake made while helping is still worth learning from."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “I was just trying to help! Fine, I’ll never do the laundry again”",
     "impact": "It stings when a kind surprise goes wrong, and you really were trying to help. But snapping means Mom has to handle your hurt before her shirts. Swearing off laundry also throws away a skill you were one tip away from learning.",
     "next": "Take a breath and come back: “Sorry I snapped. I feel bad about the shirts. Can you show me what I missed?”",
     "close": "Meaning well and messing up can both be true at once."
    },
    {
     "id": "avoid",
     "kind": "mixed",
     "act": "walk",
     "label": "Whisper, “Sorry,” and stay out of Mom’s way for the rest of the day",
     "impact": "You said sorry, and giving Mom some room is thoughtful. But hiding all day is a punishment nobody asked for. Mom is probably more worried about how you feel than about the shirts, and you miss the chance to learn what went wrong.",
     "next": "Go find her: “I still feel bad about the shirts. Can I help fix them, and can you teach me how to sort?”",
     "close": "Feeling bad is a nudge to repair, not a place to stay."
    }
   ],
   "levels": {
    "upper": {
     "text": "You wanted to surprise Mom, so you washed a load of laundry all by yourself. Now she is holding up her white work shirts, and they are all pink. Your red hoodie is in the pile. “Oh no,” Mom says softly. Your throat gets tight.",
     "ask": "Mom looks from the shirts to you. What do you say?",
     "talk": "Have you ever tried to help and made things worse by accident? What happened next?",
     "choices": {
      "learn": {
       "label": "Say, “I’m sorry about your shirts. Can you show me how to sort laundry?”",
       "impact": "You say sorry, and Mom knows you were trying to help. Asking to learn means it likely won’t happen again. Mom may know a way to save the shirts.",
       "next": "Ask if the shirts can be washed again, and offer to help. Then do the next load together.",
       "close": "You can learn from a mistake you made while helping."
      },
      "snap": {
       "label": "Say, “I was just trying to help! I’ll never do laundry again”",
       "impact": "It stings when a nice surprise goes wrong. But snapping makes Mom deal with your hurt and her shirts. You also miss learning how to sort.",
       "next": "Take a breath. “Sorry I snapped. I feel bad about the shirts. What did I miss?”",
       "close": "You meant well, and you made a mistake. Both are true."
      },
      "avoid": {
       "label": "Whisper, “Sorry,” and stay away from Mom for the rest of the day",
       "impact": "You said sorry, and that is good. But hiding all day is a punishment nobody asked for. Mom likely cares more about you than the shirts.",
       "next": "Go find her. “I still feel bad. Can I help fix the shirts? Can you teach me to sort?”",
       "close": "Feeling bad means it’s time to fix it, not to hide."
      }
     }
    },
    "early": {
     "text": "You put the clothes in the wash to help Mom. Your red sock goes in, too. Uh-oh. Now Mom’s white shirts are pink. “Oh no,” says Mom.",
     "ask": "Mom holds up a pink shirt. What do you say?",
     "talk": "Did you ever try to help and make a mess?",
     "choices": {
      "learn": {
       "label": "Say, “I’m sorry. Can you show me how?”",
       "impact": "Mom knows you wanted to help. She can show you how to sort. Next time you will know.",
       "next": "Help Mom wash the shirts again.",
       "close": "You can learn from an oops."
      },
      "snap": {
       "label": "Yell, “I was helping! I won’t help again!”",
       "impact": "You wanted to help. That was kind. But yelling makes it harder to fix things.",
       "next": "Say, “Sorry I yelled. I feel bad about the shirts.”",
       "close": "Helping is still good. Now you can learn how."
      },
      "avoid": {
       "label": "Say, “Sorry,” and hide in your room",
       "impact": "You said sorry. That is good. But hiding all day is lonely. Mom wants to see you.",
       "next": "Go back. Ask Mom, “Can I help fix them?”",
       "close": "You don’t have to hide after an oops."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-card",
   "title": "Happy Birtday",
   "place": "Kitchen table · Saturday morning",
   "text": "Grandma’s party starts in one hour, and you’ve spent all morning on her card. You outline the last letter in gold marker, lean back, and read it. HAPPY BIRTDAY. No H. The marker is permanent, and that was your only sheet of good paper. Your eyes sting.",
   "ask": "The party is in one hour. What do you do?",
   "alt": "In a kitchen, you stand alone behind a table, holding up a paper.",
   "talk": "What do you say to yourself when you mess up something you worked hard on? What would a good friend say instead?",
   "scene": {
    "bg": "home",
    "me": [
     "overwhelmed",
     "hold",
     "paper"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "crumple",
     "kind": "risky",
     "act": "worry",
     "label": "Crumple the card, mutter, “I ruin everything,” and decide to go without one",
     "impact": "After a whole morning of work, one missing letter can feel huge, and being upset makes sense. But the card was almost all right, and “everything” isn’t true. Grandma would miss out on something you made with care, all because of one H.",
     "next": "Smooth the card back out. Then tell yourself what you’d tell a friend: “It’s one letter. The rest is really good.”",
     "close": "One missing letter doesn’t cancel a morning of care."
    },
    {
     "id": "redo",
     "kind": "mixed",
     "act": "write",
     "label": "Start over on plain paper and race to copy the whole card before the party",
     "impact": "Starting again shows you want Grandma to have your best, and you aren’t giving up. But an hour is short for a morning’s work, and rushing is when new slips happen. You could end up with a card you like less than the first one.",
     "next": "Before you redo it all, look for a small fix. Could a tiny H squeeze in, or could a little drawing fill the gap?",
     "close": "Not every mistake needs a fresh start. Some just need a patch."
    },
    {
     "id": "fix",
     "kind": "strong",
     "act": "breathe",
     "label": "Take a slow breath, then squeeze in a small H with a little arrow and a smiley face",
     "impact": "A breath lets the upset settle, so you can see the real size of the problem, which is one letter. Fixing it in plain sight, with a bit of humor, keeps everything else you made. Grandma will probably enjoy the arrow as much as the gold.",
     "next": "When she opens it, you can point and grin: “I gave you a bonus H.” Next time, sketch the letters in pencil first.",
     "close": "A mistake you fix can become the part people love."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma’s party is in one hour. You worked all morning on her card. You finish the last gold letter and read it. HAPPY BIRTDAY. You left out the H. The marker won’t erase, and you have no more good paper. Your eyes sting.",
     "ask": "The party is in one hour. What do you do?",
     "talk": "What do you say to yourself when you mess up something you worked hard on?",
     "choices": {
      "crumple": {
       "label": "Crumple the card, say, “I ruin everything,” and go without one",
       "impact": "One missing letter can feel huge after a whole morning of work. But the rest of the card was good. “Everything” isn’t true.",
       "next": "Smooth the card out. Tell yourself, “It’s one letter. The rest is really good.”",
       "close": "One missing letter doesn’t undo all your work."
      },
      "redo": {
       "label": "Start over on plain paper and rush to copy the whole card",
       "impact": "Starting again shows you care about Grandma’s card. But an hour is short, and rushing can lead to new mistakes.",
       "next": "Look for a small fix first. Could you squeeze in a tiny H or add a drawing?",
       "close": "Some mistakes need a patch, not a new start."
      },
      "fix": {
       "label": "Take a slow breath, then add a small H with an arrow and a smiley",
       "impact": "A slow breath helps you calm down and see how small the problem is. You keep all the good parts of the card. Grandma will probably love the arrow.",
       "next": "When she opens it, say, “I gave you a bonus H.” Next time, use pencil first.",
       "close": "A mistake you fix can be the best part."
      }
     }
    },
    "early": {
     "text": "You make a card for Grandma. You write HAPPY BIRTDAY. Oh no. You forgot the H! The party is soon. Your eyes feel hot.",
     "ask": "The party is soon. What do you do?",
     "talk": "What do you tell yourself when you make a mistake?",
     "choices": {
      "crumple": {
       "label": "Crumple the card and say, “I can’t do it!”",
       "impact": "You worked hard, so you feel upset. But it is only one letter. The rest looks good.",
       "next": "Flatten the card. Say, “I can fix one letter.”",
       "close": "One mistake does not spoil it all."
      },
      "redo": {
       "label": "Start a whole new card very fast",
       "impact": "You want it to be nice. That is kind. But going fast can make more mistakes.",
       "next": "Look first. Can you add a little H?",
       "close": "A small fix can be enough."
      },
      "fix": {
       "label": "Take a breath and add a little H",
       "impact": "A breath helps you feel calm. Now the word is right. Grandma gets a card made by you.",
       "next": "Draw a smiley face next to the H.",
       "close": "You can fix a mistake."
      }
     }
    }
   }
  },
  {
   "id": "mistakes-tray",
   "title": "The tray crash",
   "place": "Cafeteria · Monday lunch",
   "text": "Your foot catches a chair leg, and your whole lunch tray crashes to the floor. The cafeteria goes quiet, then one table claps and cheers. Spaghetti sauce is splattered across the floor and all over Rahim’s backpack. He’s staring at it. Your face is on fire.",
   "ask": "Everyone is looking at you. What do you do?",
   "alt": "In a cafeteria, one classmate looks shocked and another laughs and points while you hide your face.",
   "talk": "What is an embarrassing accident you remember? Looking back, what mattered more, the accident or what you did next?",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "faceHide"
    ],
    "them": [
     [
      "k9",
      "shock",
      "down"
     ],
     [
      "k3",
      "laugh",
      "point"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "bolt",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Leave the tray where it fell and hurry out to the hallway until lunch is over",
     "impact": "With a whole room staring, most people want to get out. But the spill is still on the floor where someone could slip, and Rahim’s backpack is still covered in sauce. The longer you’re gone, the harder it can feel to walk back in.",
     "next": "Take three slow breaths in the hall, then go back. “Sorry about your bag, Rahim. I’ll get napkins,” is all you need to say.",
     "close": "The embarrassing part is short. Leaving stretches it out."
    },
    {
     "id": "clean",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Take a breath, say, “Sorry about your bag, Rahim,” grab napkins, and tell a lunch helper about the floor",
     "impact": "Tripping is an accident, and everyone in that room has had one. What people remember is what came next. Helping Rahim and getting the floor cleaned shows you can be embarrassed and still handle it, and the clapping usually fades fast.",
     "next": "Ask Rahim if the sauce came off, and offer to wipe the rest. Then go get another lunch. You still need to eat.",
     "close": "You can’t undo the crash, but you can own the cleanup."
    },
    {
     "id": "bow",
     "kind": "mixed",
     "act": "joke",
     "to": "solo",
     "label": "Take a big bow, say, “Thank you, thank you,” and go sit down with your friends",
     "impact": "A bow is a clever way to turn laughing at you into laughing with you, and it takes nerve. But the sauce is still on the floor and on Rahim’s bag. He might feel like his backpack was just part of the show.",
     "next": "Keep the bow and add the cleanup: “Okay, show’s over. Rahim, sorry about your bag. Let me get some napkins.”",
     "close": "Humor handles the embarrassment. It doesn’t handle the mess."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your foot catches a chair, and your lunch tray crashes to the floor. The cafeteria goes quiet. Then one table claps and cheers. Spaghetti sauce is on the floor and all over Rahim’s backpack. Your face feels like it’s on fire.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "What is an embarrassing accident you remember? What did you do right after?",
     "choices": {
      "bolt": {
       "label": "Leave the tray and hurry out to the hallway until lunch is over",
       "impact": "When everyone is staring, you want to get away. But the mess is still on the floor, and someone could slip. Rahim’s backpack is still covered in sauce.",
       "next": "Take three slow breaths, then go back. Say, “Sorry about your bag, Rahim. I’ll get napkins.”",
       "close": "Leaving makes the embarrassed feeling last longer."
      },
      "clean": {
       "label": "Say, “Sorry about your bag, Rahim,” get napkins, and tell a lunch helper",
       "impact": "Everyone trips sometimes. People remember what you do next. Helping Rahim and getting the floor cleaned shows you can handle it.",
       "next": "Ask Rahim if the sauce came off. Then go get another lunch. You still need to eat.",
       "close": "You can’t undo the crash, but you can help clean up."
      },
      "bow": {
       "label": "Take a big bow, say, “Thank you, thank you,” and go sit down",
       "impact": "A bow is a clever way to laugh along, and it takes nerve. But the sauce is still on the floor and on Rahim’s bag.",
       "next": "Keep the bow, then add, “Rahim, sorry about your bag. Let me get some napkins.”",
       "close": "A joke helps the feeling, but not the mess."
      }
     }
    },
    "early": {
     "text": "You trip in the lunchroom. Your tray crashes down. Some kids clap and laugh. Red sauce is on the floor. It is on Rahim’s backpack, too.",
     "ask": "Everyone looks at you. What do you do?",
     "talk": "What can you do after a big spill at lunch?",
     "choices": {
      "bolt": {
       "label": "Run out and hide in the hall",
       "impact": "Your face feels hot. That is okay. But the mess is still there. Someone could slip.",
       "next": "Take a big breath. Go back and get help.",
       "close": "You can go back. It will be okay."
      },
      "clean": {
       "label": "Say, “Sorry, Rahim,” and get a lunch helper",
       "impact": "Rahim knows it was an accident. The helper can clean the floor. No one will slip.",
       "next": "Help wipe Rahim’s backpack with a napkin.",
       "close": "Everyone spills. Helpers clean up."
      },
      "bow": {
       "label": "Take a bow and go sit down",
       "impact": "A bow makes it feel funny, not scary. But the sauce is still on Rahim’s bag.",
       "next": "Then say, “Sorry, Rahim. I’ll get napkins.”",
       "close": "Laugh first. Then help clean up."
      }
     }
    }
   }
  }
 ]
});
