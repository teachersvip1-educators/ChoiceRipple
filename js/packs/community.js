/* ChoiceLabs — Neighbors and community (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js community */
CRData.pack({
 "topic": "community",
 "scenarios": [
  {
   "id": "community-giggles",
   "title": "Giggles at table four",
   "place": "Public library · Tuesday after school",
   "text": "You and Aziz are finishing a worksheet at the public library, but he keeps imitating your science teacher. You laugh so hard you snort. A man at the next table, bent over a stack of forms, looks up and sighs. Your cheeks ache from laughing.",
   "ask": "Aziz is ready with the next joke. What do you do?",
   "alt": "In a library, a friend laughs and talks with one hand out while you cover your mouth, holding in a giggle.",
   "talk": "Where do you have to be quiet, even when something is really funny? What helps you hold in a laugh?",
   "scene": {
    "bg": "library",
    "me": [
     "embarrassed",
     "mouthCover"
    ],
    "them": [
     [
      "k5",
      "laugh",
      "half"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "onemore",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Okay, one more, then we’ll stop”",
     "impact": "Laughing with a friend is one of the best feelings, and one more joke seems harmless. But “one more” usually turns into five. The man at the next table may be working on something important, and every burst of laughter pulls him away from it.",
     "next": "Catch it now. Whisper, “Sorry, we’re loud,” toward his table, then tell Aziz, “Save the rest for the walk home.”",
     "close": "A shared place works when everyone can do what they came for."
    },
    {
     "id": "later",
     "kind": "strong",
     "act": "calm",
     "label": "Whisper, “Save it for the walk home. That guy’s trying to work,” and point at the worksheet",
     "impact": "You keep the fun and change the timing. Aziz hears that you still think he’s funny, so it doesn’t feel like a scolding. The man gets his quiet back, and you two might actually finish the worksheet before you leave.",
     "next": "On the walk home, ask Aziz for the full show. Keeping your promise makes it easier for him to wait next time.",
     "close": "Funny can wait ten minutes. It’s still funny later."
    },
    {
     "id": "headdown",
     "kind": "mixed",
     "act": "ignore",
     "to": 0,
     "label": "Put your head down, stop looking at Aziz, and stay quiet until he gives up",
     "impact": "Going quiet helps the man at the next table right away, and that is a real step. But Aziz has no idea why you suddenly shut him out. He might get louder to win you back, or he might feel you’re annoyed with him.",
     "next": "Add a few words so he knows what’s going on: “You’re cracking me up, but we’re too loud. Tell me the rest outside.”",
     "close": "Quiet works better when your friend knows the reason."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Aziz are doing homework at the public library. He keeps copying your teacher’s voice, and you laugh so hard you snort. A man at the next table is filling out papers. He looks up and sighs. Aziz grins and gets ready for another one.",
     "ask": "Aziz has another joke ready. What do you do?",
     "talk": "Where do you need to be quiet, even when something is funny? What helps you hold in a laugh?",
     "choices": {
      "onemore": {
       "label": "Laugh and say, “Okay, one more, then we’ll stop”",
       "impact": "Laughing with a friend feels great. But “one more” usually turns into lots more. The man next to you is trying to get his work done, and the noise keeps stopping him.",
       "next": "Fix it now. Whisper, “Sorry, we’re loud,” to the man. Then tell Aziz, “Save the rest for the walk home.”",
       "close": "A shared place works when everyone can do their thing."
      },
      "later": {
       "label": "Whisper, “Save it for the walk home. He’s working,” and point at the paper",
       "impact": "You keep the fun and just move it to later. Aziz can tell you still think he’s funny. The man gets his quiet back, and you might finish your homework too.",
       "next": "On the walk home, ask Aziz for the whole show. Keeping that promise helps him wait next time.",
       "close": "Funny can wait. It’s still funny later."
      },
      "headdown": {
       "label": "Put your head down and stop looking at Aziz",
       "impact": "Being quiet helps the man right away. That is good. But Aziz doesn’t know why you stopped. He might try even harder to make you laugh.",
       "next": "Tell him why: “You’re so funny, but we’re too loud. Tell me the rest outside.”",
       "close": "Quiet works better when your friend knows why."
      }
     }
    },
    "early": {
     "text": "You and Aziz are at the library. He makes a silly face. You laugh out loud. A man at the next table looks up. He is trying to work.",
     "ask": "Aziz makes another face. What do you do?",
     "talk": "Where do you use a quiet voice?",
     "choices": {
      "onemore": {
       "label": "Laugh and say, “Do it again!”",
       "impact": "Silly faces are fun. But your laughing is loud. The man can’t do his work.",
       "next": "Whisper, “Sorry,” to the man. Then use a quiet voice.",
       "close": "The library is for quiet voices."
      },
      "later": {
       "label": "Whisper, “Show me outside, okay?”",
       "impact": "Aziz knows you still like his faces. The man can work again. You can laugh later.",
       "next": "Outside, ask Aziz to show you the face again.",
       "close": "Funny things are still funny later."
      },
      "headdown": {
       "label": "Put your head down and look away",
       "impact": "Now you are quiet. That helps the man. But Aziz does not know why you looked away.",
       "next": "Whisper, “We are too loud. Show me outside.”",
       "close": "Tell your friend why."
      }
     }
    }
   }
  },
  {
   "id": "community-wrappers",
   "title": "Snack wrappers in row six",
   "place": "Field trip bus · back at school",
   "text": "You’re sleepy as the field trip bus pulls in. Your row is littered with chip bags and juice boxes, some yours and some not. Mr. Baptiste, the driver, calls, “Take everything with you, please.” Leilani is already in the aisle. “Come on, the line’s moving!”",
   "ask": "The line is moving. What do you do?",
   "alt": "On a bus, a friend stands in the aisle waving you on while you look down at your seat, thinking.",
   "talk": "Who cleans up the places you share, like the bus or the lunchroom? What is one small thing you could do to help?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k7",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "leaveit",
     "kind": "risky",
     "act": "ignore",
     "to": "solo",
     "label": "Leave it all and tell yourself, “The driver cleans the bus anyway”",
     "impact": "You’re tired, the line is moving, and half the mess isn’t even yours, so walking away is easy to understand. But Mr. Baptiste might spend his break crawling under seats. The next class to ride gets sticky seats and a smell of old juice.",
     "next": "If you’re still nearby, step back in and grab a handful. Next trip, bring a spare plastic bag for your row.",
     "close": "A shared space stays nice only when people leave it that way."
    },
    {
     "id": "mineonly",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Grab your own chip bag and juice box and leave the rest",
     "impact": "You took care of your own trash, and that is the part most people skip. But the row still looks like a party happened there. Someone else, probably the driver, still has to clean up after the kids who forgot.",
     "next": "Next time, grab two extra things on the way out. It takes about five seconds and makes a real difference.",
     "close": "Doing your part is good. A little extra makes it better."
    },
    {
     "id": "sweep",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Scoop up the wrappers and say, “Leilani, grab the juice boxes? It’ll take ten seconds”",
     "impact": "With two of you, the whole row is clean before the line reaches you. Leilani probably won’t mind once she sees how fast it is. Mr. Baptiste gets one less mess to deal with, and he might even notice.",
     "next": "Drop it all in the trash can by the school door, and say, “Thanks for driving us,” as you step off.",
     "close": "Ten seconds of help can save someone else ten minutes."
    }
   ],
   "levels": {
    "upper": {
     "text": "The field trip bus is back at school. Your row is full of chip bags, juice boxes and wrappers. Some are yours, and some are not. Mr. Baptiste, the driver, says, “Take everything with you, please.” Leilani is already in the aisle. “Come on!”",
     "ask": "The line is moving. What do you do?",
     "talk": "Who cleans up the places you share, like the bus or the lunchroom? How could you help?",
     "choices": {
      "leaveit": {
       "label": "Leave it all and think, “The driver cleans the bus anyway”",
       "impact": "You’re tired, and most of it isn’t yours, so leaving makes sense. But Mr. Baptiste may have to crawl under seats on his break. The next class gets sticky seats.",
       "next": "If you’re still close, grab a handful. Next trip, bring a spare bag for your row.",
       "close": "A shared place stays nice when people leave it nice."
      },
      "mineonly": {
       "label": "Grab your own chip bag and juice box and leave the rest",
       "impact": "You cleaned up your own trash, and many kids skip that. But the row is still messy. Someone else still has to clean up the rest.",
       "next": "Next time, grab two extra things on your way out. It takes five seconds.",
       "close": "Doing your part is good. A little extra is even better."
      },
      "sweep": {
       "label": "Scoop up wrappers and say, “Leilani, grab the juice boxes? It’s quick”",
       "impact": "With two of you, the row is clean in a flash. Leilani will see it is fast and easy. Mr. Baptiste has one less mess to clean.",
       "next": "Throw it all away by the school door. Say, “Thanks for driving us,” on your way off.",
       "close": "Ten seconds of help can save someone ten minutes."
      }
     }
    },
    "early": {
     "text": "The bus is back at school. There is trash by your seat. Some is yours. Some is not. Mr. Baptiste says, “Take your trash, please.” Leilani says, “Come on!”",
     "ask": "Leilani is waiting. What do you do?",
     "talk": "How can you help keep the bus clean?",
     "choices": {
      "leaveit": {
       "label": "Leave the trash and get off",
       "impact": "You want to go fast. That makes sense. But now Mr. Baptiste has to pick it all up.",
       "next": "Go back and grab some. Say, “Sorry, I forgot.”",
       "close": "Leave the bus clean for the next kids."
      },
      "mineonly": {
       "label": "Pick up only your own trash",
       "impact": "You picked up your trash. Good job. But there is still trash on the seat.",
       "next": "Next time, pick up one more thing too.",
       "close": "One more piece helps a lot."
      },
      "sweep": {
       "label": "Say, “Leilani, help me pick it up!”",
       "impact": "You two clean it fast. The bus looks nice. Mr. Baptiste is happy.",
       "next": "Throw it away. Say, “Thank you for driving!”",
       "close": "Helping is quick with a friend."
      }
     }
    }
   }
  },
  {
   "id": "community-icecream",
   "title": "Ice cream in aisle seven",
   "place": "Grocery store · Sunday errands",
   "text": "Dad said you could pick one treat, so you grabbed mint ice cream. Then you spot the cookies you really wanted. “One treat,” Dad says. “Put the other back.” The freezers are at the far end of the store, and Dad is heading to pay. The tub chills your fingers.",
   "ask": "Dad is walking away. What do you do with the ice cream?",
   "alt": "In a store, Dad talks with one hand out while you hold a tub of ice cream, unsure where to put it.",
   "talk": "When you shop with your family, what do you do with things you change your mind about? Who do you think puts them back?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "hold",
     "lunchbox"
    ],
    "them": [
     [
      "dad",
      "neutral",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "runback",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask, “Can I run it back to the freezer? I’ll meet you at the checkout”",
     "impact": "It costs you a quick walk, but the ice cream ends up cold and in the right place. Dad knows where you are, so he isn’t left wondering. Nobody else has to find a melting tub and clean it up.",
     "next": "Walk, don’t run, past the carts, and put it right where you found it. Then catch up with Dad in line.",
     "close": "Putting things back where they belong is a small way to respect a store."
    },
    {
     "id": "tuckit",
     "kind": "risky",
     "act": "hide",
     "label": "Tuck it behind the cookie boxes, where nobody will notice",
     "impact": "It’s quick, Dad is waiting, and the freezers are far away, so it’s tempting. But ice cream on a warm shelf melts. A store worker might find a leaking tub hours later, and the store usually has to throw it out.",
     "next": "If you’re still in the aisle, pull it back out and take it to the freezer. Next time, decide before you leave the frozen aisle.",
     "close": "Hidden is not the same as put away."
    },
    {
     "id": "cashier",
     "kind": "mixed",
     "act": "share",
     "to": "solo",
     "label": "Carry it to the checkout and hand it to the cashier, saying, “We don’t need this”",
     "impact": "You didn’t hide it, and stores do take items back this way, so it’s a fair choice. But now a worker has to walk it back across the store. If the line is busy, it might sit on the counter and get soft first.",
     "next": "When there’s time, take it back yourself. If you do hand something to a cashier, say, “Sorry, this one needs the freezer.”",
     "close": "Good enough is fine. Your own two feet are better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad said you could pick one treat, so you took a tub of mint ice cream. Then you see the cookies you really wanted. “One treat,” Dad says. “Put the other one back.” The freezers are far away, and Dad is heading to the checkout.",
     "ask": "Dad is walking away. What do you do with the ice cream?",
     "talk": "When you change your mind at the store, what do you do with the thing? Who puts it back?",
     "choices": {
      "runback": {
       "label": "Ask, “Can I take it back to the freezer? I’ll meet you in line”",
       "impact": "It takes a short walk, but the ice cream stays cold and goes in the right spot. Dad knows where you are. Nobody has to clean up a melted mess.",
       "next": "Walk, don’t run. Put it where you found it, then meet Dad in line.",
       "close": "Putting things back is a small way to be fair to a store."
      },
      "tuckit": {
       "label": "Hide it behind the cookie boxes",
       "impact": "It’s fast, and Dad is waiting. But ice cream melts on a warm shelf. A worker might find a sticky mess later, and the store will throw it out.",
       "next": "Pull it back out and take it to the freezer. Next time, choose before you leave that aisle.",
       "close": "Hidden is not the same as put away."
      },
      "cashier": {
       "label": "Give it to the cashier and say, “We don’t need this”",
       "impact": "You didn’t hide it, and stores do take things back this way. But now a worker has to carry it back. It might get soft while it waits.",
       "next": "When you have time, take it back yourself. Or say, “Sorry, this needs the freezer.”",
       "close": "Okay is fine. Doing it yourself is better."
      }
     }
    },
    "early": {
     "text": "You are at the store with Dad. You pick ice cream. Then you see cookies you like more. Dad says, “Just one. Put the other one back.” The freezer is far away.",
     "ask": "What do you do with the ice cream?",
     "talk": "What do you do at the store when you change your mind?",
     "choices": {
      "runback": {
       "label": "Ask, “Can we take it back to the freezer?”",
       "impact": "Dad walks with you. The ice cream goes back in the cold. It stays yummy for the next family.",
       "next": "Put it right where you found it.",
       "close": "Put things back where they go."
      },
      "tuckit": {
       "label": "Hide it behind the cookies",
       "impact": "That is fast. But ice cream melts on a shelf. It makes a sticky mess.",
       "next": "Take it out. Ask Dad to walk it back with you.",
       "close": "Hiding it is not putting it back."
      },
      "cashier": {
       "label": "Give it to the cashier",
       "impact": "You did not hide it. That is good. But now the worker has to walk it back.",
       "next": "Next time, take it back with Dad.",
       "close": "You can do it yourself."
      }
     }
    }
   }
  },
  {
   "id": "community-bench",
   "title": "A phone on the bench",
   "place": "City park · after soccer practice",
   "text": "Practice is over, and you’re packing up when you spot a phone face down on the bench. It has a sparkly case and a crack in one corner. Nobody is nearby. Across the field, Coach Bello is stacking cones. The phone buzzes in your hand, and your heart jumps.",
   "ask": "The phone keeps buzzing. What do you do?",
   "alt": "At a park, you stand alone holding a phone someone left behind, looking worried.",
   "talk": "Have you ever lost something that mattered to you? What did you hope the person who found it would do?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "worried",
     "hold",
     "phone"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "putback",
     "kind": "mixed",
     "act": "walk",
     "label": "Put it back on the bench, right where it was, and head home",
     "impact": "You didn’t take it, and the owner might come back to the same spot. That is a fair guess. But a phone alone on a bench could get picked up by anyone, or rained on, before its owner remembers where it is.",
     "next": "Go back for it, or tell Coach Bello where it is on your way out: “There’s a phone on the bench by the field.”",
     "close": "Leaving it alone is honest. Getting it to safe hands is better."
    },
    {
     "id": "coach",
     "kind": "strong",
     "act": "tell",
     "label": "Jog it over to Coach Bello and say, “Someone left this on the bench”",
     "impact": "An adult can answer the next call, take it to the park office or post a note for parents. The owner is probably already worried, and now the phone is in safe hands. You also don’t have to decide everything alone.",
     "next": "Tell Coach exactly where you found it and when. That detail can help the owner know it’s really theirs.",
     "close": "Lost things find their way home faster with a grown-up’s help."
    },
    {
     "id": "scroll",
     "kind": "risky",
     "act": "phone",
     "label": "Open it if you can and scroll through the photos to figure out whose it is",
     "impact": "Wanting to find the owner is a kind reason, and it feels like detective work. But photos and messages are private, even on a lost phone. If the owner found out a stranger had looked, they might feel uneasy, even though you meant well.",
     "next": "Close it right away, jog it over to Coach Bello and say, “I found this. I peeked to find the owner, but I stopped.” Let Coach take the calls.",
     "close": "Someone else’s phone holds someone else’s private life."
    }
   ],
   "levels": {
    "upper": {
     "text": "Soccer practice is over. You spot a phone face down on the bench. It has a sparkly case and a crack in one corner. Nobody is around. Coach Bello is stacking cones across the field. The phone buzzes in your hand.",
     "ask": "The phone keeps buzzing. What do you do?",
     "talk": "Have you ever lost something important? What did you hope the finder would do?",
     "choices": {
      "putback": {
       "label": "Put it back on the bench where it was and go home",
       "impact": "You didn’t take it, and the owner might come back. But anyone could pick it up. It could also get rained on before the owner returns.",
       "next": "Go back, or tell Coach Bello: “There’s a phone on the bench by the field.”",
       "close": "Leaving it is honest. Getting it to safe hands is better."
      },
      "coach": {
       "label": "Take it to Coach Bello and say, “Someone left this on the bench”",
       "impact": "Coach can answer the next call or take it to the park office. The owner is probably worried. Now the phone is safe, and you don’t have to figure it out alone.",
       "next": "Tell Coach exactly where you found it. That helps the real owner get it back.",
       "close": "Lost things get home faster with a grown-up’s help."
      },
      "scroll": {
       "label": "Open it and look through the photos to see whose it is",
       "impact": "You want to find the owner, and that is kind. But photos and messages are private. The owner might feel uneasy that someone looked.",
       "next": "Close it and take it to Coach. Say, “I found this on the bench.” Let Coach answer the calls.",
       "close": "A phone holds private things."
      }
     }
    },
    "early": {
     "text": "Soccer is over. You see a phone on the bench. Nobody is there. Coach Bello is on the field. The phone buzzes.",
     "ask": "What do you do with the phone?",
     "talk": "Have you ever lost something? How did you feel?",
     "choices": {
      "putback": {
       "label": "Put it back on the bench",
       "impact": "You did not take it. That is good. But someone else might take it. Then the owner can’t find it.",
       "next": "Go back and tell Coach where it is.",
       "close": "Lost things need a grown-up’s help."
      },
      "coach": {
       "label": "Give it to Coach Bello",
       "impact": "Coach can find the owner. The owner feels happy and safe. You did a kind thing.",
       "next": "Show Coach where you found it.",
       "close": "Give lost things to a grown-up."
      },
      "scroll": {
       "label": "Open it and look at the pictures",
       "impact": "You want to know whose it is. But the pictures are private. They are not yours to see.",
       "next": "Close it. Give it to Coach right away.",
       "close": "Other people’s phones are private."
      }
     }
    }
   }
  },
  {
   "id": "community-nap",
   "title": "Bang against the garage",
   "place": "Your driveway · Saturday afternoon",
   "text": "You’ve kicked a soccer ball at the garage door for half an hour, and you’re finally hitting your spot every time. Mrs. Kowalski from next door comes to the fence. “My grandson just fell asleep. Could you play something quieter for an hour?” Your shoulders sag.",
   "ask": "Mrs. Kowalski is waiting for an answer. What do you do?",
   "alt": "Outside by a wall, an older neighbor talks with one hand out while you stand with your shoulders down, holding a ball.",
   "talk": "What sounds from your home might reach your neighbors? How do you work it out when you want different things?",
   "scene": {
    "bg": "brick",
    "me": [
     "down",
     "hold",
     "ball"
    ],
    "them": [
     [
      "grandma",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "sneak",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Okay,” then start kicking again once she goes inside",
     "impact": "You were on a roll, and it’s your own driveway, so stopping feels unfair. But the bang will probably wake the baby, and Mrs. Kowalski will know you didn’t mean your “okay.” Next time she asks for something, she might not trust your answer.",
     "next": "Stop now, and if the baby woke up, say, “I’m sorry. I started again. I’ll wait until he’s up.”",
     "close": "An “okay” is a small promise. Neighbors remember those."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “Fine,” with a sigh, drop the ball and stomp inside",
     "impact": "You did stop, and the baby gets to sleep. That really matters. But Mrs. Kowalski heard the “fine,” and she might feel bad for asking. You also lost your whole afternoon of practice when there was probably a quieter way to keep going.",
     "next": "Pop back out and say, “Sorry I was grumpy. When is a good time for me to play?” Then find a quiet way to practice.",
     "close": "You can say yes and still be friendly about it."
    },
    {
     "id": "deal",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Sure, sorry! When is a good time to kick?” and practice juggling on the grass",
     "impact": "Mrs. Kowalski gets the quiet she needs, and you keep practicing without the bang. Asking about timing tells her you want to get along. Now you both know when the driveway is fair game.",
     "next": "Come back after the nap and wave when you start, so she knows you remembered.",
     "close": "Being a good neighbor often just means asking, “What works for you?”"
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve been kicking a soccer ball against the garage door for half an hour. You’re finally getting good. Mrs. Kowalski from next door comes to the fence. “My grandson just fell asleep. Could you play quieter for an hour?” Your shoulders drop.",
     "ask": "Mrs. Kowalski is waiting. What do you do?",
     "talk": "What noises from your home might bother your neighbors? How do you work it out?",
     "choices": {
      "sneak": {
       "label": "Say, “Okay,” then start again after she goes inside",
       "impact": "You were having fun, so stopping feels unfair. But the bang could wake the baby. Mrs. Kowalski would know your “okay” wasn’t true.",
       "next": "Stop now. If the baby woke up, say, “I’m sorry. I’ll wait until he’s up.”",
       "close": "An “okay” is a small promise."
      },
      "sulk": {
       "label": "Say, “Fine,” with a sigh and stomp inside",
       "impact": "You stopped, and the baby can sleep. That matters. But your “fine” might make Mrs. Kowalski feel bad. And you gave up your practice when there was a quieter way.",
       "next": "Go back out and say, “Sorry I was grumpy. When can I play?” Then practice quietly.",
       "close": "You can say yes in a friendly way."
      },
      "deal": {
       "label": "Say, “Sure, sorry! When can I play?” and practice on the grass",
       "impact": "Mrs. Kowalski gets her quiet, and you still get to practice. Asking when you can play shows you care. Now you both know the plan.",
       "next": "Come back after the nap and wave, so she knows you remembered.",
       "close": "Good neighbors ask, “What works for you?”"
      }
     }
    },
    "early": {
     "text": "You kick your ball at the garage door. Bang! Bang! Mrs. Kowalski from next door comes over. “The baby is sleeping. Can you be quiet for a bit?”",
     "ask": "What do you say?",
     "talk": "When do you need to play quietly?",
     "choices": {
      "sneak": {
       "label": "Say, “Okay,” then kick again later",
       "impact": "You want to keep playing. But the bang can wake the baby. Mrs. Kowalski feels let down.",
       "next": "Stop now. Say, “Sorry, I forgot.”",
       "close": "Do what you say you will do."
      },
      "sulk": {
       "label": "Say, “Fine!” and stomp inside",
       "impact": "You stopped. That helps the baby. But Mrs. Kowalski feels bad for asking.",
       "next": "Say, “Sorry I was grumpy.”",
       "close": "Say yes in a nice way."
      },
      "deal": {
       "label": "Say, “Okay! I’ll play on the grass.”",
       "impact": "The baby keeps sleeping. You still get to play. Mrs. Kowalski smiles.",
       "next": "Ask, “When can I kick again?”",
       "close": "Good neighbors help each other."
      }
     }
    }
   }
  },
  {
   "id": "community-guest",
   "title": "Dinner at the Ferreiras’",
   "place": "A friend’s kitchen · after dinner",
   "text": "It’s your first time staying for dinner at Ines’s house. When the plates are empty, her dad gets up and starts stacking dishes. Ines jumps up. “Come on, let’s finish our game!” You aren’t sure what guests are supposed to do here, and you hover by your chair.",
   "ask": "Ines is halfway to the stairs. What do you do?",
   "alt": "In a kitchen with a table, a friend waves you toward the stairs while her dad stands by the table and you rub the back of your neck.",
   "talk": "What do you do to be a good guest at someone else’s home? How do you figure out a family’s rules when they’re different from yours?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k10",
      "happy",
      "wave"
     ],
     [
      "dad",
      "neutral",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "offer",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Say, “Thanks for dinner, Mr. Ferreira. Can I help clear?” and pick up your plate",
     "impact": "Thanking the cook and offering to help are two of the best things a guest can do. Mr. Ferreira might say, “No, go play,” and that’s fine, because you asked. Families tend to remember the guest who offered.",
     "next": "If he says yes, carry plates until he tells you you’re done. Then say, “Ines, I’ll be right up.”",
     "close": "A good guest leaves a place a little easier than they found it."
    },
    {
     "id": "thanks",
     "kind": "mixed",
     "act": "walk",
     "to": 1,
     "label": "Call out, “Thanks for dinner!” and follow Ines upstairs",
     "impact": "Saying thank you matters, and lots of guests forget even that. But Mr. Ferreira is left with every dish, including yours. Taking your own plate to the sink would have been easy and would have shown you noticed his work.",
     "next": "Next time, carry your plate to the sink before you go. A quick “Where should I put this?” works in any home.",
     "close": "Thanks with your words, and thanks with your hands."
    },
    {
     "id": "race",
     "kind": "risky",
     "act": "giveIn",
     "label": "Race upstairs after Ines without a word",
     "impact": "Ines is your friend and this is her house, so following her lead feels natural. But Mr. Ferreira cooked, served and is now cleaning up alone. He might quietly wonder if you enjoyed the meal at all.",
     "next": "Before you go home, find him and say, “Thank you for dinner. It was really good.” Next visit, bring your plate to the sink.",
     "close": "It’s never too late in the visit to say thank you."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are staying for dinner at Ines’s house for the first time. When everyone is done, her dad starts stacking dishes. Ines jumps up. “Come on, let’s finish our game!” You’re not sure what a guest should do here.",
     "ask": "Ines is heading to the stairs. What do you do?",
     "talk": "How can you be a good guest at someone’s home? What do you do when their rules are different?",
     "choices": {
      "offer": {
       "label": "Say, “Thanks for dinner, Mr. Ferreira. Can I help?” and pick up your plate",
       "impact": "Saying thanks and offering help are great things for a guest to do. He might say, “Go play,” and that’s okay. You still asked, and he will remember.",
       "next": "If he says yes, help until he says you’re done. Then tell Ines, “I’ll be right up.”",
       "close": "A good guest makes things a little easier."
      },
      "thanks": {
       "label": "Call out, “Thanks for dinner!” and follow Ines upstairs",
       "impact": "Saying thank you matters, and many guests forget. But Mr. Ferreira has to clean up every dish, even yours. Carrying your plate would have been easy.",
       "next": "Next time, take your plate to the sink. Ask, “Where should I put this?”",
       "close": "Say thanks with words and with your hands."
      },
      "race": {
       "label": "Run upstairs after Ines without saying anything",
       "impact": "Ines is your friend, so following her feels normal. But Mr. Ferreira cooked and is cleaning up alone. He might wonder if you liked the food.",
       "next": "Before you leave, find him and say, “Thank you for dinner. It was really good.”",
       "close": "It’s never too late to say thank you."
      }
     }
    },
    "early": {
     "text": "You eat dinner at Ines’s house. Her dad made the food. Now he picks up the plates. Ines says, “Come play!”",
     "ask": "What do you do?",
     "talk": "What can you do to be nice at a friend’s house?",
     "choices": {
      "offer": {
       "label": "Say, “Thank you! Can I help?”",
       "impact": "Mr. Ferreira smiles. He feels thanked. Now he has a helper too.",
       "next": "Carry your plate to the sink. Then go play with Ines.",
       "close": "Good guests say thank you and help."
      },
      "thanks": {
       "label": "Say, “Thank you!” and run to play",
       "impact": "Saying thank you is kind. But your plate is still on the table. Mr. Ferreira has to carry it.",
       "next": "Next time, take your plate to the sink.",
       "close": "Thank you, and take your plate."
      },
      "race": {
       "label": "Run off to play with Ines",
       "impact": "You want to play. That makes sense. But Mr. Ferreira cleans up alone. You did not say thank you.",
       "next": "Go find him. Say, “Thank you for dinner!”",
       "close": "Always thank the cook."
      }
     }
    }
   }
  },
  {
   "id": "community-garden",
   "title": "Strawberries in plot nine",
   "place": "Community garden · Sunday evening",
   "text": "You’re watering your family’s bean plot at the community garden while Sofía keeps you company. Next door is Mr. Tanaka’s plot, packed with bright red strawberries. Sofía reaches over the little fence. “He has like a hundred. He won’t miss two.” Your mouth waters.",
   "ask": "Sofía holds one out to you. What do you do?",
   "alt": "Outdoors at evening, a friend holds out something with a cheeky grin while you stand with your hands on your hips.",
   "talk": "What shared places near you have rules about what you can touch or take? Why do you think those rules are there?",
   "scene": {
    "bg": "dusk",
    "me": [
     "thinking",
     "hip"
    ],
    "them": [
     [
      "k3",
      "cheeky",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "taste",
     "kind": "risky",
     "act": "grab",
     "label": "Take one and eat it, since he really does have plenty",
     "impact": "They look amazing, and two strawberries seems like nothing. But Mr. Tanaka watered and weeded those plants all spring. If a few kids think the same thing, his patch is bare, and gardeners might start to feel they can’t trust the shared space.",
     "next": "You can make it right. Next time you see Mr. Tanaka, say, “We ate two of your strawberries. I’m sorry.” He may even offer you some.",
     "close": "Plenty for him still isn’t yours to pick."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "think",
     "label": "Say, “I’m good,” and keep watering without saying anything about it",
     "impact": "You didn’t take any, and that counts. But Sofía might pick a few more, thinking you don’t mind. You know the rule of the garden, and a few quiet words could have helped her too.",
     "next": "It isn’t too late: “Hey, those are Mr. Tanaka’s. Want some of our snap peas instead?”",
     "close": "Saying no for yourself is good. Saying it out loud can help a friend."
    },
    {
     "id": "peas",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Say, “Those are Mr. Tanaka’s. Want some of our snap peas instead?”",
     "impact": "You say no without making Sofía feel like a thief, and you give her something better than a lecture: a snack that’s really yours to share. The garden stays a place where people can trust each other with what they grow.",
     "next": "If you see Mr. Tanaka, tell him his strawberries look amazing. Gardeners often love to share when someone asks.",
     "close": "In a shared garden, everyone eats from their own plot or asks first."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re watering your family’s beans at the community garden. Your friend Sofía is with you. Next door is Mr. Tanaka’s plot, full of red strawberries. Sofía reaches over the little fence. “He has tons. He won’t miss two.”",
     "ask": "Sofía holds one out to you. What do you do?",
     "talk": "What places near you have rules about what you can take? Why do you think those rules are there?",
     "choices": {
      "taste": {
       "label": "Take one and eat it, since he has so many",
       "impact": "They look so good, and two seems like nothing. But Mr. Tanaka worked hard on those plants. If lots of kids take two, his patch is soon empty.",
       "next": "Next time you see Mr. Tanaka, say, “We ate two of your strawberries. I’m sorry.”",
       "close": "Lots for him still isn’t yours to pick."
      },
      "quiet": {
       "label": "Say, “No thanks,” and keep watering without saying more",
       "impact": "You didn’t take any, and that is good. But Sofía might pick more, thinking you don’t care. A few words could have helped her too.",
       "next": "Say it now: “Those are Mr. Tanaka’s. Want some of our snap peas?”",
       "close": "Saying it out loud can help a friend."
      },
      "peas": {
       "label": "Say, “Those are Mr. Tanaka’s. Want some of our snap peas instead?”",
       "impact": "You say no without making Sofía feel bad. You also give her a snack that is yours to share. The garden stays a place people can trust.",
       "next": "If you see Mr. Tanaka, tell him his strawberries look great. He might share if you ask.",
       "close": "In a shared garden, pick from your own plot or ask first."
      }
     }
    },
    "early": {
     "text": "You water your family’s garden. Your friend Sofía is with you. Mr. Tanaka’s strawberries grow next door. Sofía reaches for one. “Want one?”",
     "ask": "What do you do?",
     "talk": "Why do we ask before we take things?",
     "choices": {
      "taste": {
       "label": "Pick one and eat it",
       "impact": "It looks so yummy. But Mr. Tanaka grew it. It was not yours to pick.",
       "next": "Tell Mr. Tanaka, “Sorry we ate your strawberry.”",
       "close": "Ask before you pick."
      },
      "quiet": {
       "label": "Say, “No thanks,” and keep watering",
       "impact": "You did not take one. Good. But Sofía might pick more.",
       "next": "Tell Sofía, “Those are Mr. Tanaka’s.”",
       "close": "You can help a friend choose too."
      },
      "peas": {
       "label": "Say, “Those are his. Want our peas?”",
       "impact": "Sofía stops. You share your own peas. Mr. Tanaka keeps his strawberries.",
       "next": "Ask Mr. Tanaka if you can try one.",
       "close": "Share what is yours to share."
      }
     }
    }
   }
  },
  {
   "id": "community-lawn",
   "title": "The shortcut across the lawn",
   "place": "Your street · walking home",
   "text": "Mrs. Brennan just planted grass seed on the corner lot, and she has asked kids twice to walk around it. You and Jalen are late for dinner. He’s already two steps onto the dirt. “Come on, she’s not even home.” Going around the block takes five more minutes.",
   "ask": "Jalen is waving you over. What do you do?",
   "alt": "On a street by a brick wall, a friend waves you on with a cheeky grin while you stand still with your hands together, unsure.",
   "talk": "Is there a rule in your neighborhood that is easy to skip when nobody is looking? What would happen if everyone skipped it?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "together"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "follow",
     "kind": "risky",
     "act": "giveIn",
     "label": "Follow Jalen across, just this once, stepping where it looks bare anyway",
     "impact": "You’re late, and your friend is already doing it, so it’s easy to go along. But footprints crush new grass seed, and Mrs. Brennan will likely see the tracks. She asked plainly, and she may feel ignored.",
     "next": "Tomorrow, take the long way, and if you see Mrs. Brennan, say, “Sorry we cut across. We’ll go around now.”",
     "close": "“Just this once” adds up fast when everyone says it."
    },
    {
     "id": "around",
     "kind": "strong",
     "act": "walk",
     "to": "solo",
     "label": "Say, “She asked us not to. I’ll meet you at the corner,” and go around",
     "impact": "You stay friendly and still keep your word to a neighbor. Jalen might grumble, or he might hop back off the dirt and join you. Five minutes late is easy to explain at home, especially if you call or text to say you’re on your way.",
     "next": "Tell your family the real reason you were late. Next time, leave five minutes earlier so the long way doesn’t feel like a cost.",
     "close": "Respecting a neighbor’s request is part of sharing a street."
    },
    {
     "id": "shout",
     "kind": "mixed",
     "act": "yell",
     "to": 0,
     "label": "Yell, “Jalen, get off her grass! You’re going to get us in trouble!”",
     "impact": "You’re right that he shouldn’t cut across, and saying so takes courage. But yelling in the street can make Jalen dig in just to save face. “Us in trouble” also makes it sound like getting caught is the real problem, not the grass.",
     "next": "Try it lighter: “She just planted that. Race you around the corner?” A challenge often works better than a command.",
     "close": "Being right lands better when it isn’t loud."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Brennan just planted grass seed on the corner lot. She has asked kids twice not to cut across it. You and Jalen are late for dinner. He steps onto the dirt. “Come on, she’s not even home.” Going around takes five more minutes.",
     "ask": "Jalen waves you over. What do you do?",
     "talk": "Is there a rule near your home that is easy to skip? What if everyone skipped it?",
     "choices": {
      "follow": {
       "label": "Follow Jalen across, just this once",
       "impact": "You’re late, and he’s already doing it, so it’s easy to follow. But footprints crush new grass seed. Mrs. Brennan will see the tracks and feel ignored.",
       "next": "Take the long way tomorrow. If you see her, say, “Sorry we cut across. We’ll go around now.”",
       "close": "“Just this once” adds up fast."
      },
      "around": {
       "label": "Say, “She asked us not to. I’ll meet you at the corner,” and go around",
       "impact": "You stay friendly and keep your word to a neighbor. Jalen might grumble, or he might come with you. Being five minutes late is easy to explain.",
       "next": "Tell your family why you’re late. Next time, leave a little earlier.",
       "close": "Neighbors share the street by listening to each other."
      },
      "shout": {
       "label": "Yell, “Jalen, get off her grass! You’ll get us in trouble!”",
       "impact": "You’re right that he shouldn’t cut across. But yelling can make him stay there just to look tough. It also makes it sound like getting caught is the problem.",
       "next": "Try it in a fun way: “She just planted that. Race you around the corner?”",
       "close": "Being right works better when it isn’t loud."
      }
     }
    },
    "early": {
     "place": "Your street · on the way to the park",
     "text": "You and Jalen walk to the park with Dad. Mrs. Brennan just planted grass. She said, “Please walk around.” Jalen steps on the dirt. “It’s faster!”",
     "ask": "Jalen waves at you. What do you do?",
     "talk": "Why do we listen when a neighbor asks?",
     "choices": {
      "follow": {
       "label": "Walk across the dirt with Jalen",
       "impact": "It is faster. But your feet squish the new seeds. The grass can’t grow there now.",
       "next": "Tell Mrs. Brennan, “Sorry. We will go around.”",
       "close": "Do what a neighbor asks."
      },
      "around": {
       "label": "Say, “She said walk around,” and go around",
       "impact": "The grass seeds stay safe. Mrs. Brennan feels listened to. Jalen might come with you.",
       "next": "Say, “Race you to the corner!”",
       "close": "Going around is kind to a neighbor."
      },
      "shout": {
       "label": "Yell, “Jalen, get off!”",
       "impact": "You are right. But yelling makes Jalen mad. He may not want to listen.",
       "next": "Say it nicely: “Let’s go around.”",
       "close": "Use a kind voice."
      }
     }
    }
   }
  },
  {
   "id": "community-sugar",
   "title": "The sugar packet tower",
   "place": "Diner · Sunday brunch",
   "text": "While the grown-ups talked, you and your cousin Amaru built a tower of sugar packets and creamer cups. Now it’s collapsed into spilled sugar, torn paper and syrup drips. Your family is standing up to leave. Amaru shrugs. “That’s the server’s job.”",
   "ask": "Everyone is pulling on their coats. What do you do?",
   "alt": "In a diner with a table, your cousin shrugs while Mom stands nearby, and you look down at the table, thinking.",
   "talk": "When you eat out, what do you leave behind for the people who clean up? What is one thing you could do to make their job easier?",
   "adult": "mom",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k11",
      "smirk",
      "shrug"
     ],
     [
      "mom",
      "neutral",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "together",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Say, “Amaru, you grab the creamers, I’ll get the sugar,” and tidy it in a minute",
     "impact": "Splitting it up makes it fast and keeps it fair, since you built it together. The server still clears the table, but not a mess that two kids made for fun. People who clean up after others usually notice who left things tidy.",
     "next": "Sweep the spilled sugar onto a napkin, stack the unused packets back in their holder, and tell the server, “Thank you.”",
     "close": "Clean up the fun you made, and it stays fun for everyone."
    },
    {
     "id": "pile",
     "kind": "mixed",
     "act": "help",
     "to": "solo",
     "label": "Push everything into one pile in the middle of the table so it looks neater",
     "impact": "You did something, and a pile is easier to scoop up than a scattered mess. But spilled sugar and syrup are still stuck to the table, and nobody can reuse the packets now. The server still has the hard part.",
     "next": "Finish the job: put the good packets back in the holder and wipe the sugar into a napkin. Ask Amaru to help.",
     "close": "Looking tidy and being tidy aren’t quite the same."
    },
    {
     "id": "shrug",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Yeah, that’s what she gets paid for,” and head for the door",
     "impact": "Amaru said it first, and it does sound true, so it’s easy to agree. But a server’s job is to serve and clear, not to clean up a game. She might have a dozen more tables waiting, and your mess slows down every one of them.",
     "next": "Go back for one minute and tidy your end. Next time, save the packet tower for home, with a box of crackers.",
     "close": "A job is not the same as a mess left on purpose."
    }
   ],
   "levels": {
    "upper": {
     "text": "At brunch, you and your cousin Amaru built a tower of sugar packets and creamer cups. Now it has fallen over. There’s spilled sugar, torn paper and syrup on your end of the table. Your family is leaving. Amaru shrugs. “That’s the server’s job.”",
     "ask": "Everyone is putting on coats. What do you do?",
     "talk": "When you eat out, what do you leave for the people who clean up? How could you make their job easier?",
     "choices": {
      "together": {
       "label": "Say, “Amaru, you get the creamers, I’ll get the sugar,” and clean up fast",
       "impact": "Splitting the job makes it quick and fair, since you built it together. The server still clears the table, but not a mess you made for fun.",
       "next": "Wipe the sugar onto a napkin. Put the good packets back. Tell the server, “Thank you.”",
       "close": "Clean up the fun you made."
      },
      "pile": {
       "label": "Push everything into one pile so it looks neater",
       "impact": "You did something, and a pile is easier to pick up. But the sugar and syrup are still there. The server still has the hard part.",
       "next": "Finish the job. Put good packets back and wipe the sugar into a napkin. Ask Amaru to help.",
       "close": "Looking tidy isn’t the same as being tidy."
      },
      "shrug": {
       "label": "Laugh, say, “Yeah, that’s her job,” and head for the door",
       "impact": "Amaru said it, and it sounds true, so it’s easy to agree. But the server didn’t make this mess. She may have lots of tables waiting, and your mess slows her down.",
       "next": "Go back for one minute and clean your end. Next time, build towers at home.",
       "close": "Leaving a mess on purpose isn’t fair."
      }
     }
    },
    "early": {
     "text": "You and your cousin Amaru made a tower of sugar packets. It fell down. Sugar spilled on the table. Now it is time to go. Amaru says, “Just leave it.”",
     "ask": "What do you do?",
     "talk": "How can you help clean up when you eat out?",
     "choices": {
      "together": {
       "label": "Say, “Let’s clean it up together!”",
       "impact": "You both help. It is fast. The table looks nice for the next family.",
       "next": "Put the packets back. Say thank you to the server.",
       "close": "Clean up what you play with."
      },
      "pile": {
       "label": "Push it all into one pile",
       "impact": "That helps a little. But the sugar is still spilled. Someone else has to wipe it.",
       "next": "Ask Amaru to help put the packets back.",
       "close": "Finish the job."
      },
      "shrug": {
       "label": "Laugh and run to the door",
       "impact": "Amaru said to leave it. That is easy. But the server has to clean your mess.",
       "next": "Go back. Help pick it up.",
       "close": "Clean up your own mess."
      }
     }
    }
   }
  },
  {
   "id": "community-bookbox",
   "title": "Take a book, leave a book",
   "place": "Corner book box · after school",
   "text": "The little book box on your corner has a sign: “Take a book, leave a book.” Today it holds a whole dragon series. Rania pulls out all six and hugs them. “I’ll bring some back. Maybe.” There’s a finished book in your backpack. You want those dragons too.",
   "ask": "Rania hands you two of the dragon books. What do you do?",
   "alt": "Outside by a wall, a friend happily holds out a book to you while you stand with one hand on your chin, thinking.",
   "talk": "What things in your neighborhood are shared by everyone? How do people keep them working?",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k6",
      "happy",
      "offer",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Take the two she offers, and figure you’ll both bring them back eventually",
     "impact": "A whole series at once is exciting, and “eventually” feels like a real plan. But the box works only when books keep moving. Other kids on your street who were waiting for those dragons will find an empty shelf, and some might stop checking.",
     "next": "Keep one, put one back, and drop your finished book in the box tomorrow. Suggest Rania keep two and return the rest.",
     "close": "A sharing box stays full only when people share both ways."
    },
    {
     "id": "swap",
     "kind": "strong",
     "act": "share",
     "label": "Put your finished book in the box and say, “Let’s each take one and come back for the next”",
     "impact": "You show how the box is meant to work without lecturing Rania. Taking them one at a time leaves some for other kids and gives you two a reason to meet up again. Your book might become someone else’s favorite.",
     "next": "When you finish book one, return it and pick up book two. Leave a sticky note inside: “Great series. Pass it on.”",
     "close": "Taking turns makes a good thing last longer."
    },
    {
     "id": "pass",
     "kind": "mixed",
     "act": "silent",
     "label": "Hand the books back, say, “I’m good,” and take nothing",
     "impact": "You didn’t take more than your share, and that’s fair. But Rania still walks off with all six, and you miss out on books you really wanted. A friendly idea could have helped you both.",
     "next": "Try it now: “What if we each take one, and swap when we’re done?” Then leave your finished book in the box.",
     "close": "Fair can be a plan you make together, not just a thing you skip."
    }
   ],
   "levels": {
    "upper": {
     "text": "The little book box on your corner has a sign: “Take a book, leave a book.” Today it’s full of a dragon series. Rania pulls out all six. “I’ll bring some back. Maybe.” You have a book you finished in your backpack.",
     "ask": "Rania hands you two dragon books. What do you do?",
     "talk": "What things near your home are shared by everyone? How do people take care of them?",
     "choices": {
      "grab": {
       "label": "Take the two books and plan to bring them back someday",
       "impact": "A whole series is exciting, and “someday” sounds fine. But the box only works when books keep moving. Other kids will find an empty shelf.",
       "next": "Keep one and put one back. Drop your finished book in the box tomorrow.",
       "close": "A sharing box stays full when people share both ways."
      },
      "swap": {
       "label": "Put your book in the box and say, “Let’s each take one for now”",
       "impact": "You show how the box works without bossing Rania. Some books stay for other kids. And you two have a reason to come back together.",
       "next": "When you finish book one, bring it back and take book two.",
       "close": "Taking turns makes a good thing last longer."
      },
      "pass": {
       "label": "Hand the books back, say, “I’m good,” and take nothing",
       "impact": "You didn’t take too much, and that is fair. But Rania still has all six. You also miss books you really wanted.",
       "next": "Try saying, “What if we each take one and swap later?”",
       "close": "Fair can be a plan you make together."
      }
     }
    },
    "early": {
     "text": "There is a little book box on your street. The sign says, “Take a book, leave a book.” Rania takes six books! She gives you two.",
     "ask": "What do you do?",
     "talk": "What do people share on your street?",
     "choices": {
      "grab": {
       "label": "Take the two books home",
       "impact": "You love new books. But now the box is almost empty. Other kids get none.",
       "next": "Put one back. Bring a book to leave.",
       "close": "Take some. Leave some."
      },
      "swap": {
       "label": "Leave a book and take just one",
       "impact": "The box still has books. Other kids get some too. Rania sees how it works.",
       "next": "Bring the book back when you are done.",
       "close": "Taking turns is fair."
      },
      "pass": {
       "label": "Give the books back and take none",
       "impact": "You did not take too many. That is fair. But you miss a book you wanted.",
       "next": "Say, “Let’s each take just one.”",
       "close": "You can share and still get a turn."
      }
     }
    }
   }
  }
 ]
});
