/* ChoiceLabs — Honesty and integrity (Everyday Life): more scenarios. The first four are in js/data.js.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js honesty */
CRData.pack({
 "topic": "honesty",
 "scenarios": [
  {
   "id": "honesty-candy",
   "title": "Just one candy bar",
   "place": "Corner store · walking home",
   "text": "At the corner store, Kiara slips a candy bar into her hoodie pocket and grins at you. “They charge way too much anyway. Grab one, it’s easy. He isn’t even looking.” The cashier is busy with a delivery. Your heart is pounding.",
   "ask": "Kiara is heading for the door. What do you do?",
   "alt": "In a shop, your friend grins and points at a shelf of candy while you stand back, uneasy, with a hand over your mouth.",
   "talk": "Why might taking something small feel like no big deal? Who does it actually affect?",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "mouthCover"
    ],
    "them": [
     [
      "k6",
      "cheeky",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "take",
     "kind": "risky",
     "act": "giveIn",
     "label": "Grab one too. It’s just candy, and the store won’t miss it",
     "impact": "It seems tiny, and Kiara makes it look easy. But taking something without paying is stealing, whatever the size. Stores do notice, and getting caught can mean a call home or being banned from the store.",
     "next": "If you already took it, you can still make it right. Go back, put it down or pay, and say, “I’m sorry.” Then tell a parent.",
     "close": "Small or big, taking what isn’t yours is still taking."
    },
    {
     "id": "wait",
     "kind": "mixed",
     "act": "walk",
     "label": "Say nothing, walk out ahead of her, and wait outside",
     "impact": "You didn’t steal, and that matters. But leaving without a word can look like you’re part of it, especially if you’re seen walking out together. Kiara also didn’t hear that you weren’t okay with it.",
     "next": "On the walk home, tell her plainly, “That made me uncomfortable. I don’t want to be around it.” If it keeps happening, talk to an adult.",
     "close": "Not taking it is good. Saying so is even stronger."
    },
    {
     "id": "pay",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m not doing that,” pay for your own snack, and ask Kiara to put hers back",
     "impact": "You stayed honest without a lecture, and you gave Kiara an easy way out. She might put it back once she sees you’re not going along. Either way, you walk out with nothing to hide.",
     "next": "If she doesn’t put it back, don’t let her pull you into hiding it later. It’s okay to talk to a parent about what you saw.",
     "close": "Walking out with nothing to hide feels better than any candy."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the corner store, Kiara slips a candy bar into her pocket. She grins at you. “Grab one too. It’s easy. Nobody is looking.” The person at the counter is busy. Your heart is pounding.",
     "ask": "Kiara walks to the door. What do you do?",
     "talk": "Why might taking something small seem like no big deal? Who does it hurt?",
     "choices": {
      "take": {
       "label": "Grab one too. It’s just candy",
       "impact": "It seems tiny, and Kiara makes it look easy. But taking something without paying is stealing, even if it’s small. Stores notice, and you could get in big trouble.",
       "next": "If you took it, go back and put it down or pay. Say, “I’m sorry.” Then tell a parent.",
       "close": "Small or big, stealing is still stealing."
      },
      "wait": {
       "label": "Say nothing, walk out first, and wait outside",
       "impact": "You didn’t steal, and that matters. But it might look like you were part of it. And Kiara doesn’t know you didn’t like it.",
       "next": "On the way home, tell her, “That made me feel bad. I don’t want to be part of it.”",
       "close": "Not taking it is good. Saying so is even better."
      },
      "pay": {
       "label": "Say, “I’m not doing that,” pay for your snack, and ask Kiara to put hers back",
       "impact": "You stayed honest without a big speech. You gave Kiara an easy way to fix it. You walk out with nothing to hide.",
       "next": "If she won’t put it back, don’t help her hide it. It’s okay to tell a parent what you saw.",
       "close": "Nothing to hide feels better than free candy."
      }
     }
    },
    "early": {
     "text": "At the store, Kiara puts candy in her pocket. She did not pay for it. She says, “Take one too. Nobody is looking.”",
     "ask": "Kiara is going to the door. What do you do?",
     "talk": "Why is it not okay to take things without paying?",
     "choices": {
      "take": {
       "label": "Take a candy too",
       "impact": "Taking without paying is stealing. Even candy. The store paid for it.",
       "next": "Put it back or pay for it. Then tell your grown-up.",
       "close": "Small or big, stealing is not okay."
      },
      "wait": {
       "label": "Walk out and wait for Kiara",
       "impact": "You did not steal. Good. But Kiara does not know you think it is wrong.",
       "next": "Tell Kiara, “I did not like that. Please put it back.”",
       "close": "Use your words to say what is right."
      },
      "pay": {
       "label": "Say “No” and ask Kiara to put it back",
       "impact": "You did the right thing. You gave Kiara a chance to fix it.",
       "next": "If she won’t, tell your grown-up what you saw.",
       "close": "Honest choices feel good inside."
      }
     }
    }
   }
  },
  {
   "id": "honesty-earbuds",
   "title": "Finders keepers?",
   "place": "School bus · ride home",
   "text": "On the bus, you find a pair of fancy wireless earbuds wedged in the seat. They look brand new. Your seatmate Omar leans over. “Whoa. Finders keepers. You could sell those for like fifty bucks.” There’s no name on the case, and your stop is next.",
   "ask": "The bus is slowing down. What do you do with the earbuds?",
   "alt": "On a school bus, a friend grins and points at something in your hands while you hold it and think hard.",
   "talk": "If you lost something you cared about, what would you hope the person who found it would do?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "hold"
    ],
    "them": [
     [
      "k4",
      "happy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "keepfor",
     "kind": "mixed",
     "act": "hide",
     "label": "Take them home and tell yourself you’ll return them if someone asks",
     "impact": "You’re not planning to sell them, and that matters. But the owner can’t ask someone they don’t know about. The longer they sit in your room, the easier it is for them to just stay there.",
     "next": "Turn them in first thing tomorrow at the office. If you’re worried how it looks, just say, “I found these on the bus yesterday.”",
     "close": "Waiting to be asked isn’t the same as giving it back."
    },
    {
     "id": "driver",
     "kind": "strong",
     "act": "honest",
     "label": "Hand them to the bus driver on your way off and say where you found them",
     "impact": "Someone is probably searching their backpack right now. The bus driver can get them to the school office or the lost and found, where the owner will look. It takes ten seconds and helps a lot.",
     "next": "If you hear someone talking about lost earbuds, point them to the office. That’s the whole job.",
     "close": "Honest is what you do when nobody would ever know."
    },
    {
     "id": "sell",
     "kind": "risky",
     "act": "lie",
     "label": "Pocket them. Finders keepers, and selling them could mean some nice cash",
     "impact": "It feels like luck. But keeping or selling something you know belongs to someone else is a lot like stealing. The owner may be in real trouble at home, and if anyone recognizes them, your name is tied to it.",
     "next": "It’s not too late. Bring them to the school office tomorrow and say, “I found these on the bus.” That puts it right.",
     "close": "Finding something doesn’t make it yours."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus, you find a pair of wireless earbuds stuck in the seat. They look brand new. Omar leans over. “Finders keepers! You could sell those.” There is no name on the case. Your stop is next.",
     "ask": "The bus is slowing down. What do you do?",
     "talk": "If you lost something special, what would you want the finder to do?",
     "choices": {
      "keepfor": {
       "label": "Take them home and give them back if someone asks",
       "impact": "You aren’t planning to sell them, and that’s good. But the owner doesn’t know you have them. The longer you keep them, the harder it is to give them back.",
       "next": "Bring them to the school office first thing tomorrow. Say, “I found these on the bus.”",
       "close": "Waiting to be asked is not giving it back."
      },
      "driver": {
       "label": "Give them to the bus driver and say where you found them",
       "impact": "Someone is probably looking for them right now. The bus driver can get them to the lost and found. It only takes a few seconds, and it helps a lot.",
       "next": "If you hear someone talking about lost earbuds, tell them where to look.",
       "close": "Honest is what you do when nobody would know."
      },
      "sell": {
       "label": "Keep them. Finders keepers, and you could sell them",
       "impact": "It feels lucky. But keeping something you know belongs to someone else is a lot like stealing. The owner might be in trouble at home because of it.",
       "next": "It’s not too late. Take them to the school office tomorrow. Say, “I found these on the bus.”",
       "close": "Finding something doesn’t make it yours."
      }
     }
    },
    "early": {
     "text": "On the bus, you find earbuds on the seat. They are not yours. Omar says, “Finders keepers! Keep them!”",
     "ask": "Your stop is next. What do you do?",
     "talk": "How would you feel if you lost something special?",
     "choices": {
      "keepfor": {
       "label": "Take them home for now",
       "impact": "You might give them back later. But the owner does not know you have them. They will be sad.",
       "next": "Bring them to the school office tomorrow.",
       "close": "Give back what is not yours."
      },
      "driver": {
       "label": "Give them to the bus driver",
       "impact": "Good choice. The bus driver can help find who lost them. Now they can get their earbuds back.",
       "next": "Tell your grown-up what you did. They will be proud.",
       "close": "Honest means giving back what is not yours."
      },
      "sell": {
       "label": "Keep them because finders keepers",
       "impact": "Keeping something that is not yours is not fair. Someone is sad and looking for them.",
       "next": "Take them to the school office tomorrow. Say, “I found these.”",
       "close": "Finding it does not make it yours."
      }
     }
    }
   }
  }
 ]
});
