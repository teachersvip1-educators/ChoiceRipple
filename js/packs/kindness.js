/* ChoiceLabs — Kindness and helping others (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js kindness */
CRData.pack({
 "topic": "kindness",
 "scenarios": [
  {
   "id": "kindness-busseat",
   "title": "Backpack on the seat",
   "place": "School bus · Monday morning",
   "text": "The bus stops at a new corner, and the driver says, “Find a seat, Kofi.” A boy you’ve never seen looks down the rows. The only open spot is beside you, under your backpack. This ride is your quiet time with your music, and your stomach sinks a little.",
   "ask": "Kofi is almost at your row. What do you do?",
   "alt": "On a school bus, a new student holds a book and looks nervous while you rest your chin on your hand, thinking.",
   "talk": "When have you been the new person somewhere? What did someone do, or what do you wish someone had done?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k5",
      "nervous",
      "hold",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "window",
     "kind": "risky",
     "act": "ignore",
     "label": "Look out the window and leave your backpack where it is",
     "impact": "Wanting your quiet ride is fair, and nobody told you to move anything. But Kofi has to stand there with the whole bus watching until the driver steps in. A first morning like that could make a new school feel colder than it is.",
     "next": "It’s not too late. Slide the bag onto your lap and say, “Hey, you can sit here.” Tomorrow, move it before his stop.",
     "close": "A seat is a small thing until you’re the one standing."
    },
    {
     "id": "welcome",
     "kind": "strong",
     "act": "kind",
     "label": "Move your backpack and say, “You can sit here. Is this your first day?”",
     "impact": "You lose a little elbow room, and Kofi gets to stop standing in front of everyone. One friendly question tells him at least one person noticed him. You don’t have to talk the whole ride for that to count.",
     "next": "Ask one easy thing, like which homeroom he has. Then it’s fine to say, “I usually listen to music on the way,” and put one earbud in.",
     "close": "Kindness doesn’t need the whole ride. The first minute matters most."
    },
    {
     "id": "scoot",
     "kind": "mixed",
     "act": "silent",
     "label": "Move the backpack without a word, then turn to the window with your music",
     "impact": "You made room, and that really is the part he needed most. But a seat with no hello can leave a new kid guessing whether he’s bothering you. He may spend the ride feeling like a problem you put up with.",
     "next": "Add five seconds to it. Pull out one earbud, say, “Hey, I’m glad you found a seat,” and tell him your name.",
     "close": "Making room is good. Making someone welcome is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "The bus stops at a new corner. The driver says, “Find a seat, Kofi.” A boy you don’t know looks down the rows. The only open spot is next to you, and your backpack is on it. You like riding alone with your music.",
     "ask": "Kofi is almost at your row. What do you do?",
     "talk": "When have you been the new person somewhere? What helped, or what would have helped?",
     "choices": {
      "window": {
       "label": "Look out the window and leave your backpack there",
       "impact": "Wanting a quiet ride is fair. But Kofi has to stand there while the whole bus watches. That can make a first day feel cold and lonely.",
       "next": "It’s not too late. Move the bag and say, “Hey, you can sit here.” Tomorrow, move it before his stop.",
       "close": "A seat feels small until you are the one standing."
      },
      "welcome": {
       "label": "Move your backpack and say, “You can sit here. Is it your first day?”",
       "impact": "You give up a little space, and Kofi gets to stop standing in front of everyone. One friendly question shows him that somebody noticed.",
       "next": "Ask one easy thing, like who his teacher is. After that, it’s okay to listen to your music.",
       "close": "You don’t have to talk the whole ride to be kind."
      },
      "scoot": {
       "label": "Move the backpack, say nothing, and turn to the window",
       "impact": "You made room, and he needed that most. But with no hello, Kofi may wonder if he is bothering you. He might feel unwanted the whole ride.",
       "next": "Add a few words. Say, “Hi, I’m glad you found a seat,” and tell him your name.",
       "close": "Making room is good. Saying hi makes it better."
      }
     }
    },
    "early": {
     "text": "The bus stops. A new boy named Kofi gets on. He looks for a seat. The only spot is by you. Your backpack is on it. You like to sit alone.",
     "ask": "Kofi is by your seat. What do you do?",
     "talk": "How does it feel to be new? What helps?",
     "choices": {
      "window": {
       "label": "Look out the window and leave your bag",
       "impact": "You like your quiet ride. But Kofi has no place to sit. He feels alone.",
       "next": "Move your bag now. Say, “You can sit here.”",
       "close": "A seat is a big deal when you are new."
      },
      "welcome": {
       "label": "Move your bag and say, “Sit here!”",
       "impact": "Kofi has a seat now. He knows someone saw him. He feels less scared.",
       "next": "Tell him your name. Ask, “Who is your teacher?”",
       "close": "A kind hello helps a new kid."
      },
      "scoot": {
       "label": "Move your bag but do not say hi",
       "impact": "You made room, and that is kind. But Kofi does not know if you are glad. He feels shy.",
       "next": "Smile and say, “Hi! I am glad you are here.”",
       "close": "Make room. Then say hi."
      }
     }
    }
   }
  },
  {
   "id": "kindness-papers",
   "title": "Papers everywhere",
   "place": "Hallway · one minute to the bell",
   "text": "A binder hits the hallway floor and bursts open. Soo-jin from your science class drops to her knees as papers slide under people’s feet. Someone laughs. Your friend Declan tugs your sleeve. “Come on, we’ll be late.” Your feet slow down.",
   "ask": "The bell is about to ring. What do you do?",
   "alt": "In a school hallway, a classmate reaches for scattered papers, looking embarrassed, while your friend points down the hall and you stand there, uneasy.",
   "talk": "Have you ever needed help while people walked past? What makes it hard to stop when everyone else keeps going?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k3",
      "embarrassed",
      "reach",
      "papers"
     ],
     [
      "k2",
      "annoyed",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "onepage",
     "kind": "mixed",
     "act": "share",
     "label": "Grab the two pages by your foot, hand them to her, and keep walking",
     "impact": "You did something when most people did nothing, and Soo-jin will notice that. But she is still on the floor alone with thirty more pages and the bell about to ring. A quick hand-off helps her papers more than it helps her.",
     "next": "Next time, stay for a count of twenty. Two people can clear a floor in the time one person is still chasing the first few pages.",
     "close": "A little help is real help. A little more is often all it takes."
    },
    {
     "id": "keepgoing",
     "kind": "risky",
     "act": "walk",
     "label": "Follow Declan and tell yourself you can’t be late again",
     "impact": "Not wanting to be late is a real reason, and stopping when nobody else does feels awkward. But Soo-jin is left crawling after her pages while people step over them. Being walked past can hurt more than the mess itself.",
     "next": "If you see her later, say, “Sorry I didn’t stop. Did you get everything?” Next time, be the first one down. Others often follow.",
     "close": "Most days, a person matters more than a minute."
    },
    {
     "id": "kneel",
     "kind": "strong",
     "act": "help",
     "label": "Tell Declan, “Go ahead, I’ll catch up,” and help her gather the papers",
     "impact": "With two people it takes about a minute, and Soo-jin isn’t alone on the floor while people stare. You might slide into class a little late. Most teachers understand when the reason is that you stopped to help someone.",
     "next": "Hand her the stack and say, “I think that’s all of them.” If you’re late, tell your teacher plainly what happened.",
     "close": "Sometimes kindness costs a minute. It’s usually worth the minute."
    }
   ],
   "levels": {
    "upper": {
     "text": "A binder hits the floor and pops open. Soo-jin from your class kneels down as her papers slide everywhere. Someone laughs. Your friend Declan pulls your sleeve. “Come on, we’ll be late.” Your feet slow down.",
     "ask": "The bell is about to ring. What do you do?",
     "talk": "Have you ever needed help while people walked past you? How did it feel?",
     "choices": {
      "onepage": {
       "label": "Pick up two pages by your foot, hand them over, and keep walking",
       "impact": "You did something when most kids did nothing. But Soo-jin is still on the floor with lots more pages. She has to finish alone before the bell.",
       "next": "Next time, stay a little longer. Two people can pick up a mess much faster than one.",
       "close": "A little help is good. A little more can finish the job."
      },
      "keepgoing": {
       "label": "Follow Declan so you won’t be late",
       "impact": "You don’t want to be late, and that makes sense. But Soo-jin has to chase her pages while kids step over them. Being walked past can hurt more than the mess.",
       "next": "If you see her later, say, “Sorry I didn’t stop. Did you find everything?” Next time, be the first to help.",
       "close": "A person matters more than a minute."
      },
      "kneel": {
       "label": "Tell Declan, “Go ahead,” and help her pick up the papers",
       "impact": "With two people, it only takes a minute. Soo-jin isn’t alone on the floor while kids stare. You might be a little late, but you have a good reason.",
       "next": "Hand her the stack and say, “I think that’s all of them.” If you are late, tell your teacher what happened.",
       "close": "Kindness can cost a minute. It is worth it."
      }
     }
    },
    "early": {
     "text": "Soo-jin drops her folder in the hall. Her papers go all over the floor. A kid laughs. Your friend Declan says, “Come on! We will be late.”",
     "ask": "Soo-jin is on the floor. What do you do?",
     "talk": "Did someone ever help you pick things up?",
     "choices": {
      "onepage": {
       "label": "Pick up one paper and keep walking",
       "impact": "You helped a little, and that is good. But Soo-jin still has a big mess. She picks it up alone.",
       "next": "Next time, stay and pick up more papers.",
       "close": "A little more help goes far."
      },
      "keepgoing": {
       "label": "Go with Declan and do not stop",
       "impact": "You do not want to be late. But no one helps Soo-jin. She feels sad and alone.",
       "next": "Later, say, “Sorry I did not stop. Are you okay?”",
       "close": "You can be the one who stops."
      },
      "kneel": {
       "label": "Say, “Go ahead, Declan,” and help her",
       "impact": "Two kids pick up fast. Soo-jin is not alone on the floor. She feels better.",
       "next": "Give her the papers. Say, “Here you go!”",
       "close": "Stopping to help is kind."
      }
     }
    }
   }
  },
  {
   "id": "kindness-porch",
   "title": "Mrs. Papadakis waves",
   "place": "Your street · Saturday afternoon",
   "text": "You’re hurrying to the park, where your friends are already playing. Mrs. Papadakis, who lives alone next door, lights up on her porch. “Come see my tomatoes!” Last time, that took forty minutes. Your legs want to keep moving.",
   "ask": "She’s waving you over. What do you do?",
   "alt": "Outside on your street, an older neighbor waves happily while you rub the back of your neck, unsure.",
   "talk": "Who do you know who might be lonely? What is one small thing you could do that would fit into your week?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "fivemin",
     "kind": "strong",
     "act": "calm",
     "label": "Walk over and say, “I’ve got five minutes before I meet my friends. Show me!”",
     "impact": "Five minutes of real attention can mean more to her than forty with one eye on the clock. Saying your limit up front is honest, so leaving doesn’t feel like running away. She gets a visit, and you still get the park.",
     "next": "When the five minutes are up, say, “I have to go, but I’ll come by Tuesday after school.” Then actually come by on Tuesday.",
     "close": "You can be kind and still have somewhere to be."
    },
    {
     "id": "duck",
     "kind": "risky",
     "act": "hide",
     "label": "Pretend you don’t hear her and cut across the street",
     "impact": "You know a visit could swallow your afternoon, so wanting to dodge it makes sense. But she probably saw you see her. For someone who spends most days alone, being walked past can sting for a long time.",
     "next": "On your way home, stop at her porch. “Sorry I rushed by earlier. Can I see the tomatoes now?” Next time, give her a few honest minutes.",
     "close": "A short hello is kinder than a long way around."
    },
    {
     "id": "wavebye",
     "kind": "mixed",
     "act": "kind",
     "label": "Wave back and call, “Can’t stop, sorry!” without slowing down",
     "impact": "You were friendly and honest, and you didn’t pretend she wasn’t there. But if it’s “can’t stop” every time, the wave starts to mean no. She still spends the afternoon with nobody to show her tomatoes to.",
     "next": "Turn the no into a when. “Can’t stop today, but can I come see them tomorrow after lunch?” Then show up.",
     "close": "A wave says hi. A plan says you matter."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are hurrying to the park to meet your friends. Mrs. Papadakis lives alone next door. She waves from her porch. “Come see my tomatoes!” Last time, that took a very long time. Your legs want to keep going.",
     "ask": "She is waving you over. What do you do?",
     "talk": "Who do you know who might be lonely? What small thing could you do for them?",
     "choices": {
      "fivemin": {
       "label": "Walk over and say, “I have five minutes. Show me!”",
       "impact": "Five minutes of real listening means a lot to her. You told her how long you can stay, so leaving is not rude. She gets a visit, and you still get the park.",
       "next": "When it’s time, say, “I have to go, but I’ll come by Tuesday.” Then really come by on Tuesday.",
       "close": "You can be kind and still have somewhere to go."
      },
      "duck": {
       "label": "Pretend you don’t hear her and cross the street",
       "impact": "A visit could take a long time, so you want to skip it. But she probably saw you look. Being walked past can hurt when you are alone most days.",
       "next": "Stop by on your way home. Say, “Sorry I rushed by. Can I see the tomatoes now?”",
       "close": "A short hello is kinder than sneaking past."
      },
      "wavebye": {
       "label": "Wave and call, “Can’t stop, sorry!” as you keep walking",
       "impact": "You were friendly, and you told the truth. But if you never stop, she still has nobody to show her tomatoes to.",
       "next": "Give her a time. Say, “I can’t stop today. Can I come see them tomorrow?” Then show up.",
       "close": "A wave says hi. A visit says you matter."
      }
     }
    },
    "early": {
     "place": "Front yard · Saturday",
     "text": "You are riding your scooter out front. Mrs. Papadakis lives alone next door. She waves from her porch. “Come see my flowers!” You want to keep riding.",
     "ask": "She waves at you. What do you do?",
     "talk": "Who do you know who lives alone?",
     "choices": {
      "fivemin": {
       "label": "Go over and say, “I can look for a bit!”",
       "impact": "Mrs. Papadakis is so happy. She has someone to show her flowers to. You can still ride after.",
       "next": "Say, “I have to go now. I will come back soon!”",
       "close": "A short visit is a kind gift."
      },
      "duck": {
       "label": "Act like you do not hear her",
       "impact": "You want to keep riding. But she saw you look. Now she feels sad.",
       "next": "Go back. Say, “Sorry! Can I see your flowers now?”",
       "close": "It is kind to stop and say hi."
      },
      "wavebye": {
       "label": "Wave and say, “Not now!” and keep riding",
       "impact": "You waved, and that is nice. But no one looks at her flowers. She is still alone.",
       "next": "Say, “Can I come see them after lunch?” Then go.",
       "close": "Tell her when you will come."
      }
     }
    }
   }
  },
  {
   "id": "kindness-crutches",
   "title": "Crutches and a tray",
   "place": "Cafeteria · lunch line",
   "text": "Tomás sprained his ankle, and he’s ahead of you in the lunch line on crutches. Yesterday, when someone grabbed his backpack for him, he muttered, “I’m not helpless.” Now he’s trying to pinch his tray against one crutch. Your hands feel twitchy.",
   "ask": "He’s about to try carrying it. What do you do?",
   "alt": "In a cafeteria, a classmate holds his lunch with a determined look while you reach out a hand, unsure.",
   "talk": "When do you like getting help, and when would you rather do it yourself? How can someone tell which one you want?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "reach"
    ],
    "them": [
     [
      "k9",
      "firm",
      "hold",
      "lunchbox"
     ]
    ]
   },
   "choices": [
    {
     "id": "take",
     "kind": "mixed",
     "act": "grab",
     "label": "Take the tray out of his hands and say, “I’ve got it,” before he can argue",
     "impact": "You saw a real problem and moved fast, and his lunch gets to the table. But taking over without asking tells Tomás you’ve decided what he can’t do. He may feel smaller, even though you meant it kindly.",
     "next": "Give the choice back. “Sorry, I should have asked. Do you want me to carry it, or just walk with you?”",
     "close": "Help lands best when the other person gets a say."
    },
    {
     "id": "offer",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Want me to carry that, or do you have a system?”",
     "impact": "A question leaves Tomás in charge of his own lunch. If he says yes, he gets help without feeling helpless. If he says no, he still knows someone noticed and was ready, and that often makes it easier to ask later.",
     "next": "Whatever he answers, go with it. If it’s no, say, “Cool. I’m right behind you if anything changes,” and mean it.",
     "close": "Asking first is part of the help."
    },
    {
     "id": "stayout",
     "kind": "risky",
     "act": "ignore",
     "label": "Study the menu board and stay out of it so he doesn’t snap at you",
     "impact": "He did say he isn’t helpless, so keeping out of it can feel like respect. But a no to one person yesterday isn’t a no to every offer forever. If the tray tips, he’s left with a mess and a room full of eyes.",
     "next": "You can still offer without pushing. Try, “Hey, want a hand with that? It’s fine if not.” Then take his answer as the answer.",
     "close": "Respecting someone doesn’t mean leaving them on their own."
    }
   ],
   "levels": {
    "upper": {
     "text": "Tomás hurt his ankle, and he is in front of you in the lunch line on crutches. Yesterday someone grabbed his backpack to help. He said, “I can do it myself.” Now he is trying to hold his tray against one crutch. You feel unsure.",
     "ask": "He is about to carry it. What do you do?",
     "talk": "When do you like help? When would you rather do it yourself?",
     "choices": {
      "take": {
       "label": "Take the tray from him and say, “I’ve got it”",
       "impact": "You saw a problem and moved fast. His lunch gets to the table. But you didn’t ask, so Tomás may feel like you think he can’t do things.",
       "next": "Give him the choice. Say, “Sorry, I should have asked. Do you want me to carry it?”",
       "close": "Help feels better when you get a say."
      },
      "offer": {
       "label": "Ask, “Want me to carry that, or are you okay?”",
       "impact": "Asking lets Tomás decide. If he says yes, he gets help and still feels in charge. If he says no, he knows you noticed.",
       "next": "Go with his answer. If he says no, say, “Okay. I’m right behind you if you need me.”",
       "close": "Asking first is part of helping."
      },
      "stayout": {
       "label": "Look away and stay out of it so he won’t get mad",
       "impact": "He said he can do it, so you want to respect that. But he said no to one person, not to everyone. If the tray tips, he has a mess and lots of kids watching.",
       "next": "You can still ask. Try, “Want a hand? It’s okay if not.” Then listen to his answer.",
       "close": "Respect doesn’t mean leaving someone stuck."
      }
     }
    },
    "early": {
     "text": "Tomás hurt his foot. He has crutches. He is in the lunch line by you. He tries to hold his tray. It is hard. Before, he said, “I can do it!”",
     "ask": "Tomás has his tray. What do you do?",
     "talk": "When do you like help? When do you not?",
     "choices": {
      "take": {
       "label": "Take his tray and say, “I got it!”",
       "impact": "You want to help, and that is kind. But you did not ask. Tomás may feel small.",
       "next": "Say, “Sorry. Do you want me to carry it?”",
       "close": "Ask before you help."
      },
      "offer": {
       "label": "Ask, “Do you want help with that?”",
       "impact": "Tomás gets to pick. He can say yes or no. He knows you care.",
       "next": "If he says no, say, “Okay! I am right here.”",
       "close": "Asking first is kind."
      },
      "stayout": {
       "label": "Look away and do not ask",
       "impact": "You do not want him to be mad. But his tray may fall. Then he has a big mess.",
       "next": "Ask him, “Do you want help? It is okay if not.”",
       "close": "It is okay to ask."
      }
     }
    }
   }
  },
  {
   "id": "kindness-bridge",
   "title": "The wobbly bridge",
   "place": "After-school club · craft table",
   "text": "At after-school club, you’re paired with Priya, a second grader building a craft-stick bridge for Friday’s contest. It collapses for the third time, and her chin starts to wobble. You built one last year and can see what’s wrong. Your fingers itch to fix it.",
   "ask": "Priya looks up at you. What do you do?",
   "alt": "At a table in a club room, a younger girl looks sad while you hold out a hand, wanting to help.",
   "talk": "Has someone ever “helped” by doing the whole thing for you? How did that feel compared with being shown how?",
   "scene": {
    "bg": "plain",
    "me": [
     "caring",
     "half"
    ],
    "them": [
     [
      "k7",
      "sad",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "rebuild",
     "kind": "risky",
     "act": "grab",
     "label": "Say, “Here, let me,” and rebuild the bridge the right way yourself",
     "impact": "You want her to stop being sad, and you do know how to fix it. But a bridge you built isn’t her bridge anymore. She may learn that when things get hard, someone bigger takes over, and Friday’s contest won’t feel like hers.",
     "next": "Hand it back. “Sorry, I took over. Want to take my part off and try it your way? I’ll hold the sides.”",
     "close": "Doing it for someone can take away the best part."
    },
    {
     "id": "cheer",
     "kind": "mixed",
     "act": "kind",
     "label": "Tell her, “You’ll get it, keep trying,” and go back to your own project",
     "impact": "Encouragement is kind, and you left the bridge in her hands. But she has already tried three times and doesn’t know what to change. Cheering without a clue can feel like being left alone with the problem.",
     "next": "Add one hint to the cheer. “You’re close. What if the bottom had triangles?” Then stay and watch her try it.",
     "close": "“You can do it” works better with a little how."
    },
    {
     "id": "hint",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Want a hint, or do you want to keep trying on your own?”",
     "impact": "Now Priya decides how much help she gets. If she takes the hint, you can point and hold pieces while her hands do the building. It’s slower than fixing it yourself, but the bridge stays hers and so does the pride.",
     "next": "Give one hint at a time, then wait. When it stands, name what she did: “You figured out the triangles.”",
     "close": "Good help leaves the other person more able, not less."
    }
   ],
   "levels": {
    "upper": {
     "text": "At after-school club, you are helping Priya, a second grader, build a craft-stick bridge. It falls down for the third time. Her chin starts to shake. You built one last year, and you can see what is wrong. You really want to fix it.",
     "ask": "Priya looks up at you. What do you do?",
     "talk": "Has someone ever “helped” by doing it all for you? How did that feel?",
     "choices": {
      "rebuild": {
       "label": "Say, “Here, let me,” and rebuild it yourself",
       "impact": "You want her to feel better, and you know how to fix it. But if you build it, it isn’t her bridge anymore. She may feel like she can’t do hard things.",
       "next": "Hand it back. Say, “Sorry, I took over. You build, and I’ll hold the sides.”",
       "close": "Doing it for someone can take away the best part."
      },
      "cheer": {
       "label": "Say, “Keep trying, you’ll get it,” and go back to your own work",
       "impact": "Cheering her on is kind. But she has tried three times and doesn’t know what to change. She is still stuck by herself.",
       "next": "Add a hint. Say, “You’re close. What if you used triangles?” Then stay and watch her try.",
       "close": "A cheer helps more when a hint comes with it."
      },
      "hint": {
       "label": "Ask, “Do you want a hint, or do you want to keep trying?”",
       "impact": "Priya gets to choose how much help she wants. You can point and hold pieces while she builds. It takes longer, but the bridge is still hers.",
       "next": "Give one hint, then wait. When the bridge stands, say, “You did that!”",
       "close": "The best help lets them do it."
      }
     }
    },
    "early": {
     "title": "The block bridge",
     "place": "Play corner · block time",
     "text": "Priya is making a bridge with blocks. It falls down again. Her eyes get wet. You know how to fix it. Your hands want to grab the blocks.",
     "ask": "Priya looks at you. What do you do?",
     "talk": "What do you like to do all by yourself?",
     "choices": {
      "rebuild": {
       "label": "Say, “Let me!” and build it for her",
       "impact": "You want Priya to be happy. But now it is your bridge. She did not get to build.",
       "next": "Give the blocks back. Say, “Sorry. You build it.”",
       "close": "Let her do her own work."
      },
      "cheer": {
       "label": "Say, “Keep trying!” and go play",
       "impact": "Your words are kind. But Priya is still stuck. She does not know what to do.",
       "next": "Stay with her. Say, “Try a big block on the bottom.”",
       "close": "Kind words and a tip help most."
      },
      "hint": {
       "label": "Ask, “Do you want a tip?”",
       "impact": "Priya gets to pick. You tell her one tip. She builds it by herself.",
       "next": "Hold a block for her. Then say, “You did it!”",
       "close": "Help her do it herself."
      }
     }
    }
   }
  },
  {
   "id": "kindness-knee",
   "title": "Rosie’s scraped knee",
   "place": "Park · Saturday kickball",
   "text": "You’re up next in a close kickball game when Rosie, a little kid from your street, tips off her scooter. She sits on the path crying and holding her knee. Her grandpa is far off by the benches and hasn’t seen. Amari yells, “You’re up!” Your stomach twists.",
   "ask": "Everyone is waiting on you. What do you do?",
   "alt": "At a park, a small girl hides her face and cries while your friend shouts and holds a ball, and you look over, worried.",
   "talk": "Why do people sometimes wait for someone else to help? What would make it easier for you to be the one who goes?",
   "scene": {
    "bg": "field",
    "me": [
     "worried",
     "down"
    ],
    "them": [
     [
      "k8",
      "sad",
      "faceHide"
     ],
     [
      "k12",
      "shout",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Call, “One minute!” and jog over to ask Rosie if she’s okay",
     "impact": "A little kid who is hurt mostly needs to know someone is coming. You can crouch down, see how bad it is, and wave her grandpa over so a grown-up takes it from there. The game can wait a minute, and most friends get that.",
     "next": "Say, “That looked like it hurt. Let’s get your grandpa.” Stay with her until he gets there, then go take your kick.",
     "close": "It only takes one person to notice."
    },
    {
     "id": "shout",
     "kind": "mixed",
     "act": "calm",
     "to": 0,
     "label": "Yell over, “You okay, Rosie?” and take your turn when she nods",
     "impact": "You noticed and you checked, which is more than most people did. But small kids often nod even when they’re hurt or scared. From across the grass you can’t see her knee, and she is still sitting there by herself.",
     "next": "After your kick, go all the way over. “Let me see. Want me to get your grandpa?” Up close is where you can tell what she needs.",
     "close": "Checking from far away only tells you a little."
    },
    {
     "id": "play",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Take your kick and figure someone closer will help her",
     "impact": "It’s a close game, your team is counting on you, and there are other people around. But everyone nearby may be thinking the very same thing. Then a hurt little kid sits crying longer than she needed to.",
     "next": "Go now, even if it’s late. “Hey Rosie, are you okay? Let’s find your grandpa.” Next time, let the game be the thing that waits.",
     "close": "“Someone else will” is how nobody does."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are up next in a close kickball game. Rosie, a little kid from your street, falls off her scooter nearby. She sits on the path, crying and holding her knee. Her grandpa is far away and has not seen. Your friend Amari yells, “You’re up!”",
     "ask": "Everyone is waiting for you. What do you do?",
     "talk": "Why do people sometimes wait for someone else to help? Have you ever done that?",
     "choices": {
      "check": {
       "label": "Call, “One minute!” and run over to see if Rosie is okay",
       "impact": "A hurt little kid needs to know someone is coming. You can check on her and wave her grandpa over. The game can wait one minute.",
       "next": "Say, “That looked like it hurt. Let’s get your grandpa.” Stay until he comes, then take your kick.",
       "close": "It only takes one person to notice."
      },
      "shout": {
       "label": "Yell, “You okay, Rosie?” and take your turn when she nods",
       "impact": "You noticed and asked, and that is good. But little kids often nod even when they are hurt. From far away, you can’t see her knee.",
       "next": "After your kick, go over. Say, “Let me see. Want me to get your grandpa?”",
       "close": "You can tell more when you are close."
      },
      "play": {
       "label": "Take your kick and hope someone closer helps her",
       "impact": "It’s a close game, and other people are around. But they may all be thinking the same thing. Then Rosie sits there crying for a long time.",
       "next": "Go now, even if it’s late. Say, “Rosie, are you okay? Let’s find your grandpa.”",
       "close": "If everyone waits for someone else, nobody goes."
      }
     }
    },
    "early": {
     "text": "You are playing kickball at the park. It is your turn. A little girl named Rosie falls off her scooter. She cries and holds her knee. Her grandpa is far away.",
     "ask": "Your friends say, “Kick!” What do you do?",
     "talk": "Who helps you when you get hurt?",
     "choices": {
      "check": {
       "label": "Say, “Wait!” and run to Rosie",
       "impact": "Rosie sees someone is coming. She feels less scared. You can get her grandpa.",
       "next": "Say, “Are you okay? Let’s get your grandpa.”",
       "close": "You can be the one who helps."
      },
      "shout": {
       "label": "Yell, “Are you okay?” and then kick",
       "impact": "You asked, and that is good. But you are far away. You cannot see her knee.",
       "next": "Go to her after you kick. Help find her grandpa.",
       "close": "Go close to see what she needs."
      },
      "play": {
       "label": "Kick the ball and keep playing",
       "impact": "You want to play. But Rosie is hurt. She is still crying alone.",
       "next": "Go to her now. Say, “Let’s find your grandpa.”",
       "close": "A game can wait when someone is hurt."
      }
     }
    }
   }
  },
  {
   "id": "kindness-groceries",
   "title": "Bags in the doorway",
   "place": "Living room · after Dad’s shift",
   "text": "You’re on the couch, one level from finishing your game, when Dad pushes through the door with grocery bags on both arms. He looks worn out, and there are more bags in the car. He doesn’t ask for anything. Your thumb rests on the pause button.",
   "ask": "Dad turns back toward the car. What do you do?",
   "alt": "In a living room, your dad stands looking worn out while you hold a game controller, thinking.",
   "talk": "Who in your home does a lot without asking for help? What is one thing you could notice and do this week?",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "hold",
     "controller"
    ],
    "them": [
     [
      "dad",
      "down",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "call",
     "kind": "mixed",
     "act": "ask",
     "label": "Call, “Need any help?” without looking up, and keep playing when he says no",
     "impact": "Asking was a good instinct, and Dad heard that you thought of him. But tired people often say “I’m fine” when an offer sounds halfway. An offer made from the couch is easy to turn down, so he still carries everything alone.",
     "next": "Make the offer with your feet. Pause, stand up, and say, “I’ll grab what’s left in the car.” It’s hard to say no to help that’s already moving.",
     "close": "Some offers are better made standing up."
    },
    {
     "id": "finish",
     "kind": "risky",
     "act": "ignore",
     "label": "Keep playing, since he’d ask if he really needed help",
     "impact": "You’re one level from done and he didn’t ask, so staying put feels reasonable. But lots of people don’t ask, especially when they’re tired. Dad may quietly feel like the only one who notices what the house needs.",
     "next": "Pause when you hear the next bag land. Go to the kitchen and say, “What can I put away?” Even late, it counts.",
     "close": "People who never ask still like being noticed."
    },
    {
     "id": "carry",
     "kind": "strong",
     "act": "help",
     "label": "Pause the game and head out to the car for the rest of the bags",
     "impact": "The game will be right where you left it in five minutes. Dad gets to stop being the only one carrying, and he didn’t have to ask. Help that shows up on its own often means more than help someone had to request.",
     "next": "Bring in the last bags, then ask, “Where does this go?” When it’s done, go finish your level and enjoy it.",
     "close": "Noticing is half of helping. Getting up is the other half."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are on the couch, one level from finishing your game. Dad comes in with grocery bags on both arms. He looks tired, and there are more bags in the car. He doesn’t ask for help. Your thumb is on the pause button.",
     "ask": "Dad heads back out to the car. What do you do?",
     "talk": "Who does a lot at your house without asking for help? What could you notice this week?",
     "choices": {
      "call": {
       "label": "Call, “Need help?” without looking up, and keep playing when he says no",
       "impact": "It was good to ask, and Dad heard you. But tired people often say “I’m fine.” It is easy to say no to help called from the couch.",
       "next": "Pause and stand up. Say, “I’ll get the bags that are left in the car.”",
       "close": "Some offers work better standing up."
      },
      "finish": {
       "label": "Keep playing, because he would ask if he needed help",
       "impact": "You are almost done, and he didn’t ask. But lots of people don’t ask when they are tired. Dad ends up carrying it all by himself.",
       "next": "Pause when you hear the next bag. Go to the kitchen and say, “What can I put away?”",
       "close": "People who don’t ask still like to be noticed."
      },
      "carry": {
       "label": "Pause the game and go get the rest of the bags",
       "impact": "Your game will still be there in five minutes. Dad didn’t have to ask, and that feels good to him. The job gets done much faster with two.",
       "next": "Bring in the bags and ask, “Where does this go?” Then go finish your level.",
       "close": "Notice first. Then get up and help."
      }
     }
    },
    "early": {
     "text": "You are playing your game on the couch. Dad comes in with big bags of food. He looks tired. There are more bags in the car. He does not ask for help.",
     "ask": "Dad goes back to the car. What do you do?",
     "talk": "Who works hard at your house? How can you help?",
     "choices": {
      "call": {
       "label": "Say, “Need help?” but keep playing",
       "impact": "You asked, and that is good. But Dad says, “I’m fine.” He still carries it all.",
       "next": "Stop your game. Get up and carry a bag.",
       "close": "Get up to show you mean it."
      },
      "finish": {
       "label": "Keep playing your game",
       "impact": "You want to finish. But Dad is tired. He has to carry every bag alone.",
       "next": "Stop now. Ask, “What can I carry, Dad?”",
       "close": "Tired people need helpers."
      },
      "carry": {
       "label": "Stop the game and carry a bag",
       "impact": "Dad smiles. He did not have to ask. The job goes fast with two.",
       "next": "Ask, “Where does this go?” Then go play.",
       "close": "You saw. You helped. That is kind."
      }
     }
    }
   }
  },
  {
   "id": "kindness-card",
   "title": "A card for Hana",
   "place": "Your room · Thursday night",
   "text": "Hana has been home sick for over a week. Tonight you find the blank card you meant to write days ago, still in your backpack. You aren’t super close, and you don’t know what to say. Someone else has probably checked on her already. Your pen hovers.",
   "ask": "The card is still blank. What do you do?",
   "alt": "In a bedroom at night, you are by yourself, holding a blank piece of paper and thinking.",
   "talk": "Has anyone checked on you when you were sick or away? What did it mean to you, even if the message was short?",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "hold",
     "paper"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "writeit",
     "kind": "strong",
     "act": "write",
     "label": "Write three plain lines and plan to drop it at her door tomorrow",
     "impact": "A card doesn’t have to be clever to matter. After a week at home, Hana may be wondering whether anyone has noticed she’s gone. Three honest lines from someone she didn’t expect could be the best part of her day.",
     "next": "Try, “Class is boring without you. Hope you feel better soon. No need to write back.” Put it by your shoes so it leaves the house with you.",
     "close": "Short and sent beats perfect and never written."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "think",
     "label": "Decide to write something really good this weekend, when you have more time",
     "impact": "You care about getting it right, and that comes from a good place. But “this weekend” has a way of sliding into next week, and Hana could be back before the card exists. Waiting for perfect words is how kind plans go missing.",
     "next": "Lower the bar and do it now. One line is enough: “Thinking of you. Get well soon.” Sign it and put it in your backpack’s front pocket.",
     "close": "A kind thought helps once it leaves your head."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "silent",
     "to": "solo",
     "label": "Put the card back and figure her close friends already have it covered",
     "impact": "It’s true that you aren’t her closest friend, and reaching out can feel awkward. But her close friends may each assume the others did it. A week at home is long, and a note from someone unexpected can be a happy surprise.",
     "next": "Take the card back out. Write, “Hope you’re feeling better. We miss you in class,” and sign your name. That’s all it needs.",
     "close": "You don’t have to be close to someone to be kind to them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Hana has been home sick for more than a week. Tonight you find the blank card you meant to write. It is still in your backpack. You are not close friends, and you don’t know what to say. Maybe someone else already wrote to her.",
     "ask": "The card is still blank. What do you do?",
     "talk": "Has anyone checked on you when you were sick? How did it feel?",
     "choices": {
      "writeit": {
       "label": "Write three simple lines and plan to drop it off tomorrow",
       "impact": "A card doesn’t have to be fancy. After a week at home, Hana may wonder if anyone misses her. A few kind lines could be the best part of her day.",
       "next": "Try, “Class is boring without you. Feel better soon.” Put it by your shoes so you remember it.",
       "close": "A short card you send beats a perfect one you don’t."
      },
      "later": {
       "label": "Decide to write a really good one this weekend",
       "impact": "You want to get it right, and that is caring. But the weekend can turn into next week. Hana might be back before the card is done.",
       "next": "Make it easy and do it now. Write, “Thinking of you. Get well soon,” and sign it.",
       "close": "A kind idea helps once you do it."
      },
      "skip": {
       "label": "Put the card away, since her close friends probably wrote",
       "impact": "You are not her closest friend, so it feels awkward. But her friends may each think someone else did it. A note from you could be a happy surprise.",
       "next": "Take the card back out. Write, “Hope you feel better. We miss you,” and sign your name.",
       "close": "You don’t have to be best friends to be kind."
      }
     }
    },
    "early": {
     "place": "Your room · bedtime",
     "text": "Hana has been sick at home for many days. You want to make her a card. But you do not know what to draw. Maybe other kids made one.",
     "ask": "The paper is blank. What do you do?",
     "talk": "Did you ever get a card? How did it feel?",
     "choices": {
      "writeit": {
       "label": "Draw a sun and write, “Get well, Hana!”",
       "impact": "Hana gets a card from you. She knows you miss her. She feels happy.",
       "next": "Ask a grown-up to help you give it to her.",
       "close": "A small card can feel like a hug."
      },
      "later": {
       "label": "Wait to make it on a better day",
       "impact": "You want it to be good. But days go by fast. Hana may never get it.",
       "next": "Make it now. Just write, “Get well soon!”",
       "close": "A card now is better than later."
      },
      "skip": {
       "label": "Put the paper away and go play",
       "impact": "It is hard to know what to draw. But Hana is stuck at home. A card would make her smile.",
       "next": "Get the paper back. Draw one thing she likes.",
       "close": "Any card from you is a good card."
      }
     }
    }
   }
  },
  {
   "id": "kindness-invite",
   "title": "Oskar’s bowling party",
   "place": "School gate · Friday afternoon",
   "text": "Oskar, a quiet kid who keeps to himself, gave a bowling party invitation to everyone in your class. At the gate, Bianca flaps hers in the air. “Nobody’s actually going, right?” Your friends laugh, then look at you. You were planning to go. Your ears feel hot.",
   "ask": "Your friends are waiting for your answer. What do you say?",
   "alt": "At the school gate, one friend smirks and holds up a paper while another laughs, and you rub the back of your neck.",
   "talk": "When has being kind felt risky in front of friends? What helps you stick with what you want to do when people are watching?",
   "scene": {
    "bg": "gate",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k10",
      "smirk",
      "hold",
      "paper"
     ],
     [
      "k1",
      "laugh",
      "down"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "mommade",
     "kind": "mixed",
     "act": "lie",
     "label": "Shrug and say, “My mom’s making me go,” so nobody thinks you want to",
     "impact": "You’d still show up, and for Oskar an actual guest matters a lot. But blaming Mom tells your friends that going is something to be embarrassed about. If that line ever reaches Oskar, your being there won’t feel like a gift.",
     "next": "Drop the excuse the next time it comes up. “I’m going because I want to. Bowling’s fun.” Plain and short is enough.",
     "close": "Showing up is kind. Owning it is kinder."
    },
    {
     "id": "going",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m going. I like bowling. You should come too.”",
     "impact": "It might get a laugh or an eye roll, and that part is uncomfortable. But one person saying yes out loud often makes it easier for others to admit they’d go too. Either way, Oskar gets at least one guest who chose to be there.",
     "next": "Keep it light, then follow through. Tell Oskar on Monday, “I’ll be there. Is it okay if I’m terrible at bowling?”",
     "close": "It takes one easy yes to change the mood."
    },
    {
     "id": "nope",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh along and say, “Yeah, no way,” then quietly skip the party",
     "impact": "Nobody wants to be the odd one out, so going along is easy to slide into. But you’ve traded away something you wanted to do. And Oskar could spend his birthday watching the door for guests who decided not to come.",
     "next": "You can still change your answer. Tell Oskar, “I’d like to come,” and if friends ask, say, “I changed my mind. I like bowling.”",
     "close": "You’re allowed to like what your friends laugh at."
    }
   ],
   "levels": {
    "upper": {
     "text": "Oskar is a quiet kid in your class. He invited the whole class to his bowling party. After school, Bianca waves hers in the air. “Nobody is really going, right?” Your friends laugh and look at you. You were planning to go. Your ears feel hot.",
     "ask": "Your friends are waiting. What do you say?",
     "talk": "When has being kind felt hard in front of friends? What helped you?",
     "choices": {
      "mommade": {
       "label": "Shrug and say, “My mom is making me go”",
       "impact": "You would still go, and that matters to Oskar. But blaming Mom makes the party sound embarrassing. If Oskar hears about it, he may not feel glad you came.",
       "next": "Next time, skip the excuse. Say, “I’m going because I want to. Bowling is fun.”",
       "close": "Showing up is kind. Saying you want to is kinder."
      },
      "going": {
       "label": "Say, “I’m going. I like bowling. You should come too.”",
       "impact": "Someone might laugh, and that feels bad for a second. But when one person says yes, others often feel brave enough to say yes too. Oskar gets a guest who wants to be there.",
       "next": "Then follow through. Tell Oskar, “I’ll be at your party. I can’t wait.”",
       "close": "One brave yes can change the mood."
      },
      "nope": {
       "label": "Laugh and say, “Yeah, no way,” then skip the party",
       "impact": "Nobody wants to be the odd one out. But you gave up something you wanted to do. And Oskar may wait at his party for kids who don’t come.",
       "next": "You can change your answer. Tell Oskar, “I’d like to come.” Tell your friends, “I changed my mind.”",
       "close": "It’s okay to like what your friends laugh at."
      }
     }
    },
    "early": {
     "place": "After school · Friday",
     "text": "Oskar gave you a card for his party. It is a bowling party. Bianca laughs. “No one is going, right?” You want to go. Your face feels hot.",
     "ask": "Bianca looks at you. What do you say?",
     "talk": "Is it hard to be kind when friends laugh?",
     "choices": {
      "mommade": {
       "label": "Say, “My mom says I have to go”",
       "impact": "You still go, and that is good. But you said you do not want to. That is not true.",
       "next": "Tell the truth. Say, “I want to go. It will be fun.”",
       "close": "Say the kind thing out loud."
      },
      "going": {
       "label": "Say, “I am going. Bowling is fun!”",
       "impact": "It is hard to say. But now Oskar has a friend at his party. Other kids may come too.",
       "next": "Tell Oskar, “I am coming to your party!”",
       "close": "A brave yes helps a friend."
      },
      "nope": {
       "label": "Laugh and say, “No way!”",
       "impact": "You do not want kids to laugh at you. But you wanted to go. And Oskar may feel sad.",
       "next": "Tell Oskar, “I want to come to your party.”",
       "close": "You can like what you like."
      }
     }
    }
   }
  },
  {
   "id": "kindness-chain",
   "title": "Wyatt’s bike chain",
   "place": "Bike rack · after school",
   "text": "Last week Wyatt called your bike a “rust bucket” in front of people. Today he’s crouched at the bike rack with his chain hanging off and grease on his fingers, getting nowhere. You fix your own chain all the time. Part of you is a little glad he’s stuck.",
   "ask": "He hasn’t seen you yet. What do you do?",
   "alt": "Outside by a brick wall, a classmate holds his head, overwhelmed, while you stand with your arms crossed, thinking it over.",
   "talk": "Is it harder to help someone who has been unkind to you? What would you want someone to do if you were the one who was stuck?",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "crossed"
    ],
    "them": [
     [
      "k11",
      "overwhelmed",
      "headHold"
     ]
    ]
   },
   "choices": [
    {
     "id": "ridepast",
     "kind": "risky",
     "act": "walk",
     "label": "Unlock your bike and ride off without looking at him",
     "impact": "His joke stung, and feeling a little glad he’s stuck is human. But riding past leaves him stranded and leaves the sore spot between you exactly where it was. It can also sit with you longer than you expect.",
     "next": "It’s not too late to circle back. “Chain off? I can show you a trick.” If he’s already gone, a plain “Did you get it fixed?” tomorrow still counts.",
     "close": "His joke doesn’t get to decide what kind of person you are."
    },
    {
     "id": "fixfast",
     "kind": "mixed",
     "act": "silent",
     "label": "Pop the chain back on without a word and leave before he can say anything",
     "impact": "You fixed a real problem for someone who hadn’t been kind to you, and that takes something. But silence can come across as showing him up, and he still can’t fix it next time. The rust bucket comment also stays sitting between you.",
     "next": "Add a few words and one honest sentence. “Here’s the trick, watch. Also, that rust bucket thing last week wasn’t cool.”",
     "close": "Help with a few words in it goes further."
    },
    {
     "id": "showhim",
     "kind": "strong",
     "act": "calm",
     "label": "Walk over and say, “Chain off? I can show you the trick if you want”",
     "impact": "Offering leaves it up to him, and showing instead of doing means he can fix it himself next time. It doesn’t erase what he said. But people often think twice about mocking someone who helped them when they were stuck.",
     "next": "Show him how to hook the chain and turn the pedal backward. If the joke still bugs you, say so plainly: “The rust bucket thing wasn’t funny to me.”",
     "close": "You can help someone and still tell them the truth."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week Wyatt called your bike a “rust bucket” in front of other kids. Today he is kneeling at the bike rack. His chain came off, and he can’t get it back on. You know how to fix a chain. Part of you is a little glad he is stuck.",
     "ask": "He hasn’t seen you yet. What do you do?",
     "talk": "Is it harder to help someone who was unkind to you? Why?",
     "choices": {
      "ridepast": {
       "label": "Unlock your bike and ride away without looking at him",
       "impact": "His joke hurt, and it makes sense to feel a little glad. But riding off leaves him stuck. The bad feeling between you stays just the same.",
       "next": "You can still go back. Say, “Is your chain off? I can show you a trick.”",
       "close": "His joke doesn’t decide what kind of person you are."
      },
      "fixfast": {
       "label": "Fix the chain without a word and leave fast",
       "impact": "You helped someone who wasn’t kind to you, and that is hard to do. But with no words, he doesn’t learn how to fix it. The hurt from last week is still there too.",
       "next": "Add some words. Say, “Watch, here’s the trick. And that rust bucket joke wasn’t nice.”",
       "close": "Help goes further with a few words."
      },
      "showhim": {
       "label": "Walk over and say, “Chain off? I can show you a trick”",
       "impact": "You let him choose, and you show him how so he can do it next time. It doesn’t erase what he said. But it’s hard to tease someone who helped you.",
       "next": "Show him how to hook the chain and turn the pedal. If the joke still bugs you, tell him so.",
       "close": "You can help someone and still be honest."
      }
     }
    },
    "early": {
     "title": "Wyatt’s stuck zipper",
     "place": "Playground · after school",
     "text": "Wyatt laughed at your drawing last week. Now his coat zipper is stuck. He pulls and pulls. You know how to fix a zipper. You feel a little glad he is stuck.",
     "ask": "Wyatt does not see you. What do you do?",
     "talk": "Is it hard to help someone who was mean?",
     "choices": {
      "ridepast": {
       "label": "Walk away and do not look at him",
       "impact": "He hurt your feelings. But now he is stuck and cold. You still feel mad inside.",
       "next": "Go back. Say, “Is it stuck? I can help.”",
       "close": "You can still pick kind."
      },
      "fixfast": {
       "label": "Fix the zipper fast and say nothing",
       "impact": "You helped, and that is kind. But you did not talk. You still feel hurt.",
       "next": "Say, “I did not like it when you laughed at me.”",
       "close": "Help, and use your words too."
      },
      "showhim": {
       "label": "Say, “Is it stuck? I can show you.”",
       "impact": "Wyatt gets help. He learns how to fix it. He may be kinder to you now.",
       "next": "Show him the trick. Say, “Please don’t laugh at my art.”",
       "close": "You can help and be honest."
      }
     }
    }
   }
  }
 ]
});
